# Gentry Industries Terms Site

Static React + Vite website for Gentry Industries LLC website service terms and privacy policy. This site is intended to be used as the Terms of Service URL for Stripe Checkout or Stripe Payment Links.

## Pages

- `/` - Website Terms
- `/privacy` - Privacy Policy

## Run Locally

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Netlify Deploy Settings

- Build command: `npm run build`
- Publish directory: `dist`

The `public/_redirects` file routes direct visits such as `/privacy` back to the React app for static hosting.
