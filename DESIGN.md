---
name: LogosClass
description: School management admin, dressed as an engraved certificate.
colors:
  ink: "hsl(205 61% 15%)"
  ink-2: "hsl(203 61% 22%)"
  ink-foreground: "hsl(206 32% 84%)"
  ink-muted: "hsl(205 24% 64%)"
  foil: "hsl(37 39% 54%)"
  primary: "hsl(203 61% 22%)"
  porcelain: "hsl(216 27% 96%)"
  card: "hsl(0 0% 100%)"
  foreground: "hsl(206 42% 13%)"
  muted: "hsl(210 27% 93%)"
  muted-foreground: "hsl(207 17% 36%)"
  accent: "hsl(210 30% 91%)"
  border: "hsl(210 25% 89%)"
  input: "hsl(210 22% 84%)"
  ring: "hsl(203 61% 32%)"
  success: "hsl(165 63% 33%)"
  warning: "hsl(33 78% 38%)"
  destructive: "hsl(3 53% 50%)"
  paper: "#FFFFFF"
  paper-ink: "#0F2A3D"
  dark-background: "hsl(207 40% 7%)"
  dark-card: "hsl(206 32% 14%)"
  dark-primary: "hsl(205 24% 86%)"
typography:
  display:
    fontFamily: "Literata, Georgia, serif"
    fontSize: "36px"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "Literata, Georgia, serif"
    fontSize: "28px"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  figure:
    fontFamily: "Literata, Georgia, serif"
    fontSize: "40px"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.02em"
    fontFeature: "\"tnum\", \"lnum\""
  title:
    fontFamily: "Literata, Georgia, serif"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: 1.375
  body:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.4
  nav-group:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "11px"
    fontWeight: 600
    letterSpacing: "0.14em"
rounded:
  panel: "14px"
  lg: "10px"
  md: "8px"
  sm: "6px"
  full: "9999px"
spacing:
  panel-x: "24px"
  panel-y: "20px"
  grid-gap: "20px"
  kpi-overlap: "50px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.card}"
    rounded: "{rounded.lg}"
    height: "40px"
    padding: "0 16px"
  button-secondary:
    backgroundColor: "{colors.card}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.lg}"
    height: "40px"
    padding: "0 16px"
  button-on-ink:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.paper-ink}"
    rounded: "{rounded.lg}"
    height: "40px"
    padding: "0 16px"
  button-danger:
    backgroundColor: "{colors.destructive}"
    textColor: "{colors.card}"
    rounded: "{rounded.lg}"
    height: "40px"
  panel:
    backgroundColor: "{colors.card}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.panel}"
  input:
    backgroundColor: "{colors.card}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.lg}"
    padding: "10px 12px"
  badge-neutral:
    backgroundColor: "{colors.muted}"
    textColor: "{colors.muted-foreground}"
    rounded: "{rounded.full}"
    padding: "2px 10px"
  status-seal:
    backgroundColor: "{colors.foil}"
    rounded: "{rounded.full}"
    size: "30px"
---

# Design System: LogosClass

## Overview

**Creative North Star: "The Certificate"**

The app is an engraved document. An ink-teal shell (sidebar, header and the dashboard band) carries a faint guilloché linework, the security print of a certificate; the working area is a cool porcelain ground on which white panels sit with real depth. Display type is the Literata serif, set for titles and headline figures; everything else is Schibsted Grotesk.

Ornament is rationed. There is one: the embossed foil seal, meaning approved, verified, paid or published. Gold appears nowhere else except a 1px hairline on the active nav item. Data stays plain, truthful and legible; nothing decorative sits behind it.

**Key Characteristics:**
- Ink shell in both themes; porcelain/white content in light, deep ink-slate in dark.
- Foil gold is a status meaning, not a colour choice.
- Serif for titles and headline numbers, grotesk for reading and controls.
- Soft long shadows on white panels; one authored motion moment.
- Only real data: an absent figure is a labelled empty state, never a placeholder chart.

## Colors

A cool ink-teal and porcelain palette with one warm metal, used as a seal.

### Primary
- **Certificate Ink** (`ink`, `ink-2`): the shell ground and, as `primary`, the filled button and link colour in light mode.
- **Foil Gold** (`foil`): StatusSeal and the active-nav hairline only. Also tints `::selection` and shell focus rings (`foil/70`).

### Neutral
- **Porcelain** (`porcelain`): page ground. **Card White** (`card`): panels, popovers, inputs.
- **Ink Text** (`foreground`), **Slate Note** (`muted-foreground`): body text and secondary text.
- **Hairline** (`border`), **Field Edge** (`input`): dividers and control strokes.
- **Shell text** (`ink-foreground`, `ink-muted`): text on the ink shell.

### Status
- `success`, `warning`, `destructive`: badges at 10% fill with full-strength text; destructive also fills count pips.

### Named Rules
**The Foil Is a Seal Rule.** Gold marks only a sealed state (StatusSeal) and the active-nav hairline. It is never a button, border, chart or highlight colour.

**The Paper Rule.** White controls on the ink shell use the fixed `paper` / `paper-ink` pair, never `bg-white`, so the dark-mode legacy shim can never remap them to card colour.

**The No Sky Rule.** In dark mode `primary` becomes a low-chroma paper-cool fill (`dark-primary`) with ink text. Never a saturated sky blue.

## Typography

**Display Font:** Literata 500/600 (with Georgia, serif)
**Body Font:** Schibsted Grotesk 400/500/600 (with ui-sans-serif, system-ui)

**Character:** A bookish serif for what a certificate would engrave (titles, names of things, headline figures) against a compact, slightly condensed grotesk for working text.

### Hierarchy
- **Display** (600, 28px to 36px, -0.015em): dashboard greeting on the ink band; 44px on the auth panel.
- **Headline** (600, 28px, -0.015em): page titles (Users, Sign in).
- **Figure** (600, 32px to 40px, -0.02em, tabular + lining numerals): KPI headline numbers via `.figure`.
- **Title** (600, 18px): PanelHeader and EmptyState titles.
- **Body** (400, 15px, 1.5): base text; 14px in tables and descriptions.
- **Label** (500, 13px): KPI labels and notes, form labels. Nav group headings only: 11px, 600, uppercase, 0.14em tracking, `ink-muted`.

### Named Rules
**The Tabular Cells Rule.** `tabular-nums` goes on numeric cells (amounts, dates, counts), never on a whole table: tnum widens punctuation in Schibsted.

## Layout

Fixed ink sidebar (collapsible to an icon rail; a drawer under `lg`) beside a column of header (64px) and `<main>` (padding 16 / 24 / 32px by breakpoint). Panels sit in a 2-up grid at `lg` with 20px gaps; KPIs run 2-up then 4-up with 12 to 16px gaps.

The dashboard band bleeds out of `<main>` with negative margins so it continues the header as one ink sheet; the KPI row then overlaps it by 50px (`-mt-[50px]` against 74px bottom padding).

## Elevation & Depth

Lifted, ambient. White panels carry a hairline ring plus a soft long drop; the lift shadow is reserved for hover on linked panels and for floating layers (palette, modal).

### Shadow Vocabulary
- **Panel** (`--shadow-panel`): every card surface at rest.
- **Lift** (`--shadow-lift`): KPI hover (with -2px rise), command palette, modals.
- **Button** (`--shadow-button`): filled buttons; inset top highlight plus short drop.

### Named Rules
**The Shell-Only Guilloché Rule.** Guilloché lives on the shell (sidebar, header, dashboard band, auth panel), with `background-attachment: fixed` so the pieces read as one engraved sheet. Never behind data, inside panels, or in tables.

## Shapes

Softly rounded: panels 14px (`--radius`), controls 10px, small chips 6 to 8px, badges and seals fully round. Borders are 1px hairlines; the dashed 1.5px ring is a reserved shape meaning "pending" or "empty".

## Components

### Buttons
- **Shape:** 10px radius; heights 32 / 40 / 44px; semibold.
- **Primary:** ink fill, white text, button shadow, `primary/90` on hover.
- **Secondary:** card fill, `input` stroke, `accent` on hover. **Ghost:** muted text, `accent` hover.
- **On ink:** `paper` fill with `paper-ink` text (the one light primary); `ghostOnInk` for secondary actions on the shell.
- **Press:** all buttons scale to 0.97 over 160ms, expo ease-out.

### Cards / Containers
- **Panel:** card white, 14px radius, panel shadow, header padding 20px top / 24px sides, serif title with muted description and optional right-aligned action.
- **KPI Panel:** whole panel is a link; label, serif figure, note. Loading shows a skeleton, error reads "Unavailable" with an explanation.

### Inputs / Fields
- Card fill, `input` stroke, 10px radius, 10px by 12px padding. Hover darkens the stroke; focus sets a `ring` border plus a 2px `ring/25` halo. Error swaps to a destructive stroke.

### Chips (Badges)
- Fully round, 12px semibold, tone at 10% fill. Optional dot: filled = on, hollow = off (state by shape, not hue alone).

### Navigation
- Ink sidebar; items 40px, 14px medium, `ink-foreground`, hover `white/6%`. The active item gets a `white/10%` slab with a 1px foil hairline at its left edge; the slab slides between items (spring). Unread counts are destructive pips, capped.

### Status Seal (signature)
- **Sealed:** embossed foil disc (radial gold gradient, inset highlight) with a check. **Pending:** empty 1.5px dashed ring in `muted-foreground/60`. Always carries an accessible label.

### Empty State
- Reuses the pending mark: a 56px dashed ring holding a thin icon, serif title, one plain sentence saying when data will appear, and an optional action.

### Command Palette
- ⌘K / Ctrl+K. The overlay dims to `ink/45` with a 3px blur; the panel lifts in (14px rise, scale 0.97 to 1, 280ms expo). Under reduced motion it fades only.

## Do's and Don'ts

### Do:
- **Do** use Literata for titles and headline figures, and `.figure` for any big number.
- **Do** use the StatusSeal for sealed states and the dashed ring for pending or empty.
- **Do** use the `paper` colour for light controls on the ink shell.
- **Do** keep motion to the sliding nav marker and the palette lift, on `cubic-bezier(0.16, 1, 0.3, 1)`, and honour `prefers-reduced-motion`.
- **Do** show a labelled empty state when the data source does not exist yet.

### Don't:
- **Don't** use foil gold beyond the seal and active-nav hairline.
- **Don't** put guilloché behind data or inside panels.
- **Don't** apply `tabular-nums` to a whole table.
- **Don't** use a saturated blue accent in dark mode.
- **Don't** invent figures, sample charts or placeholder analytics.
- **Don't** use hard-coded `bg-white` / `slate-*` on new surfaces; use the tokens.
