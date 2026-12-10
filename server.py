"""RentMate shared housing server. Run with python server.py."""
import hashlib
import hmac
import json
import os
import re
import secrets
import sqlite3
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parent
DB = os.environ.get("RENTMATE_DB", str(ROOT / "rentmate.sqlite3"))
DEMO = "demo.landlord@rentmate.pk"
EMAIL = re.compile(r"[A-Z0-9_%+'-]+(?:\.[A-Z0-9_%+'-]+)*@(?:[A-Z0-9](?:[A-Z0-9-]*[A-Z0-9])?\.)+[A-Z]{2,63}", re.I | re.ASCII)


def hashed(password, salt):
    return hashlib.pbkdf2_hmac("sha256", password.encode(), salt, 600000)


def add_user(db, email, name, role, password):
    salt = secrets.token_bytes(16)
    db.execute("INSERT INTO users VALUES(?,?,?,?,?)", (email, name, role, salt, hashed(password, salt)))


def initialize():
    with sqlite3.connect(DB) as db:
        db.executescript("""
        CREATE TABLE IF NOT EXISTS users(email TEXT PRIMARY KEY,name TEXT,role TEXT,salt BLOB,hash BLOB);
        CREATE TABLE IF NOT EXISTS recovery(email TEXT PRIMARY KEY,digest BLOB);
        CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY,email TEXT,expires REAL);
        CREATE TABLE IF NOT EXISTS listings(id TEXT PRIMARY KEY,owner TEXT,data TEXT);
        CREATE TABLE IF NOT EXISTS requests(id TEXT PRIMARY KEY,propertyId TEXT,owner TEXT,tenant TEXT,title TEXT,address TEXT,message TEXT,status TEXT, UNIQUE(propertyId,tenant));
        """)
        if "reply" not in {r[1] for r in db.execute("PRAGMA table_info(requests)")}:
            db.execute("ALTER TABLE requests ADD COLUMN reply TEXT DEFAULT ''")
        for email, name, role in [(DEMO,"Usman Malik","Landlord"),("demo.tenant@rentmate.pk","Sara Ahmed","Tenant")]:
            if not db.execute("SELECT 1 FROM users WHERE email=?", (email,)).fetchone():
                add_user(db, email, name, role, "RentMate2026")


class Invalid(Exception):
    def __init__(self, message, status=400):
        super().__init__(message)
        self.status = status


def field(data, key, limit, required=True):
    value = data.get(key, "")
    if not isinstance(value, str) or len(value) > limit or (required and not value.strip()):
        raise Invalid("Check the " + key + " field.")
    return value.strip()


def handle(db, path, data, token):
    if path in ("signup", "login", "recovery"):
        email = field(data, "email", 254).lower()
        if not EMAIL.fullmatch(email):
            raise Invalid("Enter a valid email such as name@example.pk.")
        user = db.execute("SELECT * FROM users WHERE email=?", (email,)).fetchone()
        role = data.get("role")
        password = data.get("password")
        if role not in ("Tenant", "Landlord") or not isinstance(password, str) or not 8 <= len(password) <= 256 or not re.search(r"[0-9]", password):
            raise Invalid("Choose a valid role and an 8–256 character password containing a number.")
        demo = email in (DEMO, "demo.tenant@rentmate.pk")
        if path == "recovery":
            if demo:
                raise Invalid("The shared demo password is RentMate2026.")
            code = field(data,"code",128)
            digest = hashlib.sha256(code.encode()).digest()
            if not db.execute("DELETE FROM recovery WHERE email=? AND digest=?", (email,digest)).rowcount:
                raise Invalid("Email or recovery code is incorrect.")
            salt = secrets.token_bytes(16)
            db.execute("UPDATE users SET salt=?,hash=? WHERE email=?", (salt,hashed(password,salt),email))
            db.execute("DELETE FROM sessions WHERE email=?", (email,))
            return dict(role=user["role"])
        if path == "signup":
            if user:
                raise Invalid("Email already registered. Please log in.", 409)
            add_user(db,email,field(data,"name",120),role,password)
            user = db.execute("SELECT * FROM users WHERE email=?", (email,)).fetchone()
        elif not user:
            raise Invalid("No account with this email. Sign up first.", 401)
        elif not hmac.compare_digest(user["hash"], hashed(password,user["salt"])):
            raise Invalid("Incorrect password.", 401)
        elif user["role"] != role:
            raise Invalid("Please use the " + user["role"] + " login.", 403)
        token = secrets.token_urlsafe(32)
        db.execute("INSERT INTO sessions VALUES(?,?,?)",(token,email,time.time()+86400))
        code = secrets.token_hex(16)
        issued = not demo and db.execute("INSERT OR IGNORE INTO recovery VALUES(?,?)",
            (email,hashlib.sha256(code.encode()).digest())).rowcount
        return dict(token=token,name=user["name"],recoveryCode=code if issued else None)
    user = db.execute("SELECT users.* FROM sessions JOIN users USING(email) WHERE token=? AND expires>?",(token,time.time())).fetchone()
    if not user:
        raise Invalid("Please log in again.", 401)
    email, role = user["email"], user["role"]
    if path == "logout":
        db.execute("DELETE FROM sessions WHERE token=?", (token,))
    elif path == "housing":
        listings = [dict(json.loads(row["data"]),owner=row["owner"]) for row in db.execute("SELECT * FROM listings ORDER BY rowid DESC")]
        column = "owner" if role == "Landlord" else "tenant"
        requests = db.execute("SELECT * FROM requests WHERE "+column+"=? ORDER BY rowid DESC", (email,))
        return dict(listings=listings,requests=[dict(r) for r in requests])
    elif path == "publish" and role == "Landlord":
        count = data.get("totalRooms")
        if type(count) != int or not 1 <= count <= 1000:
            raise Invalid("Enter 1–1000 rooms.")
        item = {key:field(data,key,200) for key in ("name","address","type")}
        item.update(id="p"+secrets.token_hex(16), totalRooms=count)
        db.execute("INSERT INTO listings VALUES(?,?,?)",(item["id"], email,json.dumps(item)))
        return item
    elif path == "remove" and role == "Landlord":
        if not db.execute("DELETE FROM listings WHERE id=? AND owner=?", (field(data,"id",100),email)).rowcount:
            raise Invalid("Property is unavailable.",404)
        db.execute("UPDATE requests SET status='Withdrawn' WHERE propertyId=? AND status='Pending'",(data["id"],))
    elif path == "request" and role == "Tenant":
        pid = field(data,"propertyId",100)
        row = db.execute("SELECT * FROM listings WHERE id=?", (pid,)).fetchone()
        if row:
            item, owner = json.loads(row["data"]), row["owner"]
            title, address = item["name"], item["address"]
        elif pid in ("r1","r2","r3"):
            title,address = {"r1":("Sunlit Studio","Gulberg III"),"r2":("Private Room","Model Town"),"r3":("Balcony Suite","DHA Phase 5")}[pid]
            owner = DEMO
        else:
            raise Invalid("Property is no longer available.",404)
        db.execute("DELETE FROM requests WHERE propertyId=? AND tenant=? AND status='Cancelled'", (pid,email))
        db.execute("INSERT INTO requests(id,propertyId,owner,tenant,title,address,message,status) VALUES(?,?,?,?,?,?,?,?)",(secrets.token_hex(16),pid,owner,email,title,address,field(data,"message",500,False),"Pending"))
    elif path == "accept" and role == "Landlord":
        if not db.execute("UPDATE requests SET status='Accepted',reply=? WHERE id=? AND owner=? AND status='Pending'",(field(data,"reply",500,False),field(data,"id",100),email)).rowcount:
            raise Invalid("No pending request available.",409)
    elif path == "cancel":
        column = "owner" if role == "Landlord" else "tenant"
        if not db.execute("UPDATE requests SET status='Cancelled' WHERE id=? AND "+column+"=? AND status IN ('Pending','Accepted')",(field(data,"id",100),email)).rowcount:
            raise Invalid("Request is no longer available to cancel.",409)
    else:
        raise Invalid("This action is unavailable for your account.",403)
    return {}


class Handler(BaseHTTPRequestHandler):
    def reply(self, status, body, kind="application/json"):
        if kind == "application/json":
            body = json.dumps(body).encode()
        self.send_response(status)
        self.send_header("Content-Type",kind)
        self.send_header("Content-Length",str(len(body)))
        self.send_header("Cache-Control","no-store")
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        name = urlsplit(self.path).path.lstrip("/") or "index.html"
        if name == "api/listings":
            try:
                with sqlite3.connect(DB) as db:
                    listings = [json.loads(row[0]) for row in db.execute("SELECT data FROM listings ORDER BY rowid DESC")]
                return self.reply(200,listings)
            except sqlite3.Error:
                return self.reply(503,{"error":"Listings unavailable."})
        types = {"app.js":"text/javascript","styles.css":"text/css","index.html":"text/html"}
        if re.fullmatch(r"(hero-apartment|prop-[123]|room-[123])\.webp",name):
            types[name] = "image/webp"
        if name not in types:
            return self.reply(404,{"error":"File unavailable."})
        body = (ROOT/name).read_bytes()
        if name == "index.html":
            body = body.replace(b'<script src="app.js"', b'<script>window.sharedRentMate=true</script><script src="app.js"')
        self.reply(200,body,types[name])

    def do_POST(self):
        try:
            size = int(self.headers.get("Content-Length",0))
            if not self.path.startswith("/api/") or not 0 < size <= 16384:
                raise Invalid("Invalid request.")
            data = json.loads(self.rfile.read(size))
            if not isinstance(data, dict):
                raise Invalid("Invalid request.")
            with sqlite3.connect(DB) as db:
                db.row_factory = sqlite3.Row
                result = handle(db,self.path[5:],data,self.headers.get("Authorization","").removeprefix("Bearer "))
            self.reply(200,result)
        except Invalid as exc:
            self.reply(exc.status,{"error":str(exc)})
        except sqlite3.IntegrityError:
            self.reply(409,{"error":"This email or viewing request already exists."})
        except (ValueError, UnicodeError):
            self.reply(400,{"error":"Invalid request."})
        except sqlite3.Error:
            self.reply(503,{"error":"Storage unavailable. Please try again."})


if __name__ == "__main__":
    initialize()
    ThreadingHTTPServer((os.environ.get("RENTMATE_HOST","127.0.0.1"),int(os.environ.get("PORT","8080"))),Handler).serve_forever()
