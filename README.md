# CAMPIXL

A lightweight static personal site, ready to deploy on Vercel. No installation or build command is needed.

## Deploy with Vercel

1. Create a new GitHub repository and upload these files to it.
2. In Vercel, select **Add New → Project**, then import that repository.
3. Leave the framework preset as **Other**. Do not add a build command or output directory.
4. Click **Deploy**.
5. In **Project → Settings → Domains**, add `campixl.com` and `www.campixl.com`.

Vercel will automatically create a preview deployment for every future Git push.

## Files

- `index.html` — page content
- `styles.css` — visual design and responsive layout
- `script.js` — small footer-year helper
- `favicon.svg` — browser-tab icon
- `vercel.json` — Vercel routing and response headers

## Before going live

- Confirm the GitHub profile URL in the links section.
- Add an Open Graph image when you have a final portrait or brand image. Update the `og:image` meta tag in `index.html` with its absolute URL.
