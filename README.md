# Capable — reusable SaaS website template

A standalone React + Vite recreation of [the Capable reference](https://capable.framer.website/), including its landing page, waitlist, and privacy page. The layout uses the reference's artwork, local fonts, phone mockups, purple accent, dotted backgrounds, and scrolling testimonials.

## Run

Use Node.js 22.12+ and npm.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

The production output is `dist/`. No Framer runtime or account is required.

## Reuse for another website

1. Duplicate this repository and change the package name.
2. Edit `src/content.js`: brand, logo, navigation, headlines, benefits, statistics, pricing, testimonials, store URLs, and waitlist settings. The `artwork` object maps the phone screens and illustrations.
3. Edit the variables at the top of `src/styles.css` for colors, typography, radii, container width, and section spacing. The purple embedded inside supplied SVG/PNG artwork must be changed in those assets or replaced separately.
4. Replace images in `public/assets/`, then update their filenames in the content configuration. Logo artwork and product screenshots contain the original brand; changing `site.name` alone does not rebrand these images.
5. Edit `src/reference-copy.js` for FAQs and privacy text. Update the title, description, theme color, and favicon in `index.html`.
6. Update the footer attribution/social destinations in the `Footer` component in `src/App.jsx`. Remove or reorder sections in the main `App` composition as needed.

The reference's statistics, customer logos, claims, testimonials, pricing, and policy are **demo content, not independently verified business information**. Replace them with approved content for each new site. The Figma note is preserved from the reference; this repository does not include a Figma file. App-store and social links are the reference's generic destinations, not live listings for a real Capable product.

## Pages and interactions

- `/`: all landing-page sections, fixed responsive navigation, logo/review marquees, pricing switch, multi-open FAQ, and store links.
- `/waitlist`: validated email field, optional submission integration, countdown, and local video with a play overlay and native controls.
- `/privacy-policy`: reference policy text, intended to be replaced for the actual operator.
- Keyboard focus, skip link, labelled controls, and reduced-motion preferences are supported.

### Waitlist integration

Copy `.env.example` to `.env.local` and set `VITE_WAITLIST_ENDPOINT` to your endpoint. It receives `POST` JSON with `{ "email": "name@example.com" }`. It must accept requests from your site's origin and return a 2xx response only when a signup is saved. Add validation, rate limiting, and persistence on your server. The endpoint URL is public client configuration; never place credentials in a `VITE_` variable.

With no endpoint configured, the form explicitly says the preview is not accepting signups. It does not transmit or save email addresses and does not show a false success message. Get Started buttons lead to the waitlist with plan/billing query parameters; this template has no payment checkout or SaaS backend.

Set `site.launchDate` to an ISO date with timezone to activate the countdown. It displays zero when no launch date is configured. The video is a local copy of the reference's sample video; its original poster depicts a different person, as on the reference.

### Pricing

Monthly and annual prices are the source of truth in `site.pricing`. The reference shows $10/month and $99/year but labels the saving as 20%. This implementation preserves those prices and computes the mathematically correct 17.5% saving. The free plan excludes messaging and content sharing, shown crossed out to match the reference.

## Deployment

Deploy `dist/` to a static host. A Vercel rewrite file and Netlify-compatible `public/_redirects` are included so the two secondary routes survive refreshes. For another host, route `/waitlist` and `/privacy-policy` to `index.html`.

For subdirectory hosting, build with `BASE_PATH=/your-path/ npm run build`, and configure the host's route fallback under that path. GitHub Pages requires an appropriate fallback for the secondary routes; no Pages deployment is enabled by this repository.

## Verification

Start the dev server and run:

```sh
CHROME_PATH=/path/to/chrome npm run verify
```

You can instead set `TEST_URL` to a running production preview URL. The browser suite checks horizontal overflow, image loading, section anchors, pricing, all FAQ answers, keyboard behavior, mobile navigation, secondary routes, preview signup feedback, video playback, and browser errors. It generates screenshots and machine-readable results in the ignored `verification/` artifacts. See `verification/REPORT.md` for the delivered verification scope.

## Reference assets and deliberate differences

The reference was inspected on 26 November 2026. `public/assets/manifest.json` records the originally downloaded image/font URLs. The additional `waitlist-poster.png` and `waitlist-demo.mp4` come from the reference waitlist page. `ASSETS.md` records their source URLs.

This repository does not grant new rights to third-party artwork, fonts, footage, or the original template. Confirm your existing license covers the assets you choose to reuse; replace them for client branding where appropriate.

The replica is implemented with maintainable components, rather than Framer's generated markup. Decorative arrow glyphs and Framer's floating promotional badges are omitted. The pricing saving is corrected, and unconfigured signup handling is explicit. Layouts and interactions were visually reviewed, but this is not a claim of pixel identity at every viewport or animation frame.
