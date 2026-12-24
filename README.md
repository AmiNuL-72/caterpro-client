# CaterPro client

Next.js storefront and role dashboards for event catering in Bangladesh. Browse menus, filter packages, track events, manage a business and review payments.

Local URL [CaterPro](http://localhost:3000). [Live CaterPro website](https://caterpro-client-teal.vercel.app) · [Server repository](https://github.com/AmiNuL-72/caterpro-server)

Use Node 24. Run `npm ci` then `npm run dev` with the Express API running. Production uses `npm run build` followed by `npm start`. Set API_URL to the Express origin without a trailing slash before building on a Next.js host. The default is http://127.0.0.1:4000. The /api rewrite keeps sessions on the site domain.

Packages include Next.js, React, Tailwind CSS, DaisyUI, Motion, React Hot Toast, Lucide React and Fontsource. Photos in public are from Unsplash. Each filename contains the original images.unsplash.com photo ID.

Contact and partner forms go to the admin inbox. Footer links share the public site. Newsletter is a UI preview.

Customers can save a package from its details page, revisit Dashboard → Wishlist and download the fixed-price PDF from an approved booking. Managers can open Dashboard → Calendar and choose a date to see scheduled events.
