# Marketing Site

Static marketing website for the techno-economic screening platform.
Vite + React + TypeScript + Tailwind CSS v4 + lucide-react.

## Local development

```bash
npm install
npm run dev        # http://localhost:5173 (localhost only)
```

Keep the default localhost bind; do not run the dev or preview server with `--host`.

## Build

```bash
npm run build      # type-checks (tsc -b) then builds to dist/
npm run preview    # serves dist/ on localhost for a final check
npm run lint       # ESLint
npm run typecheck  # TypeScript only
```

`vite.config.ts` reads `VITE_BASE` for the public base path (defaults to `/`).
For a GitHub Pages project site, build with e.g. `VITE_BASE=/repo-name/ npm run build`.

## Configuration

Edit **`src/config/site.ts`** — all placeholders live there:

| Constant | Purpose |
|---|---|
| `PLATFORM_NAME` | Product name (used in the page title and footer copyright) |
| `BRAND_LOGO` | Logo placeholder text in navbar/footer |
| `APP_URL` | Deployed application URL (replace the placeholder) |
| `SIGN_IN_URL` | Sign-in URL (defaults to `APP_URL`) |
| `IS_APP_LIVE` | `false`: "Launch App" / "Sign In" open the early access modal. `true`: they link to the URLs above |
| `CONTACT_EMAIL` | Footer contact email |
| `FORMSPREE_FORM_ID` | Formspree form ID. Empty = forms show the confirmation state without sending anything |

Theme colors and fonts are defined in `src/index.css` under `@theme`.

## Deployment

`.github/workflows/deploy.yml` builds and publishes `dist/` to GitHub Pages on every push to `main`.
It sets `VITE_BASE` to `/<repo-name>/` (or `/` for a `*.github.io` repository).
Enable Pages in the repository settings with **Source: GitHub Actions**.

## Structure

```
src/
  config/site.ts        central config / placeholders
  hooks/useLeadForm.ts  shared form state, validation, Formspree submit
  components/           Navbar, Hero, Problem, Solution, Workflow, Features,
                        About, ContactCTA, Footer, AccessModal, LeadForm, ...
```
