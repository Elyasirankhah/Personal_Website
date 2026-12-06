# Architecture

## Stack, and what was deliberately left out

| Technology | Use |
| --- | --- |
| Astro 7, static output | Pages, layouts, content data, view transitions (`ClientRouter`) |
| TypeScript (strict) | All data and client code |
| Three.js 0.187 | The signature artwork: one `WebGLRenderer`, custom GLSL shaders, `LineSegments` |
| GSAP 3.15 + ScrollTrigger + Flip | Homepage entrance, section reveals, publication filter re-layout |
| Geist / Geist Mono (Fontsource) | Self-hosted variable fonts, OFL licence |
| Tailwind 4 | Preflight reset and occasional utilities only; the visual identity is in `tokens.css` and component CSS |
| Playwright 1.65 | Navigation, overflow, console-error and screenshot tests across seven viewports |

Considered and not installed:

- **React, React Three Fiber, Drei.** The scene is a single mesh family with a custom shader and no scene graph to manage. Vanilla Three.js costs roughly 45KB less than React + R3F and avoids hydration on the most important page.
- **Radix Primitives.** The only overlay is the mobile menu, which uses the native `<dialog>` element: focus containment, `Escape` to close and inert background come from the browser. If later content needs tabs, menus or popovers, Radix should be added at that point.
- **Lenis.** Native scrolling is kept for accessibility and predictable trackpad behaviour.
- **Theatre.js.** The animation is procedural, not keyframed choreography; GSAP covers the entrance timeline.

## Directory layout

```
src/
  art/
    stringModel.ts       Geometry shared by WebGL and SVG: rails, threads, projection
    sculpture.ts         Three.js renderer, shaders, pointer response, lifecycle
  components/
    Header.astro         Wordmark, primary navigation, résumé, mobile menu trigger
    MobileMenu.astro     Native <dialog> navigation
    Footer.astro         Contact block, profiles, colophon
    Sculpture.astro      SVG fallback + canvas host for the artwork
    Plate.astro          Small generative plate for a project
    Portrait.astro       Captioned portrait with shared view-transition name
    ProfileLinks.astro   GitHub, LinkedIn, Scholar, ORCID, email
    VideoFacade.astro    Click-to-load YouTube embed
    Icon.astro           Inline icon set
    PageHead.astro       Shared page title block
  data/
    site.ts              Identity, navigation, profiles
    work.ts              Projects and repositories
    publications.ts      Publication records
    media.ts             Videos
    experience.ts        Appointments, education, recognition
  layouts/Base.astro     Document shell, metadata, structured data, ClientRouter
  scripts/motion.ts      GSAP entrance, reveals, Flip, lifecycle with view transitions
  styles/
    tokens.css           Design tokens
    global.css           Base, grid, typography, components
  pages/
    index.astro          Home
    work/index.astro     Selected work and open source
    work/[slug].astro    Case-study template
    publications.astro   Research index with filters and citation actions
    experience.astro     Appointments, education, recognition
    media.astro          Video gallery
    contact.astro
    resume.astro
    404.astro
tests/site.spec.ts       Playwright suite
```

## Artwork pipeline

1. `stringModel.ts` defines the rails and the thread families as pure functions of `(t, end, params)`.
2. At build time, `Sculpture.astro` calls the same functions to produce an SVG of the resting pose. This is what loads first, what search engines and no-JS visitors see, and what mobile and reduced-motion visitors keep.
3. On desktop with a fine pointer, WebGL support and motion allowed, `sculpture.ts` is imported lazily once the hero is visible and the browser is idle. The GPU evaluates the same functions in the vertex shader from static attributes, so twist and pointer response cost no CPU geometry work.
4. The canvas fades in over the SVG while the threads are strung; the SVG is then hidden.
5. Rendering stops when the hero leaves the viewport or the tab is hidden, and the renderer is disposed before a view-transition swap.
6. Device pixel ratio is capped at 1.75 and the canvas is sized to its container with `ResizeObserver`.

## Content model

Content lives in typed TypeScript modules in `src/data/`. Each record type is an interface with optional fields, so pages render only what exists. Records marked `draft: true` are placeholders that demonstrate the layout; they are rendered with neutral labels and must be replaced with verified information before launch.

No metric, citation count, star count or claim is computed or invented by the site.

## Navigation and transitions

- `ClientRouter` enables view transitions between pages and falls back to normal navigation where unsupported.
- Persistent identity: `transition:name` on the navigation marker, the portrait and project titles.
- Client scripts initialise on `astro:page-load` and clean up on `astro:before-swap`, so GSAP triggers and the WebGL context never leak across pages.

## Deployment

Static output in `dist/`, suitable for GitHub Pages with a custom domain. `site` is set in `astro.config.mjs` when the domain is known.
