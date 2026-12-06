# Rezwanul Haque · Portfolio frontend

Next.js and TypeScript portfolio with a Three.js hero, project case studies, an admin dashboard, and an inbox-backed SMTP contact form.

## Start the existing Express API

Use your `Portfolio-Backend-main(1).zip` project or its existing Git checkout. Run it on port 5000 with your current PostgreSQL database and backend environment. The backend's environment schema requires Cloudinary credentials at startup, and the editor uses Cloudinary to upload cover images. The backend's JWT-protected project delete endpoint is already present. The frontend uses it without a database migration.

If you already have a database and an admin account, keep the existing setup. For a fresh database, deploy the backend's Prisma migrations and provision your admin account. The uploaded backend's seed also inserts starter profile and project content. Seed only an empty development database, review the sample data in Admin, and use your own profile and projects before publishing.

## Start the frontend

Use Node.js 20.9 or newer. In the extracted frontend folder in PowerShell:

```powershell
npm ci
if (-not (Test-Path .env.local)) { Copy-Item .env.example .env.local }
npm run dev
```

- Portfolio: http://localhost:3000
- Admin sign-in: http://localhost:3000/admin/login
- Backend health: http://localhost:5000/api/health

Set `PORTFOLIO_API_URL` in the frontend's `.env.local` or hosting environment. Use the deployed backend's HTTPS URL ending in `/api` in production. Restart Next.js after changing the environment. Without an API URL, the public page displays local example projects for design preview. Once the API is configured, the public page and case study routes use the backend's published projects.

## Manage projects

Sign in with your existing backend admin account. Open **Admin → Projects → Add project**. The editor supports drafts, publish status, order, cover image, technology tags, case study text, challenges, future plans, and demo/repository links. The first paragraph of the case study becomes the engineering decision excerpt. To delete a project, open its edit page, expand **Delete project**, check the confirmation box, and submit. For a reversible change, clear **Publish on portfolio**.

## Configure contact email

The template already contains your Gmail address and SMTP settings. In your Google account, enable 2-Step Verification and create an App Password at <https://myaccount.google.com/apppasswords>. Paste the App Password into `SMTP_PASSWORD` in the frontend's `.env.local`, then restart Next.js. Keep this file private. If you already have a `.env.local`, add the SMTP values to that file and retain your existing API URL.

The form accepts valid visitor addresses from any email provider. Your authenticated Gmail account is the sender and recipient. The visitor's address is the reply destination. The submitted subject appears in the notification and at the top of the saved Admin Inbox message.

The form saves submissions to your Express backend first and sends the notification through Nodemailer. If SMTP is unconfigured or unavailable, accepted messages remain in the Admin Inbox. For deployment, configure the same variables on the frontend host and use a Node.js runtime with outbound SMTP access.

## Build

```bash
npm run build
npm start
```

This project requires a Next.js server for admin, contact, and dynamic case studies.
