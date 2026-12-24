# CaterPro Client

CaterPro helps people in Bangladesh compare catering menus, plan an event and book a caterer at a fixed price per guest. Catering managers handle events, and admins oversee the marketplace.

[Live website](https://caterpro-client-teal.vercel.app) · [Browse packages](https://caterpro-client-teal.vercel.app/packages) · [Server repository](https://github.com/AmiNuL-72/caterpro-server)

## What you can do

| Account | Dashboard | Main tasks |
| --- | --- | --- |
| Customer | `/dashboard/customer` | Save packages, request bookings, track progress, download approved booking PDFs, pay and review |
| Catering Manager | `/dashboard/manager` | Manage menus and packages, accept or reject requests, schedule events and track revenue |
| Admin | `/dashboard/admin` | Manage accounts and categories, moderate bookings, resolve issues and review transactions and inquiries |

New accounts start as customers. Sign in with email and password or Google. Choose **Dashboard** to open the area assigned to your account.

## Try a booking

1. Open **Catering Services** and filter by name, category or price. You can also ask the assistant “Which packages fit 80 guests and a total budget of BDT 40,000?”
2. Select a package, check the menu and enter the event details. The total equals the price per guest multiplied by the guest count.
3. Submit the request. You can cancel while it is pending. Once the manager confirms, open the booking to download the PDF.
4. Follow the event through preparation and service. After completion, pay the full amount through Stripe Checkout. The live demo uses Stripe Sandbox.
5. Return to the booking details to check the payment status and leave a review.

Contact and partner applications go to the admin inbox. The newsletter form saves each email address once. Campaign delivery is outside this app.

## Run locally

Use Node.js 24 and npm. Start the [Express server](https://github.com/AmiNuL-72/caterpro-server#run-locally) first. Then run the following commands from the client repository.

```bash
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The default API target is `http://127.0.0.1:4000`. For local role testing, use the accounts generated in the server's private `.env.demo` file. Use separate browser profiles or sign out before switching accounts.

## Build and deploy

For a deployed backend, set `API_URL` to the Express origin before building. Omit the trailing slash and the `/api` path. Next.js forwards requests from `/api/*` to that server. Set the server's `ORIGIN` to the public client origin.

```bash
npm run build
npm start
```

Keep database credentials, OAuth secrets and payment keys on the server.

## Packages and assets

- Next.js App Router, React and React DOM handle routing and rendering.
- Tailwind CSS, PostCSS and DaisyUI provide styles. Motion and Lucide React supply transitions and icons.
- React Hot Toast displays operation results and booking updates.
- Fontsource provides Inter and Space Grotesk. Photos in `public/` come from Unsplash.
