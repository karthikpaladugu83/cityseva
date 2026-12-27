# CitySeva web preview

This web project is based on skartechrakesh/cityseva main at 0e5ca4de57acaeceee822cf411316d82203322c5. The stray q after AppShell was removed locally. Use Node 24.12 or newer, copy .env.example to .env.local and supply the existing Firebase web settings. Run npm ci, npm run build and npm run preview. The web archive excludes secrets, local settings, dependencies, generated builds and Android projects.

## Integrated components

| Component | Library | Original | Implementation | Changes |
|---|---|---|---|---|
| Blur Fade | 21st.dev / Magic UI | https://21st.dev/@dillionverma/components/blur-fade | src/components/ui/BlurFade.jsx and HomePage.jsx | JSX, Motion for React, once per section, 24px rise, neutral resting position, reduced motion and keyboard fallback |
| Card Hover Effect | Aceternity UI | https://ui.aceternity.com/components/card-hover-effect | Services in src/features/public/HomePage.jsx | React Router links, live category counts, translated labels, shared highlight with keyboard focus, reduced motion, responsive two to six columns |

The connected 21st MCP returned source for Blur Fade and Sora Labs Text Reveal (Mask). The Aceternity registry was installed via shadcn in a separate staging folder to avoid replacing the site styles. Text Generate Effect and Text Reveal were evaluated only. Explicit translated lines work better than splitting Indic characters or words. The intro, navigation, parallax, hero, tracking, statistics, reports and footer use project code. No paid templates, testimonials or invented company sections. The 21st checker advised CSS in place of runtime motion in both component files. Motion is shared between these adaptations, while CSS handles the rest.

## Assets

- [Charminar, Ranjini Hemanth](https://unsplash.com/photos/charminar-in-silhouette-against-the-sky-kxajUExU9-Y) for the homepage and staff login.
- [Hyderabad market, arihant daga](https://unsplash.com/photos/aerial-photography-of-people-and-vehicles-near-mosque-at-daytime-a9KHeyRyFJU) for the process section.
- Both pages identify the free [Unsplash License](https://unsplash.com/license). Local WebP derivatives. These are illustrative city views.
- Garden City is the previously selected CitySeva logo. Manrope Variable via Fontsource, SIL OFL. Georgia uses the system font. See bundled notices.

## Implementation

The design tokens and responsive motion live in src/styles/civic.css. The first-visit overlay can be skipped and respects reduced motion. AppShell shares the sticky header, drawer, language, staff and help controls. Existing mobile tabs remain. src/app/router.jsx lazy-loads non-home routes. src/services/auth.js separates authentication initialization from Firestore loading. Vite splits shared code. Existing Firebase collection paths, queries, roles and hash routes are retained.

## Browser verification

Chrome viewport checks at 320, 390, 768, 1024 and 1440 CSS pixels. Smoke tests covered report category, map, tracking, privacy and authority login at 390 and 1280. Verified session intro dismissal, English, Telugu and Hindi, dark theme, reduced motion, scroll reveals, and reference navigation. No complaint submission or protected staff session. No field performance or complete WCAG conformance assessment.

## Measurements

Mobile Lighthouse 13.9.1 on localhost, simulated throttling. Initial redesign scored 80 performance and 100 accessibility, LCP 3.0 s, CLS 0, TBT 350 ms. After splitting, 76 and 100, LCP 2.1 s, CLS 0, TBT 740 ms. Final run 79 and 100, LCP 2.0 s, CLS 0, TBT 620 ms. Performance remains below 90. INP and sustained frame rate were not measured. These are lab results, not production data. Vite build and TypeScript checkJs on the app entry passed. Oxlint exited successfully with 16 warnings. See the separate lint log.

## Modified files
- DESIGN.md
- MAGIC-UI-LICENSE.md
- MANROPE-LICENSE.txt
- public/charminar-1680.webp
- public/charminar-768.webp
- public/garden.webp
- public/market.webp
- src/components/ui/BlurFade.jsx
- src/services/auth.js
- src/styles/civic.css
- index.html
- package-lock.json
- package.json
- src/app/router.jsx
- src/components/layout/AppShell.jsx
- src/components/layout/Preferences.jsx
- src/components/ui/ProtectedRoute.jsx
- src/components/ui/Recovery.jsx
- src/components/ui/StaffLoginModal.jsx
- src/components/ui/StatsBar.jsx
- src/context/LanguageContext.jsx
- src/features/public/HomePage.jsx
- src/features/public/TrackComplaintPage.jsx
- src/main.jsx
- src/services/alerts.js
- src/services/complaints.js
- src/services/firebase.js
- src/services/media.js
- vite.config.js

## Motion update
Aceternity UI [3D Card Effect](https://ui.aceternity.com/components/3d-card) was installed via shadcn in staging and adapted in src/components/ui/CardContainer.jsx. The service links now use pointer-relative pitch and yaw, layered shadows and raised icons. Touch retains tap feedback. The home page has an explicit replay control, and new routes have a 530 ms entrance. Reduced motion skips these effects. The earlier Lighthouse figures predate this motion update.

## Interactive homepage
CityModel.jsx and engage.css add an illustrative, original SVG neighbourhood. The roads, lights and water markers are shortcuts, not geocoded reports. Start report carries the category and optional address to the citizen form via the existing URL parameters. Statistics filter the latest reports, which now support pagination. The five-step explainer is interactive and does not update any complaint. Browser checks confirmed the water category and address handoff, resolved filter, pagination and walkthrough. Build and JS type checks passed. Lint reported 16 warnings. No new Lighthouse run for this revision.

## Appearance update
src/styles/appearance.ts resolves system preferences and synchronizes manual choices across tabs. src/styles/fields.css sets native control colours, borders, placeholders, focus and autofill. Verified cross-tab and OS switching with unsaved input. Automated contrast checks covered home, wizard, staff sign-in, report, tracking, map, privacy and officer login on desktop and phone in both palettes. Protected pages were not tested.
