# RAG Deck — Technical Plan

Companion to `rag-deck-content-plan.md` (what's on each slide) and `rag-deck-design-plan.md` (how each slide looks and animates). This file covers **how it's actually built** — stack, structure, and the mechanics behind the click-to-reveal flow. No content or visual-style decisions here.

---

## 1. Stack decision

**Vanilla HTML / CSS / JavaScript. No React, no Next.js, no framework, no build step.**

Reasoning:
- The deck is a linear, click-driven state machine (beat → beat → next slide), not an app with routing, data-fetching, or shared app state — a framework's core strengths don't apply here.
- It needs to stay **self-contained and portable**: open the file/folder in a browser, no `npm install`, no dev server, no bundler. That's much easier to guarantee without a framework and build pipeline in the way.
- Everything the design plan actually calls for — inline SVGs, CSS transitions/animations, a small per-slide "which beat am I on" state object — is native web-platform territory.
- If this project later becomes a *product* (multi-editor CMS, dynamically generated slides, embedded in a larger app), that's the point to revisit React/Next — not before.

---

## 2. File structure

Lightweight multi-file, not one giant HTML file — the deck now has 21 slides and several repeating templates, so splitting by responsibility keeps it maintainable without adding any build tooling.

```
/rag-deck
  index.html          — the stage, loads everything else
  /css
    base.css          — palette, typography, fixed-stage scaling, reset
    animations.css     — draw-on, fade+rise, ghost states — shared keyframes
  /js
    deck.js            — core state engine: current slide, current beat, advance/back
    slides/
      slide-01-cover.js
      slide-02-ai-ladder.js
      slide-03-problems.js
      ...               — one file per slide (or per slide *type*, see below)
    templates/
      naive-why-payoff.js   — shared template for Slides 7, 8, 9, 14 (Parse/Chunk/Embed/Index)
      dense-list.js         — shared template for terminology (13) and variants (21)
    ghost.js            — ghost SVG + state-swap logic (idle/curious/aha/worried/pointing)
    icons.js            — icon loading/rendering helpers (see §4, Koboyo)
  /assets
    /icons              — locally cached SVGs pulled from Koboyo
    /ghost               — ghost SVG source (base rig + state layers)
```

- Slides that **share a template** (naive→why→payoff: Parse/Chunk/Embed/Index; dense-list: terminology/variants) should be built as one reusable template function fed slide-specific content, not four/two copy-pasted files — this keeps the "recognizable rhythm" the design plan calls for actually consistent in code, not just in intent.
- Unique slides (cover, AI ladder, problems, the fix, trace, etc.) get their own small file each.

---

## 3. The click-to-reveal state engine

Core idea: two nested counters — **which slide**, and **which beat within that slide** — driven by a single advance/back input.

- `deck.js` owns:
  - `currentSlideIndex`
  - `currentBeatIndex` (resets to 0 on slide change)
  - `advance()` — if the current slide has more beats, reveal the next one; if it's on its last beat, move to the next slide (beat resets to 0)
  - `back()` — mirrors `advance()` in reverse
- Each slide module exports its **beat count** and a `revealBeat(n)` function — deck.js doesn't know *what* a beat does, only how many there are and how to trigger the next one. This keeps slide-specific animation logic out of the core engine.
- Input handling: click-anywhere / spacebar / arrow-right all call `advance()`; arrow-left calls `back()` — per the design plan's open item, pick one primary trigger and keep the others as aliases rather than competing behaviors.
- Slide transition (cut or cross-fade, per design plan) is a separate, simpler mechanism from the beat engine — it only fires when `currentSlideIndex` changes, never on an in-slide beat.

This structure is what makes the "recognizable pattern by the second occurrence" goal from the design plan actually reliable — since Parse/Chunk/Embed/Index share the same template function, their beat counts and reveal order are identical by construction, not by careful copy-pasting.

---

## 4. Icons — Koboyo integration

- Icons are sourced from **Koboyo** (koboyo.com) per the design plan, matching the deck's hand-drawn/sketchy style.
- Since the deck has no build step and needs to be portable/offline-friendly, icons should be **fetched once and cached locally** in `/assets/icons` (as static SVG files) rather than fetched live from Koboyo's API at slide-render time. Live API calls at runtime would mean the deck breaks without network access and depends on a key being available in the browser context — not appropriate for a static deck.
- `icons.js` is a thin lookup/render helper over the locally cached SVGs, not an API client — the Koboyo MCP connection is a **build-time/asset-gathering step**, done once while assembling the deck, not something the deck itself calls at runtime.
- The API key stays out of the deck entirely — it's only needed during the asset-gathering step, in whatever environment does that gathering, never shipped in `index.html`, `icons.js`, or any committed file.

---

## 5. Ghost mascot — implementation

- Single base SVG rig with swappable state layers (idle/curious/aha/worried/pointing), per the design plan's build note — implemented as one `<svg>` with grouped `<g>` layers toggled via a CSS class or `display` swap, not five separate SVG files. Keeps proportions/position consistent automatically.
- Idle bob/float loop: a CSS `@keyframes` animation applied continuously, independent of the beat engine.
- Reaction states (curious/aha/worried/pointing): triggered by specific beats calling `ghost.setState('aha')` etc. — the mapping of "which beat triggers which ghost state" lives in each slide's own file (per the design plan's per-slide notes), not hardcoded into `ghost.js` itself, since that mapping is content/design-specific.

---

## 6. Fixed-stage scaling

- Continuing the existing approach from the earlier version of this deck: a fixed-dimension stage (e.g. the prior 1680×945) scaled via CSS transform to fit the viewport, rather than a fluid/responsive layout. Keeps every slide's hand-placed elements (icons, ghost position, click-beat layout) pixel-consistent regardless of screen size, which matters more for a presentation than responsive reflow would.

---

## 7. What this plan deliberately leaves open

- Exact primary input trigger (click vs. spacebar vs. arrow) — functional either way, pick one.
- Whether slide transition is a hard cut or cross-fade — cosmetic choice, doesn't affect the engine.
- Whether templates are literally shared JS functions or five near-identical files — recommended shared-function approach above, but not load-bearing for anything else in this plan.
