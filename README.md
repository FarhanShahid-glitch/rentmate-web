# RentMate

## Shared tenant and landlord accounts

Run `python server.py` (Python 3.9+) and open http://127.0.0.1:8080. For trusted Wi-Fi testing set RENTMATE_HOST to 0.0.0.0 before starting and use the host computer’s LAN address on each device. Use HTTPS and persistent SQLite storage when hosting online. The database is created on first run.

| Role | Demo email | Password |
| --- | --- | --- |
| Landlord | demo.landlord@rentmate.pk | RentMate2026 |
| Tenant | demo.tenant@rentmate.pk | RentMate2026 |

Other users must sign up. Landlords add a property from their dashboard. Tenants open its details under Available Rooms Near You, add an optional message and request a viewing. The owner can accept with an optional time or meeting message. Either participant can cancel a pending or accepted viewing. Tenants see the accepted property, address and confirmation on their dashboard and Notifications page. Acceptance confirms a viewing appointment request, not a rental agreement.

## Static demonstration

Opening index.html directly or hosting it on GitHub Pages uses browser storage. Use two tabs in the same browser profile and origin to try both roles. Accounts and listings in this mode are separate from the shared server. Register on the shared server when switching modes. Browser-only listings are not automatically transferred.
