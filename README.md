# Hernandez Hauling — Complete Website V2

This build includes the real uploaded green Chevy truck photo and a working local backend.

## Run it
1. Install Node.js 18+.
2. In this folder run: `npm install`
3. Set a secure admin password:
   - macOS/Linux: `export ADMIN_PASSWORD="your-secure-password"`
   - Windows PowerShell: `$env:ADMIN_PASSWORD="your-secure-password"`
4. Run: `npm start`
5. Open `http://localhost:3000`
6. Admin dashboard: `http://localhost:3000/admin`

## Included now
- Layered Arizona/Phoenix Valley visual design
- Smooth section reveal transitions
- Real uploaded green Chevy truck photo
- Quote and appointment request form
- Multi-photo customer uploads
- Lead storage
- Admin dashboard
- Lead statuses
- Quote amount field
- Admin notes
- Correct phone: 484-533-4477
- Correct email: kevinhernandezhauling@gmail.com

## Expansion-ready
The project is structured so production integrations can be added for:
- PostgreSQL/Supabase database
- cloud photo storage
- email notifications
- SMS notifications
- Stripe invoices/deposits
- Google reviews
- Instagram/Facebook/TikTok links
- editable services/service areas
- before/after gallery
- analytics
- CRM integrations

## Before public launch
This package runs a real local backend, but production hosting still needs persistent database/storage and HTTPS. Do not launch with the default admin password. Uploaded photos are stored locally in `/uploads`; move them to secure cloud storage for production.
