# National Technology (Frontend)



Website for **National Technology**, a surveying company in Sohag, Egypt that supplies surveying instruments, provides calibration and maintenance services, and rents equipment.

Live site: https://national-technology.net

## Features
- Product catalog with images and details
- Equipment rentals, maintenance and calibration records
- Articles and a contact form
- Admin dashboard at `/admin` to manage content without touching code
- Arabic (RTL), responsive, mobile-friendly
- SEO: meta tags, JSON-LD, sitemap, robots.txt

## Tech stack
React, Vite, Tailwind CSS, React Router

## Getting started
```bash
npm install
npm run dev
```

Create a `.env` file in the project root:
```
VITE_API_URL=http://127.0.0.1:8000/api
```

For production builds, set the real API URL in `.env.production`:
```
VITE_API_URL=https://national-technology.net/api
```

## Build
```bash
npm run build
```
The output is generated in the `dist/` folder.

## Related repository
Backend (Laravel API): https://github.com/mahaelsayed2026-ship-it/national-technology-api