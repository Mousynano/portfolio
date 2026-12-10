# Delivered redesign — 10 December 2026

## Experience

- Warm ivory background, ink outlines, lavender/peach/blue accents, self-hosted Inter and Caveat.
- Three original page illustrations for Home, Work, and Resume, plus nine distinct vector concept illustrations.
- Alternating featured stories for Deployee, FACETRO, and ACC.
- Plain-language introductions before technical detail in every case study.
- All nine existing projects retained in both languages; work, education, credentials, and two earlier projects on Resume.
- A single EN/ID switch changes the equivalent route, supports Enter/Space, and saves the language preference when storage is available. Native navigation remains usable if storage is denied.
- Work archive interest filters, visible result count, and a case-study table of contents.
- Keyboard focus styles, semantic headings, alt text, responsive layouts, and reduced-motion handling.
- Current supplied SWE CV installed; the PDF is in English and labeled accordingly.

## Content boundaries

Deployee's documented internal rollout and v2.1.0 snapshot3 qualification candidate are described separately. Managed blue-green and automated LKG are not presented as current qualified features. The latest candidate remains unqualified for production/stable according to the reviewed handoff.

MagangRadar's 21,985 figure is a dataset snapshot. Embedded hardware prices are estimates. ACC is simulation research. DQN and tilapia descriptions retain the contributor's actual scope. No current tilapia publication-stage claim is made without confirmation. Concept illustrations are not screenshots or evidence of experimental measurements or animal trials.

The two earlier projects come from the supplied original CV: the KKN Desa Gandu website and ESP32 environmental monitoring. No current live-service availability is claimed for them.

## Verification

- Content check and production build pass: 9 bilingual case studies, 24 content pages plus root and 404.
- Static audit: 432 internal links and 149 asset references resolve; image alt text, equivalent language destinations, HTML language, and heading/fragment targets checked.
- Browser: EN/ID on homepage and case study, Space-key switching, remembered language on return to root, and the Research project filter verified.
- Responsive QA uses real browser-rendered iframes at 360, 390, 768, 1024, and 1440 px across Home, Work, Resume, Deployee, and ACC in both languages. All 50 combinations pass the horizontal-overflow check. This is layout QA, not physical-device coverage.
- JavaScript-disabled archive and native EN/ID navigation verified in the browser. Denied-storage click handling and root redirect verified against the shipped JavaScript using Node VM. An opaque-origin browser sandbox frame could not be used for that storage test.
- Temporary QA fixtures are excluded from delivery.
- Lighthouse, field Core Web Vitals, screen-reader testing, external-link uptime, and a live Netlify deployment are not claimed as verified.

## Maintenance

The Netlify assets cache was changed from a one-year immutable policy on stable filenames to revalidation, so stylesheet and script replacements can reach returning visitors. The development server accepts the preview host/port flags. No runtime framework or package dependencies were introduced.

The pre-existing `npm run new` scaffold is retained unchanged; use the documented bilingual data/Markdown structure for content updates.

## Revision: illustrated Work and Resume

Added distinct Work and Resume header illustrations and replaced the Home image with a transparent-background version. Website and illustration canvases use exactly `#FAF8F2`. Existing pastel accents remain on the objects and content panels. Project text, navigation, filtering, and the EN/ID switch remain unchanged.

Revision checks: content validation and build pass; 432 internal links and 149 asset references resolve. Home/Work/Resume were rendered in both languages at 360, 390, 768, 1024 and 1440 px (30 combinations): no horizontal overflow, all three page images load, and computed page/image backgrounds match `rgb(250, 248, 242)`. Work locale switching was rechecked.
