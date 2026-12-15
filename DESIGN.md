---
name: "dhruvkelawala.com"
description: "A playable pixel garden and a plain reading view for Dhruv Kelawala’s engineering work."
colors:
  ink: "#0b3031"
  leaf: "#cbef73"
  ink-hover: "#215951"
  sky: "#87d6f6"
  title-ink: "#0c3835"
  title-edge: "#fff6ca"
  ground-shadow: "#254f32"
  water: "#69eef7"
  birds: "#327481"
  soil: "#734331"
  soil-light: "#b2663d"
  soil-mid: "#854731"
  soil-dark: "#543a33"
  diff-removed: "#982a25"
  diff-added: "#08603b"
  verdict: "#125833"
  selection: "#f8d370"
  earth: "#0c3334"
  paper: "#fff9e8"
  secondary: "#c8ddd0"
  line: "#396061"
  scrollbar: "#5b907d"
  backdrop: "rgb(7 34 38 / 55%)"
  close-hover: "#f1e6c8"
  sheet-note: "#3e5550"
  sheet-line: "#cad2b4"
  diff-paper: "#f1eedb"
  plain-earth: "#fffcf3"
  plain-paper: "#103634"
  plain-leaf: "#18654d"
  plain-line: "#ccd9cb"
  plain-secondary: "#294840"
typography:
  display:
    fontFamily: "Jersey 10, sans-serif"
    fontSize: "min(14.6vw, 22svh, 15rem)"
    fontWeight: 400
    lineHeight: 0.91
    letterSpacing: "-.012em"
  headline:
    fontFamily: "Jersey 10, sans-serif"
    fontSize: "clamp(3rem, 6vw, 5rem)"
    fontWeight: 400
    lineHeight: 0.9
  sheet-heading:
    fontFamily: "Jersey 10, sans-serif"
    fontSize: "clamp(2rem, 6vw, 3rem)"
    fontWeight: 400
    lineHeight: 0.9
  thesis:
    fontFamily: "Figtree Variable, sans-serif"
    fontSize: "clamp(1.125rem, min(2vw, 3.2svh), 1.875rem)"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "-.024em"
  brand:
    fontFamily: "Figtree Variable, sans-serif"
    fontSize: "clamp(1.125rem, 1.65vw, 1.5rem)"
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: "-.035em"
  contact:
    fontFamily: "Figtree Variable, sans-serif"
    fontSize: "clamp(1.125rem, 3vw, 2rem)"
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: "-.025em"
  lead:
    fontFamily: "Figtree Variable, sans-serif"
    fontSize: "clamp(1.125rem, 1.8vw, 1.375rem)"
    fontWeight: 500
    lineHeight: 1.45
  title:
    fontFamily: "Figtree Variable, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 750
    lineHeight: 1.5
    letterSpacing: "-.025em"
  project:
    fontFamily: "Figtree Variable, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 500
    lineHeight: 1.55
  sheet:
    fontFamily: "Figtree Variable, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 500
    lineHeight: 1.5
  action:
    fontFamily: "Figtree Variable, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 750
    lineHeight: 1.5
  body:
    fontFamily: "Figtree Variable, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.5
  button:
    fontFamily: "Figtree Variable, sans-serif"
    fontSize: "1rem"
    fontWeight: 750
    lineHeight: 1.5
  work-link:
    fontFamily: "Figtree Variable, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 750
    lineHeight: 1.5
  label:
    fontFamily: "Figtree Variable, sans-serif"
    fontSize: ".9375rem"
    fontWeight: 700
    lineHeight: 1.5
  note:
    fontFamily: "Figtree Variable, sans-serif"
    fontSize: ".9375rem"
    fontWeight: 500
    lineHeight: 1.5
  code:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: ".875rem"
    fontWeight: 400
    lineHeight: 1.65
  plain-display:
    fontFamily: "Figtree Variable, sans-serif"
    fontSize: "clamp(3rem, 7vw, 5rem)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-.04em"
  plain-headline:
    fontFamily: "Figtree Variable, sans-serif"
    fontSize: "clamp(2rem, 3vw, 2.5rem)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-.04em"
  plain-lead:
    fontFamily: "Spectral, serif"
    fontSize: "1.375rem"
    fontWeight: 400
    lineHeight: 1.5
  plain-title:
    fontFamily: "Figtree Variable, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 750
    lineHeight: 1.5
    letterSpacing: "-.025em"
  plain-project:
    fontFamily: "Figtree Variable, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.55
rounded:
  inset: "8px"
  control: "10px"
  dialog: "16px"
  sprite-shadow: "50%"
spacing:
  gutter: "clamp(20px, 5vw, 96px)"
  small-gutter: "13px"
  project-gap: "24px"
  plain-project-gap: "16px"
  section-padding: "clamp(52px, 8vw, 108px) 0"
  sheet-padding: "clamp(19px, 4vw, 30px)"
  action-gap: "20px"
components:
  view-switch:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0 16px"
  view-switch-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  work-link:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.work-link}"
    rounded: "{rounded.control}"
    padding: "0 22px"
  work-link-hover:
    backgroundColor: "{colors.leaf}"
  log-trigger:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "0 16px"
  log-trigger-hover:
    textColor: "{colors.leaf}"
  hint:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.inset}"
    padding: "6px 14px"
    typography: "{typography.button}"
  dialog:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.dialog}"
    typography: "{typography.sheet}"
    width: "min(calc(100% - 28px), 480px)"
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.control}"
    typography: "{typography.action}"
    padding: "0 18px"
  button-primary-hover:
    backgroundColor: "{colors.ink-hover}"
  button-secondary:
    textColor: "{colors.ink}"
    typography: "{typography.action}"
    padding: "0"
  diff:
    backgroundColor: "{colors.diff-paper}"
    typography: "{typography.code}"
    rounded: "{rounded.inset}"
    padding: "14px"
  diff-removed:
    textColor: "{colors.diff-removed}"
  diff-added:
    textColor: "{colors.diff-added}"
  trial-select:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.inset}"
    padding: "9px"
    typography: "{typography.body}"
    width: "100%"
  work-nav:
    backgroundColor: "{colors.earth}"
    textColor: "{colors.paper}"
  project-link:
    textColor: "{colors.leaf}"
    typography: "{typography.title}"
  plain-project-link:
    textColor: "{colors.plain-leaf}"
    typography: "{typography.plain-title}"
---

# Design System: dhruvkelawala.com

## Overview

**Creative North Star: "The London Allotment"**

Apple trees frame a London skyline. A gardener in a straw hat waters the grass. Each weed has its own face and a mistake to explain. Pulling one opens a playable story or a small code review. A planted rule leaves flowers in the meadow and keeps that weed from returning.

Keep the scenery rich and the reading surfaces quiet. Below the grass, illustrations introduce sections of work on deep green. Plain view brings the same project list and contact details onto ivory paper, with a short serif introduction.

**Key Characteristics:**
- Crisp pixel art with live HTML labels and controls
- Dark green lettering against summer sky or cream paper
- A visible change of plant and a written result for each check
- Ruled project lists with a common reading order across views

## Colors

### Primary

Garden Ink carries text on sky and paper, and fills the log and primary actions. Pine marks a hovered primary action. Young Leaf singles out links, trial results and hover states on Deep Earth. Plain view uses the darker Ivy for the same emphasis on Ivory.

### Secondary

- **Scenery** uses Summer Sky behind the landscape, Fir with a Warm Chalk edge on the title, Distant Teal for birds and bright cyan water drops. Grass Shadow grounds the sprites. Four browns give the scattered soil its highlights and shade.
- **Review** uses Brick for removal and Holly for addition on Parchment. Forest carries the written verdict. Buttercup marks selected text in both views.

**The Signed Diff Rule.** Pair removal and addition colors with visible minus and plus signs. Spell out “Allowed” or “Blocked” for the result.

### Neutral

Cream Paper carries headings on Deep Earth and forms the surface of a dialog. Pale Sage softens project descriptions. Spruce Line separates rows. The dialog pairs Deep Sage notes with Sage Line dividers, a Sand close-button hover and an Evening Shade backdrop. Plain view sets Evergreen headings and Olive Ink descriptions over Ivory with Silver Sage rules.

## Typography

Jersey 10 gives the garden title, section headings and dialog titles their pixel contours. Figtree Variable keeps controls and paragraphs readable at small sizes. JetBrains Mono marks code. Spectral introduces the person in plain view.

- **Display** scales with the sky. The title uses a tight line height (0.91) and switches to viewport width (20vw) in portrait. The supporting line wraps within 28ch there.
- **Headings** step down from section to sheet. In plain view, tightly spaced Figtree (800) takes both page and section headings.
- **Project rows** pair a strong name (750) with a quieter description (500). Plain view reduces both sizes and closes up the gap.
- **Details** use Figtree for notes, labels and counts. The log count uses tabular figures. Code lines wrap anywhere and keep a generous line height (1.65).

**The Live Type Rule.** Keep titles, hints and action labels in HTML so they stay readable when the scene is still.

## Layout

The garden fills at least one small viewport height with a floor of 620px, or 560px on short phones. Match the scenery and the sprite positions to the aspect ratio. Switch from meadow to hill at 7:5 and to the portrait plot at 4:5. The log and settings flank the work link. At 650px and below, tighten the controls and keep the count visible.

The work, contact section and plain introduction share a centered column (1060px maximum). A sticky index underlines the current section. The introduction takes 38%, the gap 7%, and the projects the rest. Both columns scroll together. Each illustration fades out in the last 50px before it reaches the index. At 720px and below the introduction stacks above the list. Section introductions and contact copy have a 45ch measure. The serif introduction has 54ch.

## Elevation & Depth

The moving sky and river trail the foreground as the page scrolls. Flat ovals anchor the sprites to the grass. The garden title has a thin chalk edge. The loose pixels of soil move with the pull. Dialogs sit above a translucent backdrop with a solid ink border. Rows and controls stay flat.

**The Ground Rule.** Keep contact shadows under the sprites. Use color, outlines and spacing to separate controls and text.

## Shapes

Pixel steps define the art. Controls have rounded corners (10px), smaller insets and hints use tighter corners (8px) and dialogs have the widest curve (16px). A pointed tail connects a hint to a plant. Fine horizontal rules (1px) separate projects and log entries.

## Components

### Garden controls

Three plots rotate through nineteen species. The first three open a story set in the meadow. Seven portraits let the visitor switch stories and a check mark shows which rules they have planted. The still scene shows the outcome of each action. Each plot is a square button at least 48px across. Hover or keyboard focus lifts the plant and shows its hint. A single fix leaves a seed until the weed returns. Planting a rule replaces the weed with a bloom. Another species can take that spot while the new flowers stay in the meadow. The log keeps every planted rule available for replay.

Keep movement in discrete steps. Pulling takes 340ms, flowers open in 480ms and new weeds sprout over two seconds. Pause leaves a still scene with a "Next run" button. Reduced motion opens plain view by default and starts an explicitly chosen garden still. Sound starts off.

### Navigation

The outlined view switch reverses to a dark fill on hover. The cream work link turns leaf green. Work links and the return arrow share a sticky row. In project lists, a linked title gets leaf color and a diagonal arrow. Unlinked titles keep the heading color. Hover underlines linked titles.

### Dialog and checks

Use a native dialog with a close button, an inset diff and a short explanation. Use a filled button for “Plant rule” and “Back to garden”. Secondary actions underline on hover. The example selector in the work section sits inside a disclosure and places both outcomes below the field.

### Keyboard focus

Give links and buttons a visible current-color outline (3px with a 4px offset). The example selector uses Young Leaf against Deep Earth. Keep the skip link available before the header.

## Do's and Don'ts

- **Do** keep each plant operable with the keyboard and give it a label that reflects its current state.
- **Do** pair the garden illustration with a static version at each aspect ratio.
- **Do** preserve the same project order and contact links in plain view.
- **Don't** hide the work behind a completed check.
- **Don't** rely on color or motion alone to communicate a result.
- **Don't** carry the scene's shadows into the project list.
