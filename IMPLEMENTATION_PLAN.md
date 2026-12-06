# Implementation plan

## Phase 1 — Identity and layout (this phase)

1. Tokens and base styles: colour, type scale, grid, motion, focus.
2. Shell: header with travelling active marker, résumé link on every page, native-dialog mobile menu, footer with contact and colophon.
3. Signature artwork: shared geometry module, build-time SVG, lazy WebGL renderer with custom shaders, pointer response, lifecycle limits.
4. Homepage: identity block, portrait plate, artwork, actions and profiles in the first viewport; selected work showcase; media and publications previews; contact.
5. Templates: Selected Work and open source, case study, publications index with filters, Flip re-layout and citation actions, Experience ledger, Media gallery with click-to-load embeds, Contact, Résumé, 404.
6. Motion: homepage entrance, section reveals, view transitions, reduced-motion handling.
7. Metadata: titles, descriptions, Open Graph, Person structured data, redirects from retired URLs.
8. Verification: Playwright across 1920×1080, 1440×900, 1280×800, 1024×768, 768×1024, 390×844 and 360×800 for navigation, overflow and console errors, plus screenshots reviewed by eye; at least three refinement passes.

## Phase 2 — Content

1. Publications from the CV, with links, venues and BibTeX.
2. Case studies for RAGFlip, ArchEHR-QA, PVminer / TAB-PO, RAG-TRACE, with real figures and verified results.
3. Repositories with verified descriptions.
4. Experience, education, patent and service.
5. Videos once a channel or recordings are available.
6. Résumé PDF (decide whether the public copy includes a phone number).

## Phase 3 — Launch

1. Custom domain, `site` URL, sitemap, social preview image.
2. GitHub Actions deployment to GitHub Pages.
3. Lighthouse and accessibility audit on the deployed build.
4. Optional interactive demonstrations (RAGFlip explorer with precomputed data).
