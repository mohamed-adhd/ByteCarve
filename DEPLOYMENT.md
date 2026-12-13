# Deploy the ByteCarve website

The marketing site is a Vite app at the repository root. Import this repository into Vercel and leave **Root Directory** set to `./`; Vercel detects Vite from the root `package.json`.

If you need to enter build settings manually, use:

- Build command: `npm run build`
- Output directory: `dist`

Vercel will serve the static product site. ByteCarve itself is an Avalonia desktop application that runs locally and reads local files; it is not a browser app hosted by this deployment.
