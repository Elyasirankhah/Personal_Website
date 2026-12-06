# Design direction

## Brief

A personal site for Elyas Irankhah, Ph.D., AI Research Scientist & Full-Stack AI Developer, Postdoctoral Associate at Yale School of Medicine. The audience is hiring managers, research directors and engineering leads. They must learn who he is, what he does and where the work and résumé are within the first viewport, without learning a new interface.

## What was wrong with the previous version

- A slogan was the largest element on the page; the name was secondary.
- The portrait sat in its own column with nothing tying it to the rest of the composition.
- Large empty areas had no compositional job.
- Nothing on the page was specific to this person; the same layout would fit any researcher.

## Three directions considered

### A. Computational Atelier

A dark, quiet studio. The page is organised like a drawing sheet: a strict grid, hairline rules, small technical captions. One procedurally generated sculpture is the signature object; the portrait is presented next to it as a captioned plate, so the person and the work share one composition.

- Originality: high. The sculpture is unique to this site and generated from code.
- Industry credibility: high. Dark, precise, engineering-led presentation reads as a technology studio rather than a lab page.
- Recruiter usability: high. Name, role, affiliation, work and résumé sit in the first viewport; the artwork never carries information.
- Mobile: good, with the artwork cropped into a band and rendered as a static SVG.
- Accessibility: good on a dark ground if contrast tokens are enforced.
- Maintainability: one WebGL module, one geometry module shared with the SVG fallback.

### B. Digital Monograph

A light, book-like editorial system: large serif display type, footnotes, marginalia, technical illustrations inline with text.

- Strong for long case studies and publications.
- Weaker first impression for an engineering audience; it leans academic, which is the identity the brief is moving away from.
- Rejected as the primary direction. Its reading typography (measure, footnote-style captions, figure numbering inside case studies) is adopted for long-form pages.

### C. Interactive Research Studio

A spatial, modular interface: panels that open in place, a navigable 3D space, project "rooms".

- Highly expressive, but it asks the visitor to learn navigation, risks resembling a dashboard and is expensive on mobile.
- Rejected. The one idea retained is that the signature artwork responds to the pointer.

## Decision

**Computational Atelier**, with the reading typography of the Monograph applied to case studies and the publication index. This is not an average of the three: the identity, palette, homepage and navigation are entirely A; B contributes only long-form text rules inside A's grid.

## The signature: a digital string model

Nineteenth-century mathematicians built ruled surfaces from thread stretched between two brass rails. Every point of such a surface lies on a straight line, yet the surface is curved. The site's signature is a generative version of that object:

- Two closed rails, one circular and one with a gentle three-fold modulation.
- Two families of straight threads joining them with opposite twist, which produces the crossing lattice of a doubly ruled surface.
- The twist, tilt and pointer response are computed on the GPU, so the surface slowly changes between a hyperboloid and a near-cone.
- On entry, the threads are drawn from one rail to the other, as if the model is being strung.

It refers to geometry, construction and precision, without the usual AI imagery (brains, particle clouds, connected dots). It is captioned as a generative study, never as a research result.

The same generator, with parameters derived from each project's slug, produces a small plate for each project. That keeps the system consistent until real figures replace them.

## Portrait

The existing photograph is used in natural colour and presented as Plate I beside the sculpture, not over it, with a caption line. The same image element morphs between the homepage and the Experience page through a view transition, so it stays the same object as the visitor moves through the site.

## Principles

1. The name is the first heading. No slogan.
2. Every element has a job: information, navigation, or the one signature object.
3. Motion explains structure: entrance order follows reading order; shared elements morph between pages; the navigation marker travels to the active section.
4. No scroll hijacking, no loading screens, no custom cursor, no autoplaying media.
5. The artwork is optional: the page is complete without JavaScript, WebGL or motion.
