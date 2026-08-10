# Hernandez Hauling — Railway Ready

This package is prepared for Railway deployment.

## What is already configured
- Node/Express app
- `npm start`
- Railway Railpack builder
- `/health` healthcheck
- Railway config in `railway.toml`
- Uses Railway's injected `PORT`
- Uses `RAILWAY_VOLUME_MOUNT_PATH` automatically when a Volume is attached
- Persistent quote data + customer uploads are stored on that volume
- Admin dashboard remains at `/admin`

## Deploy on Railway

1. Put the contents of this folder into a GitHub repository.
2. In Railway choose **New Project → Deploy from GitHub Repo**.
3. Select the repository.
4. In the service **Variables**, add:
   `ADMIN_PASSWORD` = a strong private password.
5. Create/attach a **Volume** to this same service.
6. Mount the volume at:
   `/data`
   Railway will expose that path as `RAILWAY_VOLUME_MOUNT_PATH`, and this app will use it automatically.
7. In **Networking**, click **Generate Domain**.
8. Visit the generated domain.
9. Visit `/admin` and log in with the password you set.

## Business details
Phone: 484-533-4477
Email: kevinhernandezhauling@gmail.com

## Important production note
This version is suitable for an initial live launch, but for long-term growth I would eventually move:
- leads/appointments -> PostgreSQL or Supabase
- photos -> cloud object storage
- admin auth -> a proper authentication provider

That will make scaling, backups, permissions and multi-device use much stronger.
