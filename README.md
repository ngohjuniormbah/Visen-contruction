# Visen Construction

An animated, responsive Next.js website with a project portfolio, consultations, and a private site management dashboard.

## Local development

Use Node.js 24. Run `npm ci` and `npm run dev`, then visit http://localhost:3000. The default database is `data/visen.sqlite`. Existing local projects and bookings are preserved. Set `VISEN_DATA_DIR` to use another local directory.

## Deploy on Vercel

1. Import the GitHub repository into Vercel. Choose **Next.js**, the repository root, and **Node.js 24.x**.
2. For online bookings, project management, and admin sessions, create a hosted Turso/libSQL database. Add its secure connection URL as `TURSO_DATABASE_URL` and a read/write database token as `TURSO_AUTH_TOKEN` in Vercel's environment settings.
3. Set a strong `VISEN_ADMIN_PASSWORD` for the private dashboard. Use separate databases for Preview and Production when testing with real bookings.
4. Deploy. If you change environment variables, redeploy to apply them. The application creates its tables and seeds the supplied projects on first database access.

Without a hosted database, Vercel serves the public portfolio and offers telephone consultations. Configure the database and admin password to enable the full workflow. Local bookings are private and are not uploaded during deployment. Email and calendar delivery require an external integration.

## Site management

Visit `/admin` directly to manage projects, review enquiries, and confirm bookings. Public routes are `/`, `/about`, `/services`, `/our-projects`, `/gallery`, `/reviews`, `/contact`, and `/contact-book`. Update company details in `lib/company.ts`.

Run `npm run build` for a production build and `npm start` to serve it locally.
