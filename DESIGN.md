---
name: Pehchaan
description: A painted truck-art tailboard that letters how many women and how many men are on any list of Pakistani names.
colors:
  marigold: "#ffc23d"
  marigold-deep: "#c98a10"
  rani: "#e0157a"
  rani-soft: "#ff6fae"
  rani-deep: "#8c0a4a"
  teal: "#0e7c74"
  teal-soft: "#4fd1c1"
  teal-deep: "#0b5e58"
  leaf: "#3e9b4f"
  sky: "#57b8e6"
  tray: "#f7d4e0"
  tray-ink: "#5a2342"
  lacquer: "#2a1530"
  lacquer-2: "#3b1f43"
  lacquer-3: "#4c2a55"
  paint: "#fff7ee"
  paint-2: "#fbeef0"
  ink: "#2a1530"
  ink-2: "#5d4561"
typography:
  display:
    fontFamily: "Shrikhand, Hanken Grotesk, serif"
    fontSize: "clamp(42px, 4.7vw, 70px)"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "-0.01em"
  figure:
    fontFamily: "Shrikhand, Hanken Grotesk, serif"
    fontSize: "clamp(76px, 8vw, 112px)"
    fontWeight: 400
    lineHeight: 1
    fontFeature: "'tnum'"
  headline:
    fontFamily: "Shrikhand, Hanken Grotesk, serif"
    fontSize: "clamp(34px, 3.8vw, 52px)"
    fontWeight: 400
    lineHeight: 1.05
  title:
    fontFamily: "Shrikhand, Hanken Grotesk, serif"
    fontSize: "25px"
    fontWeight: 400
    lineHeight: 1.15
  lede:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "'ss01'"
  button:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 700
    lineHeight: 1.2
  label:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 700
    lineHeight: 1.3
  urdu:
    fontFamily: "Noto Nastaliq Urdu, serif"
    fontSize: "24px"
    fontWeight: 700
    lineHeight: 1.6
rounded:
  bar: "4px"
  xs: "6px"
  sm: "8px"
  md: "14px"
  lg: "22px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "14px"
  lg: "18px"
  xl: "26px"
  panel: "40px"
  section: "96px"
  page-gutter: "20px"
components:
  button-paint:
    backgroundColor: "{colors.marigold}"
    textColor: "{colors.lacquer}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "11px 20px"
  button-paint-hover:
    backgroundColor: "#ffd36d"
  button-paint-lg:
    backgroundColor: "{colors.marigold}"
    textColor: "{colors.lacquer}"
    rounded: "{rounded.pill}"
    padding: "15px 26px"
  button-ink:
    backgroundColor: "{colors.lacquer}"
    textColor: "{colors.paint}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "11px 20px"
  button-ink-hover:
    backgroundColor: "{colors.lacquer-3}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "11px 20px"
  button-ghost-hover:
    backgroundColor: "{colors.paint}"
  nav-link:
    textColor: "{colors.tray-ink}"
    rounded: "{rounded.pill}"
    padding: "8px 14px"
  nav-link-hover:
    backgroundColor: "{colors.paint}"
    textColor: "{colors.ink}"
  chip-example:
    textColor: "{colors.paint}"
    rounded: "{rounded.pill}"
    padding: "5px 12px"
  reader-field:
    backgroundColor: "{colors.paint}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "5px"
  form-field:
    backgroundColor: "#ffffff"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "10px 12px"
  lacquer-panel:
    backgroundColor: "{colors.lacquer}"
    textColor: "{colors.paint}"
    rounded: "{rounded.lg}"
  work-surface:
    backgroundColor: "{colors.paint}"
    textColor: "{colors.ink}"
    padding: "26px 44px 34px"
  crate:
    backgroundColor: "{colors.lacquer}"
    textColor: "{colors.paint}"
    rounded: "{rounded.md}"
    padding: "20px 18px 18px"
  route-card:
    backgroundColor: "{colors.paint}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "24px 26px 26px"
  headline-figure:
    backgroundColor: "{colors.lacquer}"
    textColor: "{colors.paint}"
    rounded: "{rounded.md}"
    padding: "18px 26px 22px"
  gram-woman:
    backgroundColor: "{colors.rani}"
    textColor: "#ffffff"
    rounded: "{rounded.sm}"
    padding: "4px 10px 5px"
  gram-man:
    backgroundColor: "{colors.teal}"
    textColor: "#ffffff"
    rounded: "{rounded.sm}"
    padding: "4px 10px 5px"
  phase-current:
    backgroundColor: "{colors.lacquer}"
    textColor: "{colors.paint}"
    rounded: "{rounded.pill}"
    padding: "7px 14px 7px 10px"
  phase-done:
    backgroundColor: "{colors.paint-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "7px 14px 7px 10px"
---

# Design System: Pehchaan

## Overview

**Creative North Star: "The Painted Tailboard"**

Pehchaan is phool patti truck art in its domestic register: the painted chai tray, not the highway. The page is a gulabi enamel tray dotted with faint rani and marigold spots, and everything that matters is set into aubergine lacquer panels framed the way a truck's tailboard is framed: floral border bands top and bottom, chamak-patti mirror trim up the sides, a scalloped mirror-work medallion, a nameplate that carries پہچان on the top border, two twisted ropes that hang the board from a lacquered pole under the menu, and a row of hanging chains with leaf drops beneath. The headline is sign-painted, not typeset: Shrikhand lettering with a hard painted drop shadow.

The craft sits around the data, never inside it. Inside the panels, work surfaces turn to plain white sign-paint, numbers go tabular, and colour collapses to a strict two-paint code: rani for women, teal for men, marigold hatching for unsure. Density is generous on the tray and honest on the work surface: tables and bars run at real data size. Motion is a single paint-on and a gentle chain sway per read, and none of it survives reduced motion.

The system rejects the analytics-dashboard idiom: no SaaS hero with a screenshot, no row of identical feature cards, no grey-on-white chart chrome. Every surface is either tray, lacquer, or sign-paint.

**Key Characteristics:**
- Gulabi tray ground, aubergine lacquer panels, white sign-paint work surfaces.
- Authored SVG ornaments (floral band, mirror trim, medallion, nameplate, pole, ropes, chains) frame tool panels; none is a raster.
- Shrikhand lettering with painted drop shadows for headlines and the hero figure; Hanken Grotesk for everything you read or touch.
- Rani and teal are data paints with fixed meanings, always paired with a word.
- Pills for every small control; soft 14-22px corners for panels and cards.

## Colors

A saturated enamel palette, sign-paint on lacquer, with two paints held back to mean women and men.

### Primary
- **Enamel Marigold** (`marigold`): the light of the system. Primary action buttons, the focus ring on every control, the painted drop shadow under lacquer-ink lettering, titles lettered on lacquer, crate titles, and the stems of the floral band.
- **Burnt Marigold** (`marigold-deep`): the painted lip under marigold buttons and the border of the audit's error note.

### Secondary
- **Rani Pink** (`rani`): women. Gram chips that pushed a name towards woman, the women segment of the share stripe, the women money bar and group-share fill, the "Women" row of the metrics table, the women review button on hover. Also a paint inside the authored ornaments (flowers, mirror-trim ground, medallion ring, chain drops).
- **Soft Rani** (`rani-soft`): women's colour where it must read on lacquer: the big women figure, the word "name" in the headline ("presence" takes soft teal), the "Woman" verdict, the women half of the balance bar. It is always paired with soft teal for men at the same size.
- **Deep Rani** (`rani-deep`): the extrusion behind rani lettering and the third crate's lacquer.

### Tertiary
- **Peacock Teal** (`teal`): men. Gram chips that pushed towards man, the men segment and bars, the "Men" metrics row. Also the privacy voice: the "Runs in your browser" pill and the drop zone's privacy line.
- **Soft Teal** (`teal-soft`): men's colour on lacquer: the "Man" verdict and the men half of the balance bar.
- **Deep Teal** (`teal-deep`): a second lacquer for the middle crate and the fourth route card.
- **Leaf Green** (`leaf`) and **Sky Blue** (`sky`): ornament-only paints for the floral band's leaves. They never carry data or UI meaning.

### Neutral
- **Gulabi Tray** (`tray`): the page ground, under a 48px dot pattern of rani (9%) and marigold (16%) spots.
- **Tray Plum** (`tray-ink`): nav links and section ledes set directly on the tray.
- **Aubergine Lacquer** (`lacquer`): the tailboard, the cargo bed, the care panel, the footer, crates, the headline-figure plate, the current phase, ink buttons. Shares its value with `ink`, the body text colour on light grounds.
- **Lacquer Glow** (`lacquer-2`): the off-centre radial highlight in the tailboard.
- **Lacquer Sheen** (`lacquer-3`): ink-button hover, gram-cloud tiles, the scrollbar thumb.
- **White Sign-Paint** (`paint`): the audit work surface, route cards, the reader field, text on lacquer.
- **Pale Sign-Paint** (`paint-2`): money block, review queue, done phases, table headers, progress track.
- **Faded Ink** (`ink-2`): secondary text, meta lines, captions on light grounds.

### Named Rules
**The Two Paints Rule.** In any data mark, rani means women and teal means men; unsure is marigold-and-pale-yellow hatching. Each is always paired with a printed word ("woman", "Men", "Unsure"), never colour alone.

**The Three Grounds Rule.** Every surface is tray, lacquer, or sign-paint. A tool lives on sign-paint inside a lacquer frame; prose lives on the tray.

## Typography

**Display Font:** Shrikhand (with Hanken Grotesk, serif)
**Body Font:** Hanken Grotesk (with system-ui, sans-serif), stylistic set `ss01` on
**Urdu Font:** Noto Nastaliq Urdu, 400 to 700. A 23 KB subset draws the wordmark for everyone; the full face loads only when Urdu text is shown. Urdu body runs at line-height 2.05 with no tracking

**Character:** Shrikhand is the sign-painter's brush, fat and festive; Hanken Grotesk is the ledger clerk, plain and exact. The pairing lets the page shout its question and then answer it in clean numbers. Nastaliq appears only as painted inscription: the nameplate, the wordmark, and all Urdu text.

### Hierarchy
- **Display** (400, clamp(42px, 4.7vw, 70px), 1.02): the tailboard headline only. Paint-white with a marigold-to-amber extruded stack; the emphasised word flips to marigold on a rani stack.
- **Figure** (400, clamp(58px, 5.8vw, 80px), 1, tabular): the women and men percentages side by side on the headline plate, soft rani on deep rani and soft teal on deep teal, with half-size % signs.
- **Headline** (400, clamp(34px, 3.8vw, 52px), 1.05): section titles. Lacquer on the tray with a two-step marigold drop; paint on lacquer with a rani drop.
- **Title** (400, 22-28px, 1.1-1.15): route-card titles, setup titles, crate titles, drop-zone title, the reader label.
- **Lede** (400, 19px, 1.55): section ledes (max 62ch) and the tailboard lede (max 48ch).
- **Body** (400, 17px, 1.55; 16px under 720px): running text, max 52-62ch.
- **Button** (700, 15px, 1.2; 17px on large buttons): every button and nav link (nav at 600).
- **Label** (600-700, 12-13px): phase meta, captions, chip direction words, review leans, legends.

### Named Rules
**The Brush and Ledger Rule.** Shrikhand letters headlines, titles and the hero figure, nothing else. Buttons, inputs, labels, tables and body copy are always Hanken Grotesk.

**The Painted Drop Rule.** Display and headline lettering always carries a hard painted drop shadow (2-6px, zero blur, in marigold or rani, with the deepest step in a darker shade of the same paint). Title-size lettering may go flat.

**The Tabular Rule.** Every number in a data context sets `font-variant-numeric: tabular-nums`: figures, legends, tables, meta lines, the CNIC.

## Layout

One centred page column, `min(1240px, 100% - 40px)`, carries the top bar, the tailboard, every section and the footer interior. Sections sit 96px apart (72px under 720px); the audit section tucks up to 18px so the cargo bed starts at the fold.

The tailboard is a two-column grid (1.08fr / 0.92fr, 40px gap, 34px 72px inner padding): lettering and proof left, the 400px medallion reader right. The audit splits into crates (three equal columns) beside a drop zone (1.35fr / 1fr), then a four-column setup grid, then results at 1.55fr / minmax(300px, 1fr) with a sticky review queue. The "How it reads" route is a 12-column grid of four cards alternating 5/7 and 7/5 spans. The care panel is a two-column list.

Breakpoints: at 1080px every split collapses to one column, the review queue un-sticks, and route cards go full width. At 720px the nav drops to its own scrolling row, padding tightens (panels to 22-28px), every second chain hides, and the headline figure stacks. At 400px the medallion body widens to 80%.

Spacing runs on a loose 4/8/14/18/26/40 rhythm; there is no strict scale token in code.

## Elevation & Depth

A hybrid: the tray is flat, lacquer panels lift off it with long soft aubergine shadows, and buttons carry a painted enamel lip. Depth inside a panel comes from tone (lacquer to sign-paint to pale sign-paint), not shadow.

### Shadow Vocabulary
- **Panel lift** (`0 4px 10px rgb(42 21 48 / 0.18), 0 30px 60px -30px rgb(42 21 48 / 0.6)`): the tailboard, the cargo bed, the care panel.
- **Card lift** (`0 2px 6px rgb(42 21 48 / 0.12), 0 10px 28px -12px rgb(42 21 48 / 0.35)`): route cards on the tray.
- **Enamel lip** (`0 2px 0 <deeper paint>, 0 8px 18px -8px rgb(0 0 0 / 0.5)`): marigold and ink buttons, crates at rest.
- **Medallion drop** (`drop-shadow(0 14px 24px rgb(0 0 0 / 0.45))`): the mirror-work frame on lacquer.

### Named Rules
**The Lacquer Lifts Rule.** Only lacquer panels and cards on the tray cast soft shadows. Work surfaces inside a panel sit flat.

## Shapes

Soft enamel corners everywhere: panels at 22px, cards and crates at 14px, fields and tables at 8px, data bars at 4px. Every small control (buttons, nav links, chips, phases, tabs, review buttons, pills) is a full pill. Crates carry a dashed marigold stitch inset 7px from their edge; the drop zone is a dashed rani-tinted border; rules between steps are dashed. Ornament silhouettes are the only non-rectangular forms: the scalloped round medallion, the nameplate's ogee arch, the triangle mirror trim, five-petal flowers.

## Components

### Buttons
Tactile enamel: bright, round, a little proud of the surface.
- **Shape:** full pill (999px).
- **Paint (primary):** marigold with lacquer text, 11px 20px (15px 26px large), a 2px burnt-marigold lip. Hover lightens and lifts 1px.
- **Ink:** lacquer with paint text, 2px near-black lip; hover goes to lacquer sheen.
- **Ghost:** transparent with a 1.5px inset ink hairline at 28%; hover fills with sign-paint and the hairline darkens to 50%.
- **Active / Disabled:** press nudges down 1px and scales to 0.99; disabled drops to 55% opacity.
- **Focus:** 3px marigold outline at 3px offset, used by every focusable element.

### Chips
- **Example chips (on lacquer):** pill, 1.5px marigold border at 55% over an 8% marigold wash, paint text; hover deepens the wash.
- **Gram chips:** 8px corners, solid rani or teal with white text, the pattern in 750 weight plus a small "woman"/"man" word. They drop in staggered by 60ms.
- **Review marks:** pale rani or pale teal pills with dark same-hue text.

### Cards / Containers
- **Lacquer panel:** 22px corners, aubergine, panel lift; tool panels add floral bands top and bottom and mirror trim on both sides.
- **Crates:** 14px corners, lacquer / deep teal / deep rani in turn, marigold Shrikhand title, a paint "Synthetic data" pill. Hover lifts 3px.
- **Route cards:** 14px corners, 24px 26px padding, sign-paint with card lift; the second and fourth flip to lacquer and deep teal with marigold titles.
- **Headline plate:** lacquer, 14px corners, holding the share figure beside its lede and range.

### Inputs / Fields
- **Reader field:** a sign-paint pill with an inset shadow, input and Read button inside; the whole row takes the marigold focus ring.
- **Textarea / select:** white, 1.5px pale-rani stroke, 8px corners; focus adds the marigold ring and darkens the stroke to lacquer. Selects use an authored chevron.

### Navigation
Plain Hanken 600 links in tray plum, pill hover in sign-paint. The wordmark pairs Shrikhand "Pehchaan" (marigold drop) with Nastaliq پہچان in rani. A teal "Runs in your browser" pill closes the bar. Under 720px the links become their own scrolling row.

### Name Reader Medallion
The signature component: a 400px scalloped marigold medallion with a rani ring, 36 mirror lozenges and a teal well, holding the reader field. A read paints the name and verdict on with a left-to-right clip and blur clear (0.7-0.8s), fades up a woman/man balance bar, drops in the gram chips, and swings the chains under the tailboard once.

### Audit Phases
Load, Read, Review, Report as a row of pills over a dashed rule: current in lacquer with a marigold meta, done in pale sign-paint with a teal meta.

## Do's and Don'ts

### Do:
- **Do** set tools on white sign-paint inside a lacquer panel framed by the authored floral band and mirror trim.
- **Do** pair every rani or teal mark with a printed word; show unsure as marigold hatching (`repeating-linear-gradient(-45deg, marigold 0 6px, #ffe08a 6px 12px)`).
- **Do** give display and headline lettering a hard painted drop shadow in marigold or rani.
- **Do** use the marigold 3px outline at 3px offset as the only focus treatment.
- **Do** ease every motion with `cubic-bezier(0.16, 1, 0.3, 1)`, run it once per action, and cut it entirely under `prefers-reduced-motion`.
- **Do** draw ornaments and icons as inline SVG: icons on a 24px grid, 1.8 stroke, round caps.

### Don't:
- **Don't** use rani or teal for anything in a data view that doesn't mean women or men.
- **Don't** set buttons, inputs, labels, tables or body text in Shrikhand.
- **Don't** introduce a fourth ground (grey dashboard panels, dark-mode greys); surfaces are tray, lacquer or sign-paint.
- **Don't** use leaf green or sky blue outside the ornaments.
- **Don't** put soft shadows on work surfaces inside a lacquer panel.
