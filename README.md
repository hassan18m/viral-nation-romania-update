# Viral Nation Romania (Angular)

Landing-page Angular application with SSR support (Angular 21).

## Run locally

1. Install dependencies:
   `npm install`
2. Start dev server:
   `npm start`
3. Open:
   `http://localhost:4200`

## Build

- Browser + server build: `npm run build`
- Run SSR server from build output: `npm run serve:ssr:app`

## Project structure

- `src/app/app.ts` and `src/app/app.html`: main landing page container
- `src/app/components/cursor/`: optional custom cursor behavior
- `src/app/components/hero-background/`: Three.js hero canvas background
- `src/app/data/content.ts`: central typed content source for page sections
- `src/app/app.config*.ts`, `app.routes*.ts`, `main*.ts`, `server.ts`: Angular app + SSR wiring

## Cleanup notes (first pass)

- Content model was consolidated and strongly typed in `src/app/data/content.ts`.
- Contact section anchor was normalized to `#contact` so CTAs and nav links target the form section.
- Footer links/social/expertise are now data-driven from the same content source.
- Unused legacy script `src/fetch-contact.js` was removed.
- SSR setup was kept as-is (standard Angular scaffold) for safe deployment compatibility.