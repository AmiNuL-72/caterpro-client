# CaterPro Client

Frontend for **CaterPro — Catering Service Management Platform**, built with Next.js App Router, Tailwind CSS, DaisyUI, Motion, and Lucide React.

## Links

- **Live Website:** https://caterpro-client-teal.vercel.app
- **Server Repository:** https://github.com/AmiNuL-72/caterpro-server
- **Live API:** https://caterpro-server-chcs.onrender.com/api/packages

## Key Features

- Responsive storefront with hero section, featured packages, 4-step workflow, categories, benefits, dynamic guest reviews, and partner CTA.
- All Catering Packages (`/packages`) with backend search, category/price filters, sorting, and pagination.
- Package Details (`/packages/[id]`) with included menu items, partner business info, live total calculation, wishlist toggle, and booking form.
- Role-based dashboards for **Customer**, **Catering Manager**, and **Admin** with analytics charts, color-coded status/payment badges, booking timelines, PDF downloads, and monthly event calendar.
- Floating **`[Ai]`** CaterPro Assistant chat interface with package recommendation cards.
- Custom 404, Access Denied, loading states, and toast notifications.

## npm Packages Used

- `next` (App Router)
- `react`, `react-dom`
- `tailwindcss`, `@tailwindcss/postcss`, `daisyui`
- `motion`
- `lucide-react`
- `react-hot-toast`
- `@fontsource-variable/inter`, `@fontsource-variable/space-grotesk`

## Local Development

Use **Node.js 24**. Ensure the Express server is running before starting the client.

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

## Production Build

Set `API_URL` to the deployed Express origin (without a trailing slash). The `/api` rewrite keeps sessions on the frontend domain.

```bash
npm run build
npm start
```

## Notes

- Photos in `public/` are sourced from Unsplash.
- Contact and partner forms submit directly to the Admin Inbox.
- Footer newsletter subscription is a UI-only preview.
