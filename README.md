# Rudra Vision Export

Seven-page marketing site built from the Figma section "Create this" (file: RVE work).
React 19, React Router 7, Vite 8 and CSS Modules.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production files in dist/
npm run preview  # serve the production build
```

## Structure

```
src/
  assets/icons, assets/images   Artwork exported from Figma
  components/ui                 Buttons, badges, headings, section wrapper, toast
  components/layout             Header, footer, newsletter form, scroll handling
  components/shared             Page hero and call-to-action used by several pages
  pages/<Page>                  One folder per route, with its own styles
  pages/Home/sections           Landing page sections, in page order
  data                          All page content: edit text, products and markets here
  services                      Enquiry and newsletter submission
  hooks                         Page title, "coming soon" actions
  styles                        Design tokens (colours, type, spacing) and base styles
```

`@/` is an alias for `src/`.

## Deploy

Every push to `main` builds the site and publishes it to GitHub Pages
(`.github/workflows/deploy.yml`). In the repository settings, Pages must have
"GitHub Actions" selected as its source.

## Before going live

- `src/data/company.js`: real contact details, social links, download files, legal pages.
  Items without an `href` show a "will be available soon" message.
- `src/data/home.js`: testimonials for Yuki S. and Priya N., and article links.
- `.env` (copy `.env.example`): endpoints for the enquiry form and newsletter.
- Hosting must send unknown paths to `index.html`, because routes are handled in the browser.
