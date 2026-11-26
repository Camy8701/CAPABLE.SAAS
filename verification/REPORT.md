# Verification report

Reference: https://capable.framer.website/

Date: 26 November 2026

## Scope

Recreated the landing page and linked waitlist/privacy pages as React components. Reference screenshots, rendered text, assets, expanded FAQ answers, pricing states, and video behavior were inspected. Source and local desktop/mobile screenshots were visually reviewed.

## Automated browser checks

The verification script passes on the development server. Layout checks cover viewport widths of 360, 390, 768, 1440, and 1920 pixels. All tested widths have one main heading, no horizontal page overflow, no broken images, and valid landing-page section anchors.

Interaction checks cover monthly/yearly prices, the calculated saving, all seven FAQ answers, multiple expanded answers, keyboard collapse, mobile navigation open/close, anchor selection, Escape handling, waitlist/privacy route loading, unconfigured signup feedback, and local video playback. No browser runtime errors were captured in this suite.

The production build passes. The same browser suite also passes against the built site served by Vite Preview at port 4173, including secondary-page refreshes and local video playback.

## Content and numerical review

The finished page layouts and rendered secondary-page text were read. FAQ answers were captured from the expanded source UI. Monthly and annual premium prices are $10 and $99, respectively. The displayed annual saving is calculated from those two values: 17.5%. The reference's 20% badge is inconsistent with its prices and is not reproduced. The free plan's unavailable features remain crossed out.

Reference claims, names, testimonials, policy text, and product imagery remain demo content; no independent claim of their truth is made. README documents the rebranding and launch steps, the missing Figma source, generic store/social destinations, and third-party asset provenance.

## Limits and intentional differences

- Visual recreation, not a certified pixel-identical Framer export. Animation positions vary over time.
- Decorative arrow glyphs and floating Framer promotion badges are omitted.
- No SaaS backend, checkout, live app listing, or live waitlist service is included.
- The signup preview gives explicit non-submission feedback. A real endpoint must be configured and tested before collecting signups.
- The included privacy text is the reference's demonstration policy, not a verified policy for a new business.
- Native Chromium browser checks do not constitute Safari, Firefox, or physical-device testing.

## Reproduce

Run `npm run dev`, then `CHROME_PATH=/path/to/chrome npm run verify`. For production, run `npm run build` and `npm run preview`, then set `TEST_URL=http://127.0.0.1:4173` when running the verification script. Generated screenshots, rendered text, and machine-readable results are retained locally and ignored by Git.
