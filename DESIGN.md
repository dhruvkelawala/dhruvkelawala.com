---
name: dhruvkelawala.com
description: A career rendered as its own release notes — the changelog is the résumé
colors:
  ink: "#101214"
  paper: "#e6e8e7"
  mist: "#c3c9c6"
  dim: "#9aa3a0"
  faint: "#878f8b"
  hairline: "#2a2f33"
  signal-amber: "#e8a33d"
  diff-added: "#7ee2a8"
  diff-removed: "#ff9d9d"
typography:
  display:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(44px, 6vw, 76px)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "26px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Spectral, Georgia, serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.7
  thesis:
    fontFamily: "Spectral, Georgia, serif"
    fontSize: "19px"
    fontWeight: 500
    lineHeight: 1.6
  label:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.9
    fontFeature: "tnum"
rounded:
  none: "0px"
spacing:
  release-block: "28px 0"
  rail-gap: "28px"
  container-gutter: "24px"
components:
  link:
    textColor: "{colors.paper}"
    padding: "0"
  link-hover:
    textColor: "{colors.signal-amber}"
  diff-line-added:
    textColor: "{colors.diff-added}"
  diff-line-removed:
    textColor: "{colors.diff-removed}"
---

# Design System: dhruvkelawala.com

## Overview

**Creative North Star: "The Release Notes"**

The site is a career rendered as its own version history. Every visual decision
serves the conceit that a working engineer's record is a changelog: version
numbers, dated releases, and diff lines carry the evidence; prose explains it.
The interface recedes; the artifact leads.

Two textures do all the work: serif prose (the human explaining the work) and
monospace data (the machine's record of it). Archivo display type names things
once, big, and then gets out of the way. There is no imagery, no canvas, no
ornament — density of verifiable fact is the decoration.

Confirmed anti-reference: the dark portfolio default of 3D hero, cards, glow,
custom cursor, and scroll-reveal opacity gates. All absent by decision.

**Key Characteristics:**
- Flat ink ground; hairline rules are the only depth
- One signal color (amber), spent only on meaning
- Serif prose at reading measure; mono for anything the machine would say
- One authored motion: diffs applying themselves
- Updates are data edits — one release entry in `src/content/site.ts`

## Colors

An ink ground with one amber signal and two semantic diff colors; everything
else is a gray ramp for text hierarchy.

### Primary
- **Signal Amber** (#e8a33d): version numbers, the shell prompt `$`, the one
  emphasized phrase in the thesis, focus rings, selection background, the
  caret. Never a fill, never a border, never body text.

### Secondary
- **Diff Added** (#7ee2a8): only inside `+` diff lines.
- **Diff Removed** (#ff9d9d): only inside `−` diff lines.

### Neutral
- **Ink** (#101214): the page ground; also selection text color.
- **Paper** (#e6e8e7): headings, link text, bold prose emphasis.
- **Mist** (#c3c9c6): body prose, secondary UI text.
- **Dim** (#9aa3a0): metadata, dates, rail text.
- **Faint** (#878f8b): the footer line only.
- **Hairline** (#2a2f33): 1px rules between releases and sections; link
  underlines at rest.

### Named Rules
**The Signal Budget Rule.** Amber appears only where it marks meaning: a
version, a prompt, an emphasis, a focus, a selection. If amber decorates, it
was spent wrong.

**The Evidence Rule.** Diff green and red exist only inside diff lines. They
encode `+`/`−` semantics; they are never status colors, chart colors, or
accents.

## Typography

**Display Font:** Archivo (system-ui fallback)
**Body Font:** Spectral (Georgia fallback)
**Label/Mono Font:** JetBrains Mono (monospace fallback)

**Character:** Documents and data. Spectral reads as the human voice explaining
the work; JetBrains Mono is reserved for anything the machine would emit —
versions, dates, diffs, emails, metadata — always with tabular numerals.
Archivo speaks only to name things: one masthead, release titles.

### Hierarchy
- **Display** (700, clamp(44px, 6vw, 76px), line 1): the masthead name, once
  per page.
- **Headline** (600, 26px, line 1.2): release titles.
- **Body** (400, 17px, line 1.7): release prose, measure capped at 66ch.
- **Thesis** (500, 19px, line 1.6): the single masthead thesis line, ≤46ch.
- **Label** (400, 13px, line 1.9): mono data — versions, diffs, links rows;
  rail runs at 12.5px/2.

### Named Rules
**The Measure Rule.** Serif prose wraps at 65–75ch (66ch observed). Mono data
may run shorter; nothing runs longer.

**The Mono-Is-Evidence Rule.** JetBrains Mono is used only for text a machine
would produce: versions, dates, diffs, addresses, prompts. Prose is never
mono; data is never serif.

## Layout

One container (max-width 1060px, 24px gutters). Desktop (≥1024px): a 260px
sticky monospace rail (name, contact, links, current version) beside a
single main column. Below that: the rail un-sticks and stacks above the main
column as a header block. Spacing rhythm is release-block based: 28px
vertical padding per release, hairline rules between; sections separate by
64px, not by boxes.

## Elevation & Depth

No shadows exist anywhere in the system. Depth is conveyed by hairline rules
(1px #2a2f33) and the text-color ramp alone. The scrollbar, selection, caret,
and focus ring are themed from the palette (amber on ink) — the browser
surfaces carry the design.

### Named Rules
**The Flat Ink Rule.** Surfaces are flat ink. Never introduce shadow, glow, or
glass; hierarchy comes from rules, spacing, and the gray ramp.

## Shapes

Everything is rectangular; corner radius is 0 across the system. The only
strokes are 1px hairlines and link underlines (offset 2–3px, decoration color
hairline, amber on hover).

## Components

### Links (the only interactive primitive)
- **Shape:** inline text, underline offset 2–3px, decoration #2a2f33 at rest
- **Default:** text Paper (rail/contact links) or inherit (prose links),
  never amber at rest
- **Hover / Focus:** text and decoration shift to Signal Amber
  (transition-colors ~150ms); focus-visible adds a 2px amber outline at 3px
  offset

### Release Entry (signature)
A dated block: version + date (mono, amber version / dim date), Archivo title,
serif prose at 66ch, a diff block, then an optional mono "on github:" link
row. Anchored by version id (`#v2.2.0`) for deep links; 28px block padding,
hairline top rule.

### Diff Block (signature)
Monospace 13px/1.9, tabular numerals, `+`/`−` prefixed lines in Diff Added /
Diff Removed. One authored animation: when the block enters the viewport its
lines apply themselves once (translateY 8px + fade, 450ms,
cubic-bezier(0.16, 1, 0.3, 1), 90ms stagger); fully disabled under
`prefers-reduced-motion`. Lines are visible by default — the animation is a
bonus pass, never a gate.

### Rail
Sticky (desktop) monospace column at 12.5px/2, tabular numerals: identity,
location, email, links, `current: v2.2.0` (anchors to the newest release).

## Do's and Don'ts

### Do:
- **Do** add new work as a release entry in `src/content/site.ts` — version,
  date, title, one prose paragraph, 2–3 diff lines, links. Nothing else
  changes.
- **Do** keep every claim verifiable: a link, or a number from the audited
  source (`../career-ops/PROJECTS.md`).
- **Do** theme browser surfaces (selection, caret, scrollbar, focus) from the
  palette when introducing any new element.
- **Do** run `npm run detect` (impeccable, 0 findings at 1280×800 and
  390×844) before shipping; it is wired into `npm run build`.

### Don't:
- **Don't** add imagery, canvas, 3D, custom cursors, or hide the native
  cursor; these are the explicitly rejected previous world.
- **Don't** animate anything beyond the diff-apply moment; hover transitions
  are color-only.
- **Don't** use amber as fill, gradient, or body text — see the Signal Budget.
- **Don't** use em-dashes in rendered copy; middots and en-dashes are the
  system's separators.
- **Don't** link private repositories; closed-source public products link the
  deployed product only (product truth from PRODUCT.md).
