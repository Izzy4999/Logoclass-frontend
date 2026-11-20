---
version: 1
slug: "src"
primary_target: "src"
related_targets: []
---

## Scope
Whole LogosClass web app (Operate mode): app shell, auth screens, role dashboards, list and form pages. First build: tokens, shell, login, admin dashboard, one list page.

## Audience and job
All roles equally (admin/bursar, teacher, student, parent, super-admin). Budget Android phones on slow data, shared school computers and projectors, modern laptops. User wants it premium, elegant, easy to understand, with smooth motion; not corporate/cold, not childish, not dense, not flashy/heavy.

## Direction contract
THESIS: The finish of an engraved school certificate applied to a working app. Refuses the grey-SaaS sidebar + KPI row + blue accent default.
OWN-WORLD: Deep ink-teal shell (#0F2A3D, #16405A) drawn with faint guilloché linework (CSS repeating-radial-gradient, low contrast, shell only, never behind data); cool porcelain ground (#F3F5F8, not cream) with white panels that carry real depth (hairline ring + soft long shadow); one-device-pixel hairlines; serif display (Literata) for titles and headline figures; a non-overused workhorse sans for body (not Instrument Sans/Inter); foil gold (#B8955A) reserved for the seal and the active-nav hairline; status green #1F8A70, red #C2413B.
STORY: Each role lands, sees today's state in one glance, and acts. Verified things look verified.
FIRST VIEWPORT: Ink sidebar grouped (Overview / Academics / Teaching / School office) with counts; ink header band with date + term, serif greeting, ⌘K search, primary action; KPI panels overlap the band's lower edge by ~50px; below, two wide panels (results, payments) with tabular figures.
FORM: Certificate security print, candidate 3 of 7 on the premium re-roll list. seed:2035170cd608d46d
Signature move: the embossed foil seal for approved / verified / paid / published states (pending = dashed empty ring). Raises: state by shape+weight not hue alone; 1px hairlines, three ink values; generous space, only the active item in full colour; dialogs and ⌘K lift while the page dims; flat unmodulated chart colours.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Constraints
Dashboard/analytics numbers from src/lib/analyticsData.ts are placeholder: show labelled empty states or real API data, never as fact. Login's "10K+ students / 500+ schools / 99.9% uptime" are unevidenced: remove. Keep the LogosClass name and logo mark. Respect reduced motion; WCAG AA; nothing heavy for metered data.

## Reference
Chosen decision sketch (critique reference): .impeccable/mocks/decision/assigned-r2.html
