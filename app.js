// RentMate Web Application — Standalone Error-Free Version (No Build Step Required)

const STORAGE_KEY = "rentmate_standalone_v2";

function getDefaultData() {
  return {
    screen: "S01",
    role: "Tenant",
    tourSeen: false,
    paymentFilter: "All",
    tenantFilter: "All",
    landlordPaymentFilter: "All",
    searchProperties: "",
    searchTenants: "",
    searchDashboard: "",
    selectedPropertyId: "p1",
    selectedTenantId: "t2",
    selectedComplaintId: "c1",
    paymentMethod: "Bank",
    complaintStatusDraft: "In progress",
    uploadedPhotoData: null,

    tenantUser: {
      name: "Sara Ahmed",
      initials: "SA",
      email: "sara.ahmed@rentmate.pk",
      phone: "+92 321 8451209",
      room: "Room 1, Gulberg Residency",
      rent: "Rs. 35,000",
      dueDate: "1 Dec 2026",
      status: "Pending",
    },
    landlordUser: {
      name: "Usman Malik",
      initials: "UM",
      email: "usman.malik@rentmate.pk",
      phone: "+92 300 4128901",
    },

    roomsNearYou: [
      {
        id: "r1",
        title: "Sunlit Studio — Gulberg III",
        rent: "Rs. 32,000 / mo",
        distance: "0.8 km away",
        facilities: "Wi-Fi • AC • Attached Bath",
        rating: "★ 4.8 (24 reviews)",
        image: "room-1.webp",
        reviews: [
          { author: "Hira K.", text: "Bright, quiet street and very responsive landlord." },
          { author: "Zain M.", text: "Fast Wi-Fi and clean attached bath." },
        ],
      },
      {
        id: "r2",
        title: "Private Room — Model Town",
        rent: "Rs. 24,500 / mo",
        distance: "2.1 km away",
        facilities: "Wi-Fi • Study Desk • Laundry",
        rating: "★ 4.6 (18 reviews)",
        image: "room-2.webp",
        reviews: [
          { author: "Saad R.", text: "Great study setup for university students." },
        ],
      },
      {
        id: "r3",
        title: "Balcony Suite — DHA Phase 5",
        rent: "Rs. 42,000 / mo",
        distance: "4.5 km away",
        facilities: "Wi-Fi • AC • Balcony • Parking",
        rating: "★ 4.9 (31 reviews)",
        image: "room-3.webp",
        reviews: [
          { author: "Amna S.", text: "Spacious balcony and dedicated parking." },
        ],
      },
    ],

    tenantPayments: [
      { date: "2026-11-01", amount: "Rs. 35,000", status: "Paid" },
      { date: "2026-10-01", amount: "Rs. 35,000", status: "Paid" },
      { date: "2026-09-01", amount: "Rs. 35,000", status: "Paid" },
      { date: "2026-08-01", amount: "Rs. 35,000", status: "Paid" },
      { date: "2026-07-01", amount: "Rs. 35,000", status: "Missed" },
      { date: "2026-06-01", amount: "Rs. 35,000", status: "Paid" },
    ],

    complaints: [
      {
        id: "c1",
        title: "Water leakage in bathroom",
        category: "Plumbing",
        tenant: "Sara Ahmed",
        room: "Room 1, Gulberg Residency",
        date: "2026-11-28",
        status: "In progress",
        description: "Steady drip under the bathroom sink pipe.",
        update: "Plumber scheduled for tomorrow at 11:00 AM.",
        isNewUpdate: true,
      },
      {
        id: "c2",
        title: "Broken door lock",
        category: "Security",
        tenant: "Zainab Ali",
        room: "Room 2, Gulberg Residency",
        date: "2026-11-12",
        status: "Resolved",
        description: "Main latch was sticking and needed replacement.",
        update: "Lock replaced and tested.",
        isNewUpdate: false,
      },
      {
        id: "c3",
        title: "Ceiling fan not working",
        category: "Electrical",
        tenant: "Ayesha Tariq",
        room: "Room 3, Gulberg Residency",
        date: "2026-11-30",
        status: "Received",
        description: "Fan regulator stopped responding on speed 3.",
        update: "Assigned to building electrician.",
        isNewUpdate: true,
      },
    ],

    tenantNotifications: [
      { id: "tn1", title: "Rent due in 3 days", body: "December rent of Rs. 35,000 is due on 1 Dec 2026.", status: "New" },
      { id: "tn2", title: "Landlord replied to complaint", body: "Plumber scheduled for Water leakage in bathroom.", status: "New" },
      { id: "tn3", title: "November rent confirmed", body: "Receipt #RM-2026-11 is ready to download.", status: "Read" },
      { id: "tn4", title: "Broken door lock resolved", body: "Your complaint was marked Resolved by Usman Malik.", status: "Read" },
    ],

    landlordNotifications: [
      { id: "ln1", title: "New complaint from Room 3", body: "Ayesha Tariq reported: Ceiling fan not working.", status: "New" },
      { id: "ln2", title: "Overdue rent alert", body: "Bilal Khan (Room 7) is 6 days past due date.", status: "New" },
      { id: "ln3", title: "Payment recorded", body: "Zainab Ali — Rs. 42,000 marked Paid.", status: "Read" },
      { id: "ln4", title: "Complaint resolved", body: "Broken door lock in Room 2 closed.", status: "Read" },
    ],

    properties: [
      {
        id: "p1",
        name: "Gulberg Residency",
        address: "Main Blvd, Gulberg III, Lahore",
        type: "Apartment Building",
        totalRooms: 8,
        occupied: 6,
        status: "Active",
        image: "prop-1.webp",
        rooms: [
          { name: "Room 1", tenant: "Sara Ahmed • Rs. 35,000/mo", status: "Occupied" },
          { name: "Room 2", tenant: "Available for rent • Rs. 32,000/mo", status: "Vacant" },
          { name: "Room 3", tenant: "Ayesha Tariq • Rs. 35,000/mo", status: "Occupied" },
          { name: "Room 4", tenant: "Hamza Raza • Rs. 32,000/mo", status: "Occupied" },
        ],
      },
      {
        id: "p2",
        name: "Model Town Suites",
        address: "Block C, Model Town, Lahore",
        type: "Townhouse",
        totalRooms: 6,
        occupied: 5,
        status: "Active",
        image: "prop-2.webp",
        rooms: [
          { name: "Room 7", tenant: "Bilal Khan • Rs. 28,000/mo", status: "Occupied" },
          { name: "Room 8", tenant: "Available for rent • Rs. 26,000/mo", status: "Vacant" },
        ],
      },
      {
        id: "p3",
        name: "DHA Phase 5 Annex",
        address: "Sector K, DHA Phase 5, Lahore",
        type: "Villa Annex",
        totalRooms: 4,
        occupied: 4,
        status: "Active",
        image: "prop-3.webp",
        rooms: [{ name: "Room 2", tenant: "Zainab Ali • Rs. 42,000/mo", status: "Occupied" }],
      },
    ],

    tenants: [
      { id: "t1", name: "Ayesha Tariq", room: "Room 3", property: "Gulberg Residency", phone: "+92 333 9124401", rent: "Rs. 35,000", dueDate: "1 Dec 2026", status: "Paid" },
      { id: "t2", name: "Sara Ahmed", room: "Room 1", property: "Gulberg Residency", phone: "+92 321 8451209", rent: "Rs. 35,000", dueDate: "1 Dec 2026", status: "Pending" },
      { id: "t3", name: "Bilal Khan", room: "Room 7", property: "Model Town Suites", phone: "+92 301 7742218", rent: "Rs. 28,000", dueDate: "25 Nov 2026", status: "Overdue" },
      { id: "t4", name: "Zainab Ali", room: "Room 2", property: "DHA Phase 5 Annex", phone: "+92 345 6610982", rent: "Rs. 42,000", dueDate: "1 Dec 2026", status: "Paid" },
    ],
  };
}

let account = null;
let sharedListings = [];
let pendingViewing = null;
let sessionToken = "";
async function api(action, data = {}) {
  let response;
  try {
    response = await fetch("/api/" + action, {method:"POST", headers:{"Content-Type":"application/json", Authorization:"Bearer " + sessionToken}, body:JSON.stringify(data)});
  } catch { throw new Error("Cannot reach RentMate. Check your connection and try again."); }
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || "Request failed. Please try again.");
  return result;
}
let state = getDefaultData();
let drawerOpen = false;
let simulateError = new URLSearchParams(window.location.search).get("simulateError") === "1";

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY + ":" + account.email);
    return raw ? { ...getDefaultData(), ...JSON.parse(raw) } : getDefaultData();
  } catch {
    return getDefaultData();
  }
}

function saveState() {
  try {
    if (!account) return;
    localStorage.setItem(STORAGE_KEY + ":" + account.email, JSON.stringify(state));
  } catch {
    showToast("Your changes could not be saved. Check available browser storage.");
  }
}

function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function toneForStatus(st) {
  if (["Paid", "Resolved", "Active", "Occupied"].includes(st)) return "success";
  if (["Pending", "In progress"].includes(st)) return "warn";
  if (["Overdue", "Missed"].includes(st)) return "error";
  if (["New", "Received", "Tenant", "Landlord"].includes(st)) return "info";
  return "neutral";
}

function badge(label, tone) {
  const t = tone || toneForStatus(label);
  return `<span class="badge badge-${t}">${esc(label)}</span>`;
}

function go(screen) {
  if (screen === "S01") pendingViewing = null;
  state.screen = screen;
  drawerOpen = false;
  simulateError = false;
  saveState();
  render();
  window.scrollTo({ top: 0, behavior: "instant" });
}

function showToast(msg, onUndo) {
  const root = document.getElementById("toast-root");
  root.innerHTML = `
    <div class="toast" role="status">
      <span>${esc(msg)}</span>
      ${onUndo ? `<button type="button" class="toast-undo" id="toast-undo-btn">Undo</button>` : ""}
    </div>
  `;
  if (onUndo) {
    document.getElementById("toast-undo-btn").onclick = () => {
      onUndo();
      root.innerHTML = "";
    };
  }
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => { root.innerHTML = ""; }, onUndo ? 5000 : 3500);
}

function openModal(html) {
  document.getElementById("modal-root").innerHTML = `
    <div class="modal-backdrop" role="dialog" aria-modal="true" onclick="if(event.target===this) closeModal()">
      <div class="modal-box">${html}</div>
    </div>
  `;
}

function closeModal() {
  document.getElementById("modal-root").innerHTML = "";
}

function confirmAction(title, message, confirmLabel, onConfirm, destructive = false) {
  window.__pendingConfirm = () => {
    closeModal();
    onConfirm();
  };
  openModal(`
    <h2 style="font-size:20px;color:var(--navy);margin-bottom:8px">${esc(title)}</h2>
    <p style="font-size:16px;color:var(--text-sec);margin-bottom:24px">${esc(message)}</p>
    <div class="row-actions" style="justify-content:flex-end">
      <button type="button" class="btn btn-secondary btn-sm" onclick="closeModal()">Cancel</button>
      <button type="button" class="btn ${destructive ? "btn-destructive" : "btn-primary"} btn-sm" onclick="window.__pendingConfirm()">${esc(confirmLabel)}</button>
    </div>
  `);
}

function renderOfflineBanner() {
  const root = document.getElementById("offline-root");
  if (navigator.onLine) {
    root.innerHTML = "";
  } else {
    root.innerHTML = `
      <div class="offline-banner" role="alert">
        <span>You're offline. Check your connection and try again.</span>
        <button type="button" class="btn btn-secondary btn-sm" onclick="window.location.reload()">Retry</button>
      </div>
    `;
  }
}

window.addEventListener("online", renderOfflineBanner);
window.addEventListener("offline", renderOfflineBanner);

function renderNav(type, active) {
  const isPublic = type === "public";
  const isTenant = type === "tenant";
  const tabs = isTenant
    ? [["Dashboard", "S06"], ["Rent & Payments", "S07"], ["Complaints", "S09"], ["Notifications", "S12"], ["Profile & Settings", "S13"]]
    : [["Dashboard", "S14"], ["Properties & Rooms", "S15"], ["Tenants", "S18"], ["Rent & Payments", "S21"], ["Complaints", "S23"], ["Notifications", "S24"], ["Profile & Settings", "S25"]];

  const brandTarget = isPublic ? "S01" : isTenant ? "S06" : "S14";
  const initials = isTenant ? state.tenantUser.initials : state.landlordUser.initials;

  const drawerHtml = drawerOpen ? `
    <div class="drawer-backdrop" onclick="if(event.target===this){drawerOpen=false;render();}">
      <div class="drawer-panel">
        <div class="stack-sm">
          <div class="page-header" style="margin-bottom:12px">
            <strong style="font-size:18px;color:var(--navy)">Menu</strong>
            <button type="button" class="hamburger-btn" style="display:grid" aria-label="Close menu" onclick="drawerOpen=false;render()">✕</button>
          </div>
          ${isPublic ? `
            <button class="nav-link" style="text-align:left" onclick="go('S01')">Home</button>
            <button class="nav-link" style="text-align:left" onclick="go('S03')">Login</button>
            <button class="nav-link" style="text-align:left" onclick="go('S02')">Sign up</button>
          ` : tabs.map(([l, t]) => `<button class="nav-link ${active === l ? "active" : ""}" style="text-align:left" onclick="go('${t}')">${l}</button>`).join("")}
        </div>
        ${!isPublic ? `<button class="btn btn-destructive btn-full" onclick="confirmLogout()">Log Out</button>` : ""}
      </div>
    </div>
  ` : "";

  return `
    <header class="navbar">
      <div class="navbar-inner">
        <button type="button" class="brand" onclick="go('${brandTarget}')">
          <span class="brand-mark">R</span>
          <span>RentMate</span>
        </button>
        <nav class="nav-links" aria-label="Primary">
          ${isPublic ? `
            <button type="button" class="nav-link" onclick="go('S01'); setTimeout(()=>document.getElementById('features')?.scrollIntoView({behavior:'smooth'}),40)">Features</button>
            <button type="button" class="nav-link" onclick="go('S01'); setTimeout(()=>document.getElementById('how-it-works')?.scrollIntoView({behavior:'smooth'}),40)">How it Works</button>
            <button type="button" class="nav-link" onclick="go('S01'); setTimeout(()=>document.getElementById('contact-us')?.scrollIntoView({behavior:'smooth'}),40)">Contact Us</button>
          ` : tabs.map(([l, t]) => `<button type="button" class="nav-link ${active === l ? "active" : ""}" onclick="go('${t}')">${l}</button>`).join("")}
        </nav>
        <div class="nav-right">
          ${isPublic ? `
            <button type="button" class="btn btn-secondary btn-sm" onclick="go('S03')">Login</button>
            <button type="button" class="btn btn-primary btn-sm" onclick="go('S02')">Sign up</button>
          ` : `
            <span class="avatar-pill">${esc(initials)}</span>
            <button type="button" class="btn btn-secondary btn-sm" onclick="confirmLogout()">Log Out</button>
          `}
        </div>
        <button type="button" class="hamburger-btn" aria-label="Open menu" onclick="drawerOpen=true;render()">☰</button>
      </div>
    </header>
    ${drawerHtml}
  `;
}

function confirmLogout() {
  confirmAction("Confirm Log Out", "Are you sure you want to log out of your RentMate account?", "Log Out", () => {
    if (window.sharedRentMate) api("logout").catch(() => {});
    sessionToken = "";
    viewingRequests = [];
    account = null;
    state = getDefaultData();
    go("S01");
    showToast("You have been logged out.");
  }, true);
}

function breadcrumbs(items) {
  return `
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      ${items.map((it, idx) => `${idx > 0 ? "<span>›</span>" : ""}${it.to ? `<button type="button" onclick="go('${it.to}')">${esc(it.label)}</button>` : `<span>${esc(it.label)}</span>`}`).join("")}
    </nav>
  `;
}

async function refreshPublicRooms() {
  if (!window.sharedRentMate || state.screen !== "S01") return;
  try {
    const response = await fetch("/api/listings");
    if (!response.ok) throw new Error();
    const listings = await response.json();
    if (state.screen !== "S01") return;
    sharedListings = listings;
    const section = document.getElementById("rooms");
    if (section) section.outerHTML = roomCatalogue();
  } catch { if (state.screen === "S01") showToast("Could not refresh listings. Reload to try again."); }
}
window.addEventListener("focus", refreshPublicRooms);
function renderS01() {
  refreshPublicRooms();
  const features = [
    ["📊", "Dashboard", "At-a-glance rent totals, pending dues, and open complaints."],
    ["🏢", "Property Management", "Organize buildings, addresses, and active rental units."],
    ["🛏️", "Room Management", "Track room occupancy, monthly rates, and vacant spaces."],
    ["👥", "Tenant Management", "Keep tenant profiles, move-in dates, and contacts handy."],
    ["💳", "Rent & Payments", "Record payments in seconds and share digital receipts."],
    ["🛠️", "Complaints", "Log maintenance issues with photos and live status updates."],
    ["🔔", "Notifications & Reminders", "Automated due-date alerts so no payment slips through."],
    ["🔐", "Account & Authentication", "Dedicated portals for both landlords and tenants."],
  ];
  return `
    ${renderNav("public")}
    <main id="main-content">
      <section class="hero-section">
        <div class="hero-inner">
          <div>
            ${badge("Trusted by landlords & tenants across Lahore", "info")}
            <h1 class="hero-title">Manage Rent and Tenants in one place</h1>
            <a class="btn btn-secondary" href="#rooms">Browse properties</a>
            <p class="hero-desc">Track monthly rent payments, manage properties and rooms, and resolve tenant maintenance requests without messy spreadsheets or lost messages.</p>
            <div class="row-actions">
              <button type="button" class="btn btn-primary" onclick="go('S02')">Sign up</button>
              <button type="button" class="btn btn-secondary" onclick="go('S03')">Login</button>
            </div>
          </div>
          <img class="hero-img" src="hero-apartment.webp" alt="Modern residential apartment building" />
        </div>
      </section>

      ${roomCatalogue()}
      <section id="features" class="section-band">
        <div class="section-inner">
          <h2 class="section-heading">Features</h2>
          <p class="section-sub">Everything you need to run residential rentals smoothly.</p>
          <div class="grid-4">
            ${features.map(([ic, title, desc]) => `
              <div class="card card-compact">
                <div class="feature-icon" aria-hidden="true">${ic}</div>
                <h3 style="font-size:20px;color:var(--navy);margin-bottom:6px">${title}</h3>
                <p style="font-size:16px;color:var(--text-sec)">${desc}</p>
              </div>
            `).join("")}
          </div>
        </div>
      </section>

      <section id="how-it-works" class="section-band white">
        <div class="section-inner">
          <h2 class="section-heading" style="margin-bottom:24px">How it works</h2>
          <div class="grid-3">
            ${[
              ["1", "Create an Account", "Sign up as a landlord or tenant in under a minute."],
              ["2", "Add a property", "Set up your rooms, monthly rent, and assign tenants."],
              ["3", "Check complaints status", "Track rent dues and resolve maintenance requests live."],
            ].map(([num, title, desc]) => `
              <div class="step-card">
                <div>
                  <h3 style="font-size:20px;color:var(--navy);margin-bottom:6px">${title}</h3>
                  <p style="font-size:16px;color:var(--text-sec)">${desc}</p>
                </div>
                <div class="step-num" aria-hidden="true">${num}</div>
              </div>
            `).join("")}
          </div>
        </div>
      </section>

      <section id="contact-us" class="section-band">
        <div class="section-inner">
          <h2 class="section-heading">Contact us</h2>
          <p class="section-sub">Have questions about onboarding your property or tenant portal? Reach our Lahore support team.</p>
          <div class="grid-3">
            <div class="card card-compact"><div style="font-size:14px;font-weight:600;color:var(--primary)">Email</div><div style="font-size:16px;font-weight:600;color:var(--navy);margin-top:4px">support@rentmate.pk</div></div>
            <div class="card card-compact"><div style="font-size:14px;font-weight:600;color:var(--primary)">Phone</div><div style="font-size:16px;font-weight:600;color:var(--navy);margin-top:4px">+92 42 3576 1190</div></div>
            <div class="card card-compact"><div style="font-size:14px;font-weight:600;color:var(--primary)">Office Hours</div><div style="font-size:16px;font-weight:600;color:var(--navy);margin-top:4px">Mon – Sat, 9:00 AM – 6:00 PM PKT</div></div>
          </div>
        </div>
      </section>
    </main>
    <footer class="footer">
      <div class="footer-inner">
        <strong>RentMate — Rental & Tenant Management</strong>
        <span style="font-size:14px;color:#cbd5e1">© 2026 RentMate. Built for Lahore landlords & tenants.</span>
      </div>
    </footer>
  `;
}

function togglePwd(id, btn) {
  const inp = document.getElementById(id);
  if (!inp) return;
  const show = inp.type === "password";
  inp.type = show ? "text" : "password";
  btn.textContent = show ? "Hide" : "Show";
}

function validateAuthForm(mode) {
  const email = document.getElementById("auth-email")?.value.trim() || "";
  const pwd = document.getElementById("auth-pwd")?.value || "";
  const name = document.getElementById("auth-name")?.value.trim() || "";
  let ok = true;

  if (mode === "S02") {
    const ne = document.getElementById("err-name");
    if (!name) { ne.textContent = "Please enter your full name."; ok = false; } else ne.textContent = "";
  }
  const ee = document.getElementById("err-email");
  if (!/^[A-Z0-9_%+'-]+(?:\.[A-Z0-9_%+'-]+)*@(?:[A-Z0-9](?:[A-Z0-9-]*[A-Z0-9])?\.)+[A-Z]{2,63}$/i.test(email)) {
    ee.textContent = "Enter a valid email address, such as name@example.com or name@example.pk."; ok = false;
  } else ee.textContent = "";

  {
    const pe = document.getElementById("err-pwd");
    if (pwd.length < 8 || pwd.length > 256 || !/\d/.test(pwd)) {
      pe.textContent = "Password must be at least 8 characters and include a number."; ok = false;
    } else pe.textContent = "";
  }
  const btn = document.getElementById("auth-submit");
  if (btn) btn.disabled = !ok;
  return ok;
}

function renderAuth(mode) {
  const isSignUp = mode === "S02";
  const isForgot = mode === "S05";
  const isTenant = mode === "S03" || (isSignUp && state.role === "Tenant");
  return `
    ${renderNav("public")}
    <main id="main-content" class="auth-wrap">
      <form class="auth-card stack-md" novalidate onsubmit="handleAuthSubmit(event, '${mode}')">
        <button type="button" class="link-btn" onclick="go('${isForgot ? "S03" : "S01"}')">&lt; Back</button>
        <div>
          <h1 style="font-size:32px;font-weight:700;color:var(--navy)">${isSignUp ? "Create an Account" : isForgot ? "Recover or Reset Password" : "Welcome Back"}</h1>
          <p style="font-size:16px;color:var(--text-sec);margin-top:4px">${isSignUp ? "Join RentMate to manage rent, rooms, and maintenance." : isForgot ? "Enter your registered email, saved recovery code and new password. For either shared demo account, use RentMate2026." : mode === "S04" ? "Sign in to manage your properties and tenants." : "Sign in to your RentMate tenant portal."}</p>
        </div>

        ${!isForgot ? `
          <div class="field">
            <span class="field-label">I am a</span>
            <div class="role-toggle">
              <button type="button" class="role-pill ${isTenant ? "active" : ""}" onclick="${isSignUp ? "state.role='Tenant';saveState();render()" : "go('S03')"}">Tenant</button>
              <button type="button" class="role-pill ${!isTenant ? "active" : ""}" onclick="${isSignUp ? "state.role='Landlord';saveState();render()" : "go('S04')"}">Landlord</button>
            </div>
          </div>
        ` : ""}

        ${isSignUp ? `
          <div class="field">
            <label class="field-label" for="auth-name">Full Name</label>
            <input class="input" id="auth-name" placeholder="Enter your full name" oninput="validateAuthForm('${mode}')" />
            <div class="field-error" id="err-name"></div>
          </div>
        ` : ""}

        <div class="field">
          <label class="field-label" for="auth-email">Email</label>
          <input class="input" id="auth-email" type="email" placeholder="name@example.com" oninput="validateAuthForm('${mode}')" />
          <div class="field-error" id="err-email"></div>
        </div>

        ${isForgot ? '<label>Recovery code<input id="auth-code" class="input" autocomplete="off" spellcheck="false" /></label>' : ""}
          <div class="field">
            <label class="field-label" for="auth-pwd">${isForgot ? "New password" : "Password"}</label>
            <div class="input-wrap">
              <input class="input" id="auth-pwd" type="password" oninput="validateAuthForm('${mode}')" />
              <button type="button" class="pwd-toggle" onclick="togglePwd('auth-pwd', this)">Show</button>
            </div>
            <div class="field-error" id="err-pwd"></div>
          </div>

        ${!isSignUp && !isForgot ? `<div><button type="button" class="link-btn" onclick="go('S05')">Forgot password?</button></div>` : ""}

        ${!isSignUp && !isForgot ? `<p class="sub-box">Demo ${isTenant ? "tenant" : "landlord"} login<br>${isTenant ? DEMO_TENANT : DEMO_LANDLORD}<br>Password: RentMate2026</p>` : ""}
        <div id="auth-message" role="alert"></div>
        <button type="submit" id="auth-submit" class="btn btn-primary btn-full">${isSignUp ? "Sign Up" : isForgot ? "Reset password" : "Login"}</button>

        <div style="text-align:center;font-size:14px;color:var(--text-sec)">
          ${isSignUp ? `<button type="button" class="link-btn" onclick="go('S03')">Already have an account? Login</button>` : isForgot ? `<button type="button" class="link-btn" onclick="go('S03')">Back to Log In</button>` : `<button type="button" class="link-btn" onclick="go('S02')">Don't have an account? Sign up</button>`}
        </div>
      </form>
    </main>
  `;
}

// IndexedDB enforces one normalized email across both roles and all tabs.
async function accountRecord(email, registration, previous) {
  const db = await new Promise((resolve, reject) => {
    const request = indexedDB.open("rentmate-accounts", 1);
    request.onupgradeneeded = () => request.result.createObjectStore("accounts", { keyPath: "email" });
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  try {
    return await new Promise((resolve, reject) => {
      const tx = db.transaction("accounts", registration ? "readwrite" : "readonly");
      const store = tx.objectStore("accounts");
      const request = registration && !previous ? store.add(registration) : store.get(email);
      if (previous) request.onsuccess = () => {
        const saved = request.result;
        if (!saved || saved.hash !== previous.hash || saved.recoveryHash !== previous.recoveryHash) { tx.abort(); return; }
        store.put(registration);
      };
      tx.oncomplete = () => resolve(registration || request.result);
      tx.onabort = () => reject(tx.error || request.error);
    });
  } finally {
    db.close();
  }
}

function newRecoveryCode() {
  return Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2,"0")).join("");
}

async function passwordHash(password, salt) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: 600000, hash: "SHA-256" }, key, 256);
  return Array.from(new Uint8Array(bits), byte => byte.toString(16).padStart(2, "0")).join("");
}

async function handleAuthSubmit(e, mode) {
  e.preventDefault();
  const form = e.currentTarget;
  if (form.dataset.busy || !validateAuthForm(mode)) return;
  const email = form.querySelector("#auth-email").value.trim().toLowerCase();
  const password = form.querySelector("#auth-pwd")?.value;
  const role = mode === "S02" ? state.role : mode === "S04" ? "Landlord" : "Tenant";
  const message = form.querySelector("#auth-message");
  const button = form.querySelector("#auth-submit");
  form.dataset.busy = "1";
  button.disabled = true;
  message.textContent = "";
  try {
    let record;
    let issuedCode;
    const code = form.querySelector("#auth-code")?.value.trim();
    if (mode === "S05" && !code) { message.textContent = "Enter your saved recovery code."; return; }
    if (window.sharedRentMate) {
      record = await api(({S02:"signup",S05:"recovery"})[mode] || "login", {email,password,role,code,name:form.querySelector("#auth-name")?.value.trim()});
      if (!form.isConnected) return;
      if (mode === "S05") {
        go(record.role === "Landlord" ? "S04" : "S03"); showToast("Password reset. Log in with your new password."); return;
      }
      issuedCode = record.recoveryCode;
      sessionToken = record.token;
    } else {
    const demo = email === DEMO_TENANT || email === DEMO_LANDLORD;
    record = demo ? { name: email === DEMO_TENANT ? "Sara Ahmed" : "Usman Malik", role: email === DEMO_TENANT ? "Tenant" : "Landlord" } : await accountRecord(email);
    if (mode === "S02") {
      if (record) {
        message.textContent = "This email is already registered. Log in with your existing account.";
        return;
      }
      const salt = crypto.getRandomValues(new Uint8Array(16));
      const name = form.querySelector("#auth-name").value.trim();
      record = { email, role, name, salt, hash: await passwordHash(password, salt) };
      issuedCode = newRecoveryCode();
      record.recoveryHash = await passwordHash(issuedCode,salt);
      await accountRecord(email, record);
    } else if (!record) {
      message.textContent = "No account is registered with this email on this device. Sign up first.";
      return;
    } else if (mode === "S05") {
      if (demo) { message.textContent = "The shared demo password is RentMate2026."; return; }
      if (!record.recoveryHash || await passwordHash(code,record.salt) !== record.recoveryHash) {
        message.textContent = "Email or recovery code is incorrect."; return;
      }
      const salt = crypto.getRandomValues(new Uint8Array(16));
      await accountRecord(email,{...record,salt,hash:await passwordHash(password,salt),recoveryHash:null},record);
      go(record.role === "Landlord" ? "S04" : "S03"); showToast("Password reset. Log in with your new password.");
      return;
    } else if (demo ? password !== "RentMate2026" : await passwordHash(password, record.salt) !== record.hash) {
      message.textContent = "Incorrect password. Please try again.";
      return;
    } else if (record.role !== role) {
      message.textContent = "Please use the " + record.role + " login.";
      return;
    } else if (!demo && !record.recoveryHash) {
      issuedCode = newRecoveryCode();
      await accountRecord(email,{...record,recoveryHash:await passwordHash(issuedCode,record.salt)},record);
    }
    }
    if (!form.isConnected) return;
    if (issuedCode) window.prompt("Save your one-time password recovery code in a safe place. Copy it now, then press OK to continue.",issuedCode);
    account = { email, role };
    state = loadState();
    state.role = role;
    const profile = role === "Tenant" ? state.tenantUser : state.landlordUser;
    if (profile.email !== email || !localStorage.getItem(STORAGE_KEY + ":" + email)) {
      profile.name = record.name;
      profile.initials = record.name.split(/\s+/).map(word => word[0]).slice(0, 2).join("").toUpperCase();
    }
    profile.email = email;
    await refreshRequests();
    go(role === "Tenant" ? "S06" : "S14");
    if (pendingViewing && role === "Tenant") {
      openRoomModal(pendingViewing.id);
      const input = document.getElementById("viewing-message");
      if (input) input.value = pendingViewing.message;
    }
    pendingViewing = null;
  } catch (error) {
    account = null;
    message.textContent = window.sharedRentMate ? error.message : error.name === "ConstraintError"
      ? "This email is already registered. Log in with your existing account."
      : "Unable to access account data. Allow browser storage and open RentMate on localhost or HTTPS, then try again.";
  } finally {
    delete form.dataset.busy;
    if (form.isConnected) validateAuthForm(mode);
  }
}

const DEMO_TENANT = "demo.tenant@rentmate.pk";
const DEMO_LANDLORD = "demo.landlord@rentmate.pk";
let viewingRequests = [];

function availableRooms() {
  const rooms = getDefaultData().roomsNearYou.map(room => ({...room, owner: DEMO_LANDLORD}));
  if (window.sharedRentMate) return sharedListings.map(p => ({
    id:p.id, owner:p.owner, title:p.name, distance:p.address, rent:p.totalRooms + " rooms", facilities:p.type,
    rating:"No reviews yet", reviews:[], image:"prop-1.webp"
  })).concat(rooms);
  const prefix = STORAGE_KEY + ":";
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (!key?.startsWith(prefix)) continue;
    const saved = JSON.parse(localStorage.getItem(key));
    if (saved.role !== "Landlord") continue;
    for (const p of saved.properties || []) {
      if (!/^p[0-9a-f-]{5,}$/i.test(p.id) || p.occupied >= p.totalRooms) continue;
      rooms.unshift({ id: p.id, owner: key.slice(prefix.length), title: p.name, distance: p.address,
        facilities: p.type, rent: (p.totalRooms - p.occupied) + " rooms available", rating: "No reviews yet",
        reviews: [], image: "prop-1.webp" });
    }
  }
  return rooms;
}

function requestDatabase() {
  return new Promise((resolve, reject) => {
    const open = indexedDB.open("rentmate-viewings", 1);
    open.onupgradeneeded = () => open.result.createObjectStore("requests", {keyPath: "id"});
    open.onsuccess = () => resolve(open.result);
    open.onerror = () => reject(open.error);
  });
}

async function requestTransaction(mode, action) {
  const db = await requestDatabase();
  try {
    return await new Promise((resolve, reject) => {
      const tx = db.transaction("requests", mode);
      const result = action(tx.objectStore("requests"));
      tx.oncomplete = () => resolve(result.result);
      tx.onabort = () => reject(tx.error || new Error("Request could not be saved."));
    });
  } finally { db.close(); }
}

async function refreshRequests() {
  const current = account;
  if (window.sharedRentMate) {
    const data = await api("housing");
    if (current !== account) return;
    sharedListings = data.listings;
    viewingRequests = data.requests;
    if (current.role === "Landlord") state.properties = sharedListings.filter(p => p.owner === current.email).map(p => ({
      ...p, occupied:0, status:"Active",image:"prop-1.webp",
      rooms:Array.from({length:p.totalRooms}, (_,i) => ({name:"Room "+(i+1),tenant:"Available for rent",status:"Vacant"}))
    })).concat(getDefaultData().properties);
    return;
  }
  const all = await requestTransaction("readonly", store => store.getAll());
  if (current === account) viewingRequests = all.filter(r => current && (current.role === "Tenant" ? r.tenant : r.owner) === current.email);
}

const viewingUpdates = typeof BroadcastChannel === "function" ? new BroadcastChannel("rentmate-viewing-updates") : null;
async function refreshHousing() {
  if (!account) return;
  try {
    await refreshRequests();
    if (["S06","S12","S14","S24"].includes(state.screen)) render();
  } catch { showToast("Could not refresh housing requests. Please try again."); }
}
if (viewingUpdates) viewingUpdates.onmessage = refreshHousing;
if (window.sharedRentMate) setInterval(() => {
  if (!document.hidden && ["S06","S12","S14","S24"].includes(state.screen) && !document.getElementById("modal-root").firstElementChild) refreshHousing();
}, 5000);
window.addEventListener("storage", refreshHousing);
window.addEventListener("focus", refreshHousing);

async function sendViewing(id) {
  if (!account) {
    pendingViewing = {id, message: document.getElementById("viewing-message").value};
    closeModal(); state.role = "Tenant"; go("S03");
    showToast("Log in or sign up as a tenant to request this viewing."); return;
  }
  if (account.role !== "Tenant") { showToast("Use a tenant account to request a viewing."); return; }
  try {
    const room = availableRooms().find(r => r.id === id);
    if (!room) { closeModal(); await refreshHousing(); showToast("This property is no longer available."); return; }
    const message = document.getElementById("viewing-message").value.trim();
    if (message.length > 500) { showToast("Keep your message within 500 characters."); return; }
    const request = {id: JSON.stringify([room.owner,id,account.email]), propertyId: id,
      owner: room.owner, tenant: account.email, title: room.title, address: room.distance, message, status: "Pending"};
    if (window.sharedRentMate) await api("request", {propertyId:id,message});
    else await requestTransaction("readwrite", store => {
      const previous = store.get(request.id);
      previous.onsuccess = () => {
        if (previous.result?.status === "Cancelled") store.put(request);
        else store.add(request);
      };
      return previous;
    });
    closeModal(); await refreshHousing(); viewingUpdates?.postMessage("changed");
    showToast("Viewing request sent.");
  } catch (err) { showToast(window.sharedRentMate ? err.message : err.name === "ConstraintError" ? "You already requested this viewing." : "Could not send your request. Please try again."); }
}

function viewingDecision(button, cancel) {
  const id = button.dataset.id;
  const request = viewingRequests.find(r => r.id === id);
  if (!request) return;
  openModal(`<form class="stack-md" id="viewing-decision"><h2>${cancel ? "Cancel viewing?" : "Accept viewing"}</h2>
    <p>${esc(request.title)} · ${esc(request.address)}</p>
    ${cancel ? "<p>Both accounts will see this viewing as cancelled.</p>" : '<label>Message to tenant (optional)<textarea class="input" name="reply" maxlength="500" placeholder="e.g. Saturday at 3 pm, meet at the main entrance"></textarea></label>'}
    <p role="alert"></p><div class="row-actions"><button class="btn btn-secondary" type="button" onclick="closeModal()">Back</button>
    <button class="btn btn-primary" type="submit">${cancel ? "Confirm cancellation" : "Confirm acceptance"}</button></div></form>`);
  const form = document.getElementById("viewing-decision");
  form.onsubmit = async event => {
    event.preventDefault();
    const submit = form.querySelector('[type="submit"]');
    if (submit.disabled) return;
    submit.disabled = true;
    const reply = form.elements.reply?.value.trim() || "";
    try {
      if (window.sharedRentMate) await api(cancel ? "cancel" : "accept", {id,reply});
      else await requestTransaction("readwrite", store => {
        const get = store.get(id);
        get.onsuccess = () => {
          const r = get.result;
          const owner = account?.role === "Landlord" && account.email === r?.owner;
          const tenant = account?.role === "Tenant" && account.email === r?.tenant;
          const allowed = cancel ? (owner || tenant) && ["Pending","Accepted"].includes(r?.status)
            : owner && r.status === "Pending" && availableRooms().some(p => p.id === r.propertyId && p.owner === r.owner);
          if (!allowed) { store.transaction.abort(); return; }
          store.put(cancel ? {...r,status:"Cancelled"} : {...r,reply,status:"Accepted"});
        };
        return get;
      });
      closeModal(); await refreshHousing(); viewingUpdates?.postMessage("changed");
      showToast(cancel ? "Viewing cancelled." : "Viewing accepted. Tenant notified.");
    } catch (error) {
      form.querySelector('[role="alert"]').textContent = window.sharedRentMate ? error.message : "Unable to update this request. Refresh and check its status.";
      submit.disabled = false;
    }
  };
}

function requestSection(landlord) {
  return `<section class="card stack-md"><h2>Viewing requests</h2>${viewingRequests.length ? viewingRequests.map(r => `
    <div class="list-row"><div><strong>${esc(r.title)}</strong><p>${esc(r.address)}</p>
    ${landlord ? `<p>Requested by ${esc(r.tenant)}</p>` : r.status === "Accepted" ? "<p>Your landlord accepted your viewing request.</p>" : ""}
    ${r.message ? `<p>${esc(r.message)}</p>` : ""}
    ${r.reply ? `<p><strong>Landlord’s message</strong> ${esc(r.reply)}</p>` : ""}</div>${badge(r.status)}
    ${landlord && r.status === "Pending" ? `<button class="btn btn-primary btn-sm" data-id="${esc(r.id)}" onclick="viewingDecision(this,false)">Accept viewing</button>` : ""}
    ${["Pending","Accepted"].includes(r.status) ? `<button class="btn btn-secondary btn-sm" data-id="${esc(r.id)}" onclick="viewingDecision(this,true)">Cancel viewing</button>` : ""}</div>`).join("") : "<p>No viewing requests yet.</p>"}</section>`;
}

function renderS06() {
  const u = state.tenantUser;
  return `
    ${renderNav("tenant", "Dashboard")}
    <main id="main-content" class="container stack-lg">
      ${breadcrumbs([{ label: "Dashboard" }])}
      ${!state.tourSeen ? `
        <div class="card card-compact" style="background:var(--primary-soft);border:1px solid #bfdbfe;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
          <div><strong style="color:var(--navy)">Welcome to RentMate!</strong><p style="font-size:14px;color:var(--text-sec)">Check your rent dues, browse rooms near you, or submit a complaint anytime.</p></div>
          <button type="button" class="btn btn-primary btn-sm" onclick="state.tourSeen=true;saveState();render()">Got it</button>
        </div>
      ` : ""}
      <div class="page-header">
        <div>
          <h1 class="page-title">Dashboard</h1>
          <p class="page-subtitle">Welcome back, ${esc(u.name)} — ${esc(u.room)}</p>
        </div>
        <button type="button" class="btn btn-primary" onclick="go('S10')">Submit a Complaint</button>
      </div>

      <section class="card stack-md">
        <div class="page-header">
          <h2 style="font-size:20px;color:var(--navy)">Current Rent</h2>
          <button type="button" class="btn btn-soft btn-sm" onclick="go('S07')">View Rent Details</button>
        </div>
        <div class="grid-3">
          <div class="sub-box"><div style="font-size:14px;color:var(--text-sec)">Rent Amount</div><div style="font-size:22px;font-weight:700;color:var(--navy);margin-top:6px">${esc(u.rent)}</div></div>
          <div class="sub-box"><div style="font-size:14px;color:var(--text-sec)">Due Date</div><div style="font-size:22px;font-weight:700;color:var(--navy);margin-top:6px">${esc(u.dueDate)}</div></div>
          <div class="sub-box"><div style="font-size:14px;color:var(--text-sec)">Payment Status</div><div style="margin-top:8px">${badge(u.status)}</div></div>
        </div>
      </section>

      ${requestSection(false)}
      <section class="grid-3">
        <div class="card card-compact clickable-card" onclick="go('S08')">
          <h3 style="font-size:20px;color:var(--navy);margin-bottom:8px">Recent Payments</h3>
          ${state.tenantPayments.slice(0, 3).map(p => `<div class="list-row"><div><div style="font-size:14px;font-weight:600">${esc(p.date)}</div><div style="font-size:14px;color:var(--text-sec)">${esc(p.amount)}</div></div>${badge(p.status)}</div>`).join("")}
        </div>
        <div class="card card-compact clickable-card" onclick="go('S09')">
          <h3 style="font-size:20px;color:var(--navy);margin-bottom:8px">Complaints</h3>
          ${state.complaints.slice(0, 2).map(c => `<div class="list-row"><div><div style="font-size:14px;font-weight:600">${esc(c.title)}</div><div style="font-size:14px;color:var(--text-sec)">${esc(c.date)}</div></div>${badge(c.status)}</div>`).join("")}
        </div>
        <div class="card card-compact clickable-card" onclick="go('S12')">
          <h3 style="font-size:20px;color:var(--navy);margin-bottom:8px">Notifications</h3>
          ${state.tenantNotifications.slice(0, 2).map(n => `<div class="list-row"><div><div style="font-size:14px;font-weight:600">${esc(n.title)}</div><div style="font-size:14px;color:var(--text-sec)">${esc(n.body.slice(0, 30))}...</div></div>${badge(n.status)}</div>`).join("")}
        </div>
      </section>

      ${roomCatalogue()}
    </main>
  `;
}

function roomCatalogue() {
  return `      <section id="rooms" class="container stack-md">
        <div class="page-header">
          <h2 style="font-size:28px;font-weight:600;color:var(--navy)">Available Rooms Near You</h2>
          <span style="font-size:14px;color:var(--text-sec)"></span>
        </div>
        <div class="grid-3">
          ${availableRooms().map(r => `
            <article class="room-card">
              <img src="${r.image}" alt="${esc(r.title)}" />
              <div class="room-card-body">
                <h3 style="font-size:20px;font-weight:600;color:var(--navy)">${esc(r.title)}</h3>
                <div style="font-size:18px;font-weight:700;color:var(--primary)">${esc(r.rent)}</div>
                <div style="font-size:14px;color:var(--text-sec)">${esc(r.distance)} • ${esc(r.facilities)}</div>
                <div style="font-size:14px;font-weight:600;color:var(--warn)">${esc(r.rating)}</div>
                <div class="page-header" style="margin-top:auto;padding-top:8px">
                  <button type="button" class="btn btn-primary btn-sm" onclick="openRoomModal('${r.id}')">View Room</button>
                  <button type="button" class="link-btn" onclick="openRoomModal('${r.id}')">Reviews</button>
                </div>
              </div>
            </article>
          `).join("")}
        </div>
      </section>`;
}

function openRoomModal(id) {
  const r = availableRooms().find(x => x.id === id);
  if (!r) { showToast("This property is no longer available."); return; }
  openModal(`
    <div class="stack-md">
      <img src="${r.image}" alt="${esc(r.title)}" style="width:100%;height:190px;object-fit:cover;border-radius:12px" />
      <div>
        <h2 style="font-size:20px;color:var(--navy)">${esc(r.title)}</h2>
        <p style="font-size:16px;font-weight:700;color:var(--primary);margin-top:4px">${esc(r.rent)}</p>
        <p style="font-size:14px;color:var(--text-sec);margin-top:4px">${esc(r.distance)} • ${esc(r.facilities)}</p>
      </div>
      <div class="sub-box stack-sm">
        <strong style="font-size:14px;color:var(--navy)">Tenant Reviews (${esc(r.rating)})</strong>
        ${r.reviews.map(rv => `<div style="font-size:14px;color:var(--text-sec)"><strong>${esc(rv.author)}:</strong> ${esc(rv.text)}</div>`).join("")}
      </div>
      <label>Message to landlord (optional)<textarea class="input" id="viewing-message" maxlength="500" placeholder="Preferred viewing time or a question"></textarea></label>
      <div class="row-actions" style="justify-content:flex-end">
        <button type="button" class="btn btn-secondary btn-sm" onclick="closeModal()">Close</button>
        <button type="button" class="btn btn-primary btn-sm" onclick="sendViewing('${r.id}')">Request Viewing</button>
      </div>
    </div>
  `);
}

function renderS07() {
  const u = state.tenantUser;
  return `
    ${renderNav("tenant", "Rent & Payments")}
    <main id="main-content" class="container stack-lg">
      ${breadcrumbs([{ label: "Dashboard", to: "S06" }, { label: "Rent & Payments" }])}
      <div class="page-header">
        <h1 class="page-title">Rent & Payments</h1>
        <div class="row-actions">
          <button type="button" class="btn btn-secondary" onclick="go('S08')">View Payment History</button>
          <button type="button" class="btn btn-primary" onclick="go('S10')">Submit a Complaint</button>
        </div>
      </div>
      <div class="grid-3">
        <div class="card card-compact"><div style="font-size:14px;color:var(--text-sec)">Monthly Rent</div><div style="font-size:24px;font-weight:700;color:var(--navy);margin-top:6px">${esc(u.rent)}</div></div>
        <div class="card card-compact"><div style="font-size:14px;color:var(--text-sec)">Next Due Date</div><div style="font-size:24px;font-weight:700;color:var(--navy);margin-top:6px">${esc(u.dueDate)}</div></div>
        <div class="card card-compact"><div style="font-size:14px;color:var(--text-sec)">Payment Status</div><div style="margin-top:10px">${badge(u.status)}</div></div>
      </div>
      <div class="card stack-sm">
        <h2 style="font-size:20px;color:var(--navy)">Payment History</h2>
        <div class="table-head"><span>Date</span><span>Amount</span><span>Status</span></div>
        ${state.tenantPayments.map(p => `<div class="table-row"><span>${esc(p.date)}</span><strong>${esc(p.amount)}</strong><div>${badge(p.status)}</div></div>`).join("")}
      </div>
    </main>
  `;
}

function renderS08() {
  const rows = state.tenantPayments.filter(p => state.paymentFilter === "All" || p.status === state.paymentFilter);
  return `
    ${renderNav("tenant", "Rent & Payments")}
    <main id="main-content" class="container stack-md">
      ${breadcrumbs([{ label: "Dashboard", to: "S06" }, { label: "Rent & Payments", to: "S07" }, { label: "Payment History" }])}
      <div class="page-header">
        <h1 class="page-title">Payment History</h1>
        <button type="button" class="btn btn-primary" onclick="showToast('PDF receipt downloaded!')">Download Receipt</button>
      </div>
      <div class="row-actions">
        ${["All", "Paid", "Missed"].map(f => `<button type="button" class="btn btn-sm ${state.paymentFilter === f ? "btn-soft" : "btn-secondary"}" onclick="state.paymentFilter='${f}';saveState();render()">${f}</button>`).join("")}
      </div>
      <div class="card">
        <div class="table-head"><span>Date</span><span>Amount</span><span>Status</span></div>
        ${rows.map(p => `<div class="table-row"><span>${esc(p.date)}</span><strong>${esc(p.amount)}</strong><div>${badge(p.status)}</div></div>`).join("")}
      </div>
    </main>
  `;
}

function renderS09() {
  return `
    ${renderNav("tenant", "Complaints")}
    <main id="main-content" class="container stack-lg">
      ${breadcrumbs([{ label: "Dashboard", to: "S06" }, { label: "Complaints" }])}
      <div class="page-header">
        <h1 class="page-title">Complaints</h1>
        <button type="button" class="btn btn-primary" onclick="go('S10')">Submit a Complaint</button>
      </div>
      ${state.complaints.length === 0 ? `<div class="card" style="text-align:center"><p>No complaints yet.</p></div>` : `
        <div class="stack-sm">
          ${state.complaints.map(c => `
            <div class="card card-compact clickable-card page-header" onclick="state.selectedComplaintId='${c.id}';go('S11')">
              <div><h2 style="font-size:20px;color:var(--navy)">${esc(c.title)}</h2><p style="font-size:14px;color:var(--text-sec)">${esc(c.category)} • Submitted ${esc(c.date)}</p></div>
              ${badge(c.status)}
            </div>
          `).join("")}
        </div>
      `}
    </main>
  `;
}

function renderS10() {
  return `
    ${renderNav("tenant", "Complaints")}
    <main id="main-content" class="container stack-md">
      ${breadcrumbs([{ label: "Complaints", to: "S09" }, { label: "Submit a Complaint" }])}
      <h1 class="page-title">Submit a Complaint</h1>
      <form class="card stack-md" style="max-width:680px" onsubmit="submitNewComplaint(event)">
        <div class="field">
          <label class="field-label" for="comp-cat">Category</label>
          <select class="select" id="comp-cat" required>
            <option value="">Select a category</option>
            <option>Plumbing</option>
            <option>Electrical</option>
            <option>Security</option>
            <option>Internet / Utilities</option>
          </select>
        </div>
        <div class="field">
          <label class="field-label" for="comp-desc">Description</label>
          <textarea class="textarea" id="comp-desc" required placeholder="Describe the problem in detail..."></textarea>
        </div>
        <div class="field">
          <span class="field-label">Photo (Optional)</span>
          <label class="upload-zone">
            <strong style="color:var(--primary);font-size:14px">Add a photo</strong>
            <span style="font-size:14px;color:var(--text-sec)">JPG or PNG up to 5 MB</span>
            <input type="file" accept="image/*" style="display:none" onchange="handlePhotoPick(event)" />
            ${state.uploadedPhotoData ? `<img src="${state.uploadedPhotoData}" alt="Uploaded preview" />` : ""}
          </label>
        </div>
        <div class="row-actions">
          <button type="submit" class="btn btn-primary">Submit Complaint</button>
          <button type="button" class="btn btn-secondary" onclick="go('S09')">Cancel</button>
        </div>
      </form>
    </main>
  `;
}

function handlePhotoPick(e) {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => { state.uploadedPhotoData = reader.result; render(); };
  reader.readAsDataURL(file);
}

function submitNewComplaint(e) {
  e.preventDefault();
  const cat = document.getElementById("comp-cat").value;
  const desc = document.getElementById("comp-desc").value.trim();
  if (!cat || !desc) return;
  confirmAction("Submit Complaint?", "Your landlord will be notified immediately.", "Submit Complaint", () => {
    const id = "c" + Date.now();
    state.complaints.unshift({
      id,
      title: desc.length > 42 ? desc.slice(0, 42) + "..." : desc,
      category: cat,
      tenant: state.tenantUser.name,
      room: "Room 1, Gulberg Residency",
      date: new Date().toISOString().slice(0, 10),
      status: "Received",
      description: desc,
      update: "Complaint received and queued for landlord review.",
      isNewUpdate: true,
    });
    state.uploadedPhotoData = null;
    state.selectedComplaintId = id;
    showToast("Complaint submitted!");
    go("S11");
  });
}

function renderS11() {
  const c = state.complaints.find(x => x.id === state.selectedComplaintId) || state.complaints[0];
  const steps = ["Received", "In progress", "Resolved"];
  const idx = steps.indexOf(c.status);
  return `
    ${renderNav("tenant", "Complaints")}
    <main id="main-content" class="container stack-md">
      ${breadcrumbs([{ label: "Complaints", to: "S09" }, { label: "Complaint Status" }])}
      <h1 class="page-title">Complaint Status</h1>
      <div class="card stack-lg">
        <div class="page-header">
          <div><h2 style="font-size:20px;color:var(--navy)">${esc(c.title)}</h2><p style="font-size:14px;color:var(--text-sec)">${esc(c.category)} • Submitted ${esc(c.date)} • ${esc(c.room)}</p></div>
          ${badge(c.status)}
        </div>
        <div class="stack-sm">
          <strong style="font-size:16px;color:var(--navy)">Progress</strong>
          <div class="stepper">${steps.map((s, i) => `<div class="step-pill ${i <= idx ? "active" : ""}">${i + 1}. ${s}</div>`).join("")}</div>
        </div>
        <div class="stack-sm">
          <strong style="font-size:16px;color:var(--navy)">Updates</strong>
          <div class="sub-box page-header">
            <div><strong style="font-size:14px;color:var(--navy)">Landlord update — ${esc(state.landlordUser.name)}</strong><p style="font-size:14px;color:var(--text-sec);margin-top:2px">${esc(c.update)}</p></div>
            ${c.isNewUpdate ? badge("New", "info") : badge("Read", "neutral")}
          </div>
        </div>
        <div><button type="button" class="btn btn-secondary" onclick="go('S09')">Back to Complaints</button></div>
      </div>
    </main>
  `;
}

function renderNotifications(isLandlord) {
  const list = isLandlord ? state.landlordNotifications : state.tenantNotifications;
  return `
    ${renderNav(isLandlord ? "landlord" : "tenant", "Notifications")}
    <main id="main-content" class="container stack-lg">
      ${breadcrumbs([{ label: "Dashboard", to: isLandlord ? "S14" : "S06" }, { label: "Notifications" }])}
      <div class="page-header">
        <h1 class="page-title">Notifications</h1>
        <button type="button" class="btn btn-secondary" onclick="markAllRead(${isLandlord})">Mark All as Read</button>
      </div>
      <div class="stack-sm">
        ${requestSection(isLandlord)}
        ${list.map(n => `<div class="card card-compact page-header"><div><h2 style="font-size:16px;color:var(--navy)">${esc(n.title)}</h2><p style="font-size:14px;color:var(--text-sec)">${esc(n.body)}</p></div>${badge(n.status)}</div>`).join("")}
      </div>
    </main>
  `;
}

function markAllRead(isLandlord) {
  const list = isLandlord ? state.landlordNotifications : state.tenantNotifications;
  list.forEach(n => (n.status = "Read"));
  saveState();
  showToast("All notifications marked as read.");
  render();
}

function renderProfile(isLandlord) {
  const u = isLandlord ? state.landlordUser : state.tenantUser;
  return `
    ${renderNav(isLandlord ? "landlord" : "tenant", "Profile & Settings")}
    <main id="main-content" class="container stack-lg">
      ${breadcrumbs([{ label: "Dashboard", to: isLandlord ? "S14" : "S06" }, { label: "Profile & Settings" }])}
      <div class="page-header">
        <h1 class="page-title">Profile & Settings</h1>
        <button type="button" class="btn btn-primary" onclick="openEditProfile(${isLandlord})">Edit Profile</button>
      </div>
      <div class="card stack-md">
        <div class="row-actions" style="gap:16px">
          <div class="avatar-pill" style="width:56px;height:56px;font-size:20px;background:var(--primary);color:#fff">${esc(u.initials)}</div>
          <div><h2 style="font-size:20px;color:var(--navy)">${esc(u.name)}</h2><div style="margin-top:4px">${badge(isLandlord ? "Landlord" : "Tenant", "info")}</div></div>
        </div>
        <div class="list-row"><span style="color:var(--text-sec)">Name</span><strong>${esc(u.name)}</strong></div>
        <div class="list-row"><span style="color:var(--text-sec)">Email</span><strong>${esc(u.email)}</strong></div>
        <div class="list-row"><span style="color:var(--text-sec)">Phone Number</span><strong>${esc(u.phone)}</strong></div>
      </div>
      <div class="card stack-sm">
        <h3 style="font-size:20px;color:var(--navy)">Security</h3>
        <div class="row-actions">
          <button type="button" class="btn btn-secondary" onclick="go('S05')">Change Password</button>
          <button type="button" class="btn btn-destructive" onclick="confirmLogout()">Log Out</button>
        </div>
      </div>
    </main>
  `;
}

function openSessionExpired() {
  openModal(`
    <h2 style="font-size:20px;color:var(--navy);margin-bottom:8px">Session Expired</h2>
    <p style="font-size:16px;color:var(--text-sec);margin-bottom:24px">Your session has expired. Please log in again.</p>
    <div class="row-actions" style="justify-content:flex-end">
      <button type="button" class="btn btn-primary btn-sm" onclick="closeModal();go('S03')">Log In</button>
    </div>
  `);
}

function openEditProfile(isLandlord) {
  const u = isLandlord ? state.landlordUser : state.tenantUser;
  openModal(`
    <form class="stack-md" onsubmit="saveProfile(event, ${isLandlord})">
      <h2 style="font-size:20px;color:var(--navy)">Edit Profile</h2>
      <div class="field"><label class="field-label">Name</label><input class="input" id="ep-name" value="${esc(u.name)}" required /></div>
      <div class="field"><label class="field-label">Phone Number</label><input class="input" id="ep-phone" value="${esc(u.phone)}" required /></div>
      <div class="row-actions" style="justify-content:flex-end">
        <button type="button" class="btn btn-secondary btn-sm" onclick="closeModal()">Cancel</button>
        <button type="submit" class="btn btn-primary btn-sm">Save Changes</button>
      </div>
    </form>
  `);
}

function saveProfile(e, isLandlord) {
  e.preventDefault();
  const u = isLandlord ? state.landlordUser : state.tenantUser;
  u.name = document.getElementById("ep-name").value.trim();
  u.phone = document.getElementById("ep-phone").value.trim();
  saveState();
  closeModal();
  showToast("Profile updated!");
  render();
}

function renderS14() {
  const q = state.searchDashboard.toLowerCase();
  const deadlines = state.tenants.filter(t => t.status !== "Paid" && (!q || t.name.toLowerCase().includes(q) || t.room.toLowerCase().includes(q)));
  const comps = state.complaints.filter(c => !q || c.title.toLowerCase().includes(q) || c.tenant.toLowerCase().includes(q));
  return `
    ${renderNav("landlord", "Dashboard")}
    <main id="main-content" class="container stack-md">
      ${breadcrumbs([{ label: "Dashboard" }])}
      <div class="page-header">
        <div><h1 class="page-title">Dashboard</h1><p class="page-subtitle">Welcome, ${esc(state.landlordUser.name)} — ${state.properties.length} active properties</p></div>
        <div class="row-actions">
          <button type="button" class="btn btn-secondary btn-sm" onclick="go('S17')">Add Property</button>
          <button type="button" class="btn btn-secondary btn-sm" onclick="go('S20')">Add Tenant</button>
          <button type="button" class="btn btn-primary btn-sm" onclick="go('S22')">Record Rent Payment</button>
        </div>
      </div>
      ${requestSection(true)}
      <input class="search-bar" placeholder="Search properties, rooms, tenants, rent records" value="${esc(state.searchDashboard)}" oninput="state.searchDashboard=this.value;render()" />
      <div class="grid-3">
        <div class="card card-compact"><div style="font-size:14px;color:var(--text-sec)">Rent Collected</div><div style="font-size:26px;font-weight:700;color:var(--success);margin:6px 0">Rs. 485,000</div></div>
        <div class="card card-compact"><div style="font-size:14px;color:var(--text-sec)">Pending Payments</div><div style="font-size:26px;font-weight:700;color:var(--warn);margin:6px 0">Rs. 70,000</div></div>
        <div class="card card-compact"><div style="font-size:14px;color:var(--text-sec)">Overdue Payments</div><div style="font-size:26px;font-weight:700;color:var(--error);margin:6px 0">Rs. 35,000</div></div>
      </div>
      <div class="grid-2">
        <div class="card card-compact clickable-card" onclick="go('S21')">
          <h2 style="font-size:20px;color:var(--navy);margin-bottom:8px">Upcoming Rent Deadlines</h2>
          ${deadlines.map(t => `<div class="list-row"><div><strong>${esc(t.name)} — ${esc(t.room)}</strong><div style="font-size:14px;color:var(--text-sec)">${esc(t.rent)} • Due ${esc(t.dueDate)}</div></div>${badge(t.status)}</div>`).join("")}
        </div>
        <div class="card card-compact clickable-card" onclick="go('S23')">
          <h2 style="font-size:20px;color:var(--navy);margin-bottom:8px">Recent Complaints</h2>
          ${comps.map(c => `<div class="list-row"><div><strong>${esc(c.title)}</strong><div style="font-size:14px;color:var(--text-sec)">${esc(c.room)} • ${esc(c.tenant)}</div></div>${badge(c.status)}</div>`).join("")}
        </div>
      </div>
    </main>
  `;
}

function renderS15() {
  const q = state.searchProperties.toLowerCase();
  const list = state.properties.filter(p => !q || p.name.toLowerCase().includes(q) || p.address.toLowerCase().includes(q));
  return `
    ${renderNav("landlord", "Properties & Rooms")}
    <main id="main-content" class="container stack-md">
      ${breadcrumbs([{ label: "Dashboard", to: "S14" }, { label: "Properties & Rooms" }])}
      <div class="page-header"><h1 class="page-title">Properties & Rooms</h1><button type="button" class="btn btn-primary" onclick="go('S17')">Add Property</button></div>
      <input class="search-bar" placeholder="Search properties by name or area" value="${esc(state.searchProperties)}" oninput="state.searchProperties=this.value;render()" />
      <div class="stack-sm">
        ${list.map(p => `
          <div class="card card-compact clickable-card page-header" onclick="state.selectedPropertyId='${p.id}';go('S16')">
            <div class="row-actions" style="gap:18px">
              <img class="prop-thumb" src="${p.image}" alt="${esc(p.name)}" />
              <div><h2 style="font-size:20px;color:var(--navy)">${esc(p.name)}</h2><p style="font-size:14px;color:var(--text-sec)">${esc(p.address)} • ${p.totalRooms} Rooms (${p.occupied} Occupied)</p></div>
            </div>
            ${badge(p.status)}
          </div>
        `).join("")}
      </div>
    </main>
  `;
}

function renderS16() {
  const p = state.properties.find(x => x.id === state.selectedPropertyId) || state.properties[0];
  return `
    ${renderNav("landlord", "Properties & Rooms")}
    <main id="main-content" class="container stack-md">
      ${breadcrumbs([{ label: "Properties", to: "S15" }, { label: p.name }])}
      <div class="page-header">
        <h1 class="page-title">Property Details</h1>
        <div class="row-actions">
          <button type="button" class="btn btn-secondary" onclick="go('S17')">Edit Property</button>
          <button type="button" class="btn btn-destructive" onclick="removePropertyWithUndo('${p.id}')">Remove Property</button>
        </div>
      </div>
      <div class="card card-compact row-actions" style="gap:20px">
        <img class="prop-hero-thumb" src="${p.image}" alt="${esc(p.name)}" />
        <div><h2 style="font-size:20px;color:var(--navy)">${esc(p.name)}</h2><p style="font-size:16px;color:var(--text-sec)">${esc(p.address)}</p><p style="font-size:14px;font-weight:600;color:var(--primary);margin-top:4px">Total Rooms: ${p.totalRooms} • Occupied: ${p.occupied}</p></div>
      </div>
      <div class="card stack-sm">
        <div class="page-header"><h3 style="font-size:20px;color:var(--navy)">Rooms</h3><button type="button" class="btn btn-primary btn-sm" onclick="go('S20')">Assign Tenant</button></div>
        ${p.rooms.map(r => `<div class="list-row"><div><strong>${esc(r.name)}</strong><div style="font-size:14px;color:var(--text-sec)">${esc(r.tenant)}</div></div>${badge(r.status)}</div>`).join("")}
      </div>
    </main>
  `;
}

function removePropertyWithUndo(id) {
  const removed = state.properties.find(x => x.id === id);
  if (!removed) return;
  if (window.sharedRentMate && sharedListings.some(p => p.id === id)) {
    confirmAction("Remove Property?", removed.name, "Remove", async () => {
      try { await api("remove",{id}); await refreshRequests(); go("S15"); showToast("Property removed."); }
      catch (error) { showToast(error.message); }
    }, true);
    return;
  }
  confirmAction("Remove Property?", `Are you sure you want to remove "${removed.name}"?`, "Remove", () => {
    state.properties = state.properties.filter(x => x.id !== id);
    saveState();
    go("S15");
    showToast(`Removed "${removed.name}".`, () => {
      state.properties.unshift(removed);
      saveState();
      render();
    });
  }, true);
}

function renderS17() {
  return `
    ${renderNav("landlord", "Properties & Rooms")}
    <main id="main-content" class="container stack-md">
      ${breadcrumbs([{ label: "Properties", to: "S15" }, { label: "Add Property" }])}
      <h1 class="page-title">Add Property</h1>
      <form class="card stack-md" style="max-width:640px" onsubmit="saveProperty(event)">
        <div class="field"><label class="field-label" for="np-name">Property Name</label><input class="input" id="np-name" required placeholder="e.g. Bahria Heights" /></div>
        <div class="field"><label class="field-label" for="np-addr">Address</label><input class="input" id="np-addr" required placeholder="Street, Block, City" /></div>
        <div class="field"><label class="field-label" for="np-type">Property Type</label><input class="input" id="np-type" required value="Apartment Building" /></div>
        <div class="field"><label class="field-label" for="np-rooms">Number of Rooms</label><input class="input" id="np-rooms" type="number" min="1" max="1000" required value="6" /></div>
        <div class="row-actions"><button type="submit" class="btn btn-primary">Save Property</button><button type="button" class="btn btn-secondary" onclick="go('S15')">Cancel</button></div>
      </form>
    </main>
  `;
}

async function saveProperty(e) {
  e.preventDefault();
  const value = id => document.getElementById(id).value.trim();
  const count = Number(value("np-rooms"));
  if (!account || account.role !== "Landlord" || !["np-name","np-addr","np-type"].every(id => value(id)) || !Number.isSafeInteger(count) || count < 1 || count > 1000) {
    showToast("Enter a property name, address, type and 1–1000 rooms."); return;
  }
  const property = {
    id: "p" + Array.from(crypto.getRandomValues(new Uint8Array(16)), byte => byte.toString(16).padStart(2,"0")).join(""),
    name: document.getElementById("np-name").value.trim(),
    address: document.getElementById("np-addr").value.trim(),
    type: document.getElementById("np-type").value.trim(),
    totalRooms: Number(document.getElementById("np-rooms").value),
    occupied: 0,
    status: "Active",
    image: "prop-1.webp",
    rooms: Array.from({length: count}, (_, i) => ({ name: "Room " + (i + 1), tenant: "Available for rent", status: "Vacant" })),
  };
  if (e.currentTarget.dataset.busy) return;
  const form = e.currentTarget;
  form.dataset.busy = "1";
  if (window.sharedRentMate) {
    try {
      await api("publish",{name:property.name,address:property.address,type:property.type,totalRooms:count});
      await refreshRequests(); go("S15"); showToast("Property published.");
    } catch (error) { showToast(error.message); }
    finally { delete form.dataset.busy; }
    return;
  }
  try {
    localStorage.setItem(STORAGE_KEY + ":" + account.email, JSON.stringify({...state, properties: [property, ...state.properties]}));
  } catch {
    delete form.dataset.busy;
    showToast("Could not publish the property. Check browser storage and try again."); return;
  }
  state.properties.unshift(property);
  showToast("Property saved!");
  go("S15");
}

function renderS18() {
  const q = state.searchTenants.toLowerCase();
  const list = state.tenants.filter(t => (state.tenantFilter === "All" || t.status === state.tenantFilter) && (!q || t.name.toLowerCase().includes(q) || t.room.toLowerCase().includes(q)));
  return `
    ${renderNav("landlord", "Tenants")}
    <main id="main-content" class="container stack-md">
      ${breadcrumbs([{ label: "Dashboard", to: "S14" }, { label: "Tenants" }])}
      <div class="page-header"><h1 class="page-title">Tenants</h1><button type="button" class="btn btn-primary" onclick="go('S20')">Add Tenant</button></div>
      <input class="search-bar" placeholder="Search tenants by name or room" value="${esc(state.searchTenants)}" oninput="state.searchTenants=this.value;render()" />
      <div class="row-actions">${["All", "Paid", "Pending", "Overdue"].map(f => `<button type="button" class="btn btn-sm ${state.tenantFilter === f ? "btn-soft" : "btn-secondary"}" onclick="state.tenantFilter='${f}';render()">${f}</button>`).join("")}</div>
      <div class="stack-sm">
        ${list.map(t => `<div class="card card-compact clickable-card page-header" onclick="state.selectedTenantId='${t.id}';go('S19')"><div><h2 style="font-size:18px;color:var(--navy)">${esc(t.name)} — ${esc(t.room)}</h2><p style="font-size:14px;color:var(--text-sec)">${esc(t.property)} • ${esc(t.rent)}/mo</p></div>${badge(t.status)}</div>`).join("")}
      </div>
    </main>
  `;
}

function renderS19() {
  const t = state.tenants.find(x => x.id === state.selectedTenantId) || state.tenants[0];
  return `
    ${renderNav("landlord", "Tenants")}
    <main id="main-content" class="container stack-md">
      ${breadcrumbs([{ label: "Tenants", to: "S18" }, { label: t.name }])}
      <div class="page-header">
        <h1 class="page-title">Tenant Details</h1>
        <div class="row-actions">
          <button type="button" class="btn btn-secondary" onclick="go('S20')">Edit Tenant</button>
          <button type="button" class="btn btn-destructive" onclick="removeTenantWithUndo('${t.id}')">Remove Tenant</button>
        </div>
      </div>
      <div class="card card-compact page-header">
        <div><h2 style="font-size:20px;color:var(--navy)">${esc(t.name)}</h2><p style="font-size:16px;color:var(--text-sec)">${esc(t.room)}, ${esc(t.property)} • ${esc(t.phone)}</p></div>
        <button type="button" class="btn btn-primary" onclick="go('S22')">Record Rent Payment</button>
      </div>
      <div class="grid-3">
        <div class="card card-compact"><div style="font-size:14px;color:var(--text-sec)">Amount</div><div style="font-size:20px;font-weight:700;color:var(--navy);margin-top:4px">${esc(t.rent)}</div></div>
        <div class="card card-compact"><div style="font-size:14px;color:var(--text-sec)">Due Date</div><div style="font-size:20px;font-weight:700;color:var(--navy);margin-top:4px">${esc(t.dueDate)}</div></div>
        <div class="card card-compact"><div style="font-size:14px;color:var(--text-sec)">Status</div><div style="margin-top:6px">${badge(t.status)}</div></div>
      </div>
    </main>
  `;
}

function removeTenantWithUndo(id) {
  const removed = state.tenants.find(x => x.id === id);
  if (!removed) return;
  confirmAction("Remove Tenant?", `Remove ${removed.name} from ${removed.room}?`, "Remove Tenant", () => {
    state.tenants = state.tenants.filter(x => x.id !== id);
    saveState();
    go("S18");
    showToast(`Removed ${removed.name}.`, () => {
      state.tenants.unshift(removed);
      saveState();
      render();
    });
  }, true);
}

function renderS20() {
  return `
    ${renderNav("landlord", "Tenants")}
    <main id="main-content" class="container stack-md">
      ${breadcrumbs([{ label: "Tenants", to: "S18" }, { label: "Add Tenant" }])}
      <h1 class="page-title">Add Tenant</h1>
      <form class="card stack-md" style="max-width:640px" onsubmit="saveTenant(event)">
        <div class="field"><label class="field-label" for="nt-name">Full Name</label><input class="input" id="nt-name" required placeholder="e.g. Ali Hassan" /></div>
        <div class="field"><label class="field-label" for="nt-phone">Phone Number</label><input class="input" id="nt-phone" required placeholder="+92 3XX XXXXXXX" /></div>
        <div class="field"><label class="field-label" for="nt-prop">Property</label><input class="input" id="nt-prop" required value="Gulberg Residency" /></div>
        <div class="field"><label class="field-label" for="nt-room">Room</label><input class="input" id="nt-room" required value="Room 2" /></div>
        <div class="field"><label class="field-label" for="nt-rent">Monthly Rent</label><input class="input" id="nt-rent" required value="Rs. 32,000" /></div>
        <div class="field"><label class="field-label" for="nt-date">Move-in Date</label><input class="input" id="nt-date" type="date" required value="2026-12-01" /></div>
        <div class="row-actions"><button type="submit" class="btn btn-primary">Save Tenant</button><button type="button" class="btn btn-secondary" onclick="go('S18')">Cancel</button></div>
      </form>
    </main>
  `;
}

function saveTenant(e) {
  e.preventDefault();
  state.tenants.unshift({
    id: "t" + Date.now(),
    name: document.getElementById("nt-name").value.trim(),
    phone: document.getElementById("nt-phone").value.trim(),
    property: document.getElementById("nt-prop").value.trim(),
    room: document.getElementById("nt-room").value.trim(),
    rent: document.getElementById("nt-rent").value.trim(),
    dueDate: "1 Jan 2027",
    status: "Pending",
  });
  saveState();
  showToast("Tenant added!");
  go("S18");
}

function renderS21() {
  const list = state.tenants.filter(t => state.landlordPaymentFilter === "All" || t.status === state.landlordPaymentFilter);
  return `
    ${renderNav("landlord", "Rent & Payments")}
    <main id="main-content" class="container stack-md">
      ${breadcrumbs([{ label: "Dashboard", to: "S14" }, { label: "Rent & Payments" }])}
      <div class="page-header"><h1 class="page-title">Rent & Payments</h1><button type="button" class="btn btn-primary" onclick="go('S22')">Record Rent Payment</button></div>
      <div class="row-actions">${["All", "Paid", "Pending", "Overdue"].map(f => `<button type="button" class="btn btn-sm ${state.landlordPaymentFilter === f ? "btn-soft" : "btn-secondary"}" onclick="state.landlordPaymentFilter='${f}';render()">${f}</button>`).join("")}</div>
      <div class="card">
        ${list.map(t => `<div class="list-row"><div><strong>${esc(t.name)} — ${esc(t.room)}</strong><div style="font-size:14px;color:var(--text-sec)">${esc(t.rent)} • Due ${esc(t.dueDate)}</div></div>${badge(t.status)}</div>`).join("")}
      </div>
    </main>
  `;
}

function renderS22() {
  return `
    ${renderNav("landlord", "Rent & Payments")}
    <main id="main-content" class="container stack-md">
      ${breadcrumbs([{ label: "Rent & Payments", to: "S21" }, { label: "Record Payment" }])}
      <h1 class="page-title">Record Payment</h1>
      <form class="card stack-md" style="max-width:640px" onsubmit="savePayment(event)">
        <div class="field"><label class="field-label" for="rp-tenant">Tenant</label><select class="select" id="rp-tenant">${state.tenants.map(t => `<option value="${t.id}">${esc(t.name)} — ${esc(t.room)}</option>`).join("")}</select></div>
        <div class="field"><label class="field-label" for="rp-amt">Amount (Rs.)</label><input class="input" id="rp-amt" required value="35,000" /></div>
        <div class="field"><label class="field-label" for="rp-date">Payment Date</label><input class="input" id="rp-date" type="date" required value="2026-12-01" /></div>
        <div class="field"><span class="field-label">Method</span><div class="row-actions">${["Cash", "Bank", "Other"].map(m => `<button type="button" class="btn btn-sm ${state.paymentMethod === m ? "btn-soft" : "btn-secondary"}" onclick="state.paymentMethod='${m}';render()">${m}</button>`).join("")}</div></div>
        <div class="row-actions"><button type="submit" class="btn btn-primary">Save Payment</button><button type="button" class="btn btn-secondary" onclick="go('S21')">Cancel</button></div>
      </form>
    </main>
  `;
}

function savePayment(e) {
  e.preventDefault();
  const id = document.getElementById("rp-tenant").value;
  confirmAction("Confirm Rent Payment", "Mark this tenant's rent as Paid?", "Save Payment", () => {
    const t = state.tenants.find(x => x.id === id);
    if (t) t.status = "Paid";
    saveState();
    showToast("Payment recorded!");
    go("S21");
  });
}

function renderS23() {
  const sel = state.complaints.find(c => c.id === state.selectedComplaintId) || state.complaints[0];
  return `
    ${renderNav("landlord", "Complaints")}
    <main id="main-content" class="container stack-md">
      ${breadcrumbs([{ label: "Dashboard", to: "S14" }, { label: "Complaints" }])}
      <h1 class="page-title">Complaints</h1>
      <div class="grid-2">
        <div class="stack-sm">
          ${state.complaints.map(c => `<div class="card card-compact clickable-card page-header ${sel.id === c.id ? "selected" : ""}" onclick="state.selectedComplaintId='${c.id}';state.complaintStatusDraft='${c.status}';render()"><div><h2 style="font-size:16px;color:var(--navy)">${esc(c.title)}</h2><p style="font-size:14px;color:var(--text-sec)">${esc(c.tenant)} • ${esc(c.room)}</p></div>${badge(c.status)}</div>`).join("")}
        </div>
        <form class="card stack-md" onsubmit="saveComplaintUpdate(event)">
          <div><h2 style="font-size:20px;color:var(--navy)">Update Status — ${esc(sel.title)}</h2><p style="font-size:14px;color:var(--text-sec);margin-top:4px">${esc(sel.description)}</p></div>
          <div class="row-actions">${["Received", "In progress", "Resolved"].map(st => `<button type="button" class="btn btn-sm ${state.complaintStatusDraft === st ? "btn-soft" : "btn-secondary"}" onclick="state.complaintStatusDraft='${st}';render()">${st}</button>`).join("")}</div>
          <div class="field"><label class="field-label" for="lc-reply">Reply to Tenant</label><textarea class="textarea" id="lc-reply">${esc(sel.update)}</textarea></div>
          <div><button type="submit" class="btn btn-primary">Save Update</button></div>
        </form>
      </div>
    </main>
  `;
}

function saveComplaintUpdate(e) {
  e.preventDefault();
  const sel = state.complaints.find(c => c.id === state.selectedComplaintId) || state.complaints[0];
  sel.status = state.complaintStatusDraft;
  sel.update = document.getElementById("lc-reply").value.trim();
  saveState();
  showToast("Complaint status updated!");
  render();
}

function renderErrorPage() {
  return `
    ${renderNav("public")}
    <main id="main-content" class="container">
      <div class="card" style="max-width:520px;margin:40px auto;text-align:center">
        <h1 style="font-size:28px;color:var(--navy)">Unable to reach server</h1>
        <p style="margin:10px 0 24px;color:var(--text-sec)">Something went wrong while loading this page. Please try again.</p>
        <div class="row-actions" style="justify-content:center">
          <button type="button" class="btn btn-primary" onclick="simulateError=false;render()">Try again</button>
          <button type="button" class="btn btn-secondary" onclick="go('S01')">Go to Home</button>
        </div>
      </div>
    </main>
  `;
}

function render() {
  const screenNumber = Number(state.screen.slice(1));
  if (screenNumber >= 6) {
    const requiredRole = screenNumber < 14 ? "Tenant" : "Landlord";
    if (!account) state.screen = requiredRole === "Tenant" ? "S03" : "S04";
    else if (account.role !== requiredRole) state.screen = account.role === "Tenant" ? "S06" : "S14";
  }
  renderOfflineBanner();
  if (simulateError) {
    document.getElementById("app").innerHTML = `<div class="page-shell">${renderErrorPage()}</div>`;
    return;
  }
  const routes = {
    S01: renderS01,
    S02: () => renderAuth("S02"),
    S03: () => renderAuth("S03"),
    S04: () => renderAuth("S04"),
    S05: () => renderAuth("S05"),
    S06: renderS06,
    S07: renderS07,
    S08: renderS08,
    S09: renderS09,
    S10: renderS10,
    S11: renderS11,
    S12: () => renderNotifications(false),
    S13: () => renderProfile(false),
    S14: renderS14,
    S15: renderS15,
    S16: renderS16,
    S17: renderS17,
    S18: renderS18,
    S19: renderS19,
    S20: renderS20,
    S21: renderS21,
    S22: renderS22,
    S23: renderS23,
    S24: () => renderNotifications(true),
    S25: () => renderProfile(true),
  };
  document.getElementById("app").innerHTML = `<div class="page-shell">${(routes[state.screen] || renderS01)()}</div>`;
}

render();
