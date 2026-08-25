# RAG Deck — Design Plan

This is the **design-only** companion to `rag-deck-content-plan.md`. It assumes that file's slide list and content is locked, and covers *how* each slide is built — layout, interaction, animation, icon style, and the ghost mascot. No new content decisions here.

---

## 1. Core visual language

- **Style:** hand-drawn / sketchy ink-illustration — loose, slightly imperfect linework, not crisp geometric flat icons. This continues the deck's existing sketchy direction rather than introducing a new one.
- **Icons & diagrams:** every pipeline element (document, magnifying glass, vector, database cylinder, LLM/brain, chunk block) is a simple hand-drawn SVG — single ink-colored stroke, one accent fill where needed, consistent stroke weight across every slide so nothing looks like it was dropped in from a different set.
- **Icon source:** pull icons from **Koboyo** (koboyo.com) — its library is in the same hand-drawn/sketchy style this deck is targeting, so prefer sourcing from there over building icons from scratch where a matching one already exists. (Access is via Koboyo's MCP server; the API key is held separately and should not be committed to this file or the deck's source — wire it up through whatever secrets/config setup the build environment already uses.)
- **Palette:** restrained — ink/charcoal line color, one warm accent (matching the current deck's existing accent tone), paper/off-white background. No multi-color icon sets — restraint is what makes the reference styles feel intentional rather than templated.
- **Typography:** keep to two weights max (bold for headers/punchlines, regular for body) — the content plan already leans on short punchy lines, the type should let those land rather than compete with decoration.

---

## 2. Interaction model — click-to-reveal, not slide-to-slide animation

- Slides are **fixed stages**. They do not swipe, slide, or page-turn between each other — a quick cut or simple cross-fade is enough for slide-to-slide movement.
- The "video" feeling comes from **within-slide** progressive reveal: each slide's content plan (cards, pipeline steps, naive→why→answer beats) becomes a sequence of click-triggered beats. One new element animates in per click (space / arrow / click-anywhere); earlier elements either stay fully visible or settle to a slightly lower-emphasis state so the slide visibly *builds*, rather than replacing what came before.
- Entrance animation for each beat: soft ease-out — text fades in with a slight upward drift, line icons "draw on" (stroke animates in) rather than popping in whole. This reinforces the hand-drawn feel — it should look like something being sketched, not loaded.
- No slide should dump all its content at once on entry — even dense slides (terminology glossary, variants table) reveal row-by-row on click, so density doesn't hit the viewer all at once.

---

## 3. The ghost mascot

A small recurring character, drawn in the same sketchy ink-line style as the icons — not a separate illustration style, not pixel art. It's the deck's quiet guide, reacting to what's happening on screen rather than narrating it directly.

**States (reusable across the deck):**
- **Idle** — gentle floating/bobbing loop, low amplitude, always running as the default resting state
- **Curious** — tilts, small question-mark bubble — used when a "why not just—" question is posed
- **Aha / relieved** — small lightbulb or checkmark above its head — used right after the answer to a "why not" beat lands
- **Worried** — furrowed brow, small exclamation mark — used on the Slide 3 problem beats
- **Pointing** — leans/gestures toward a diagram element being explained

**Where it appears:** only at beats with real stakes — it should never feel like decoration sitting in a corner of every slide. Use it on:
- Slide 3 (worried, at each problem card)
- Slide 4 (aha, right after the callback line)
- The "why not just—" beat on Slides 7, 8, 9, 11, 14 (curious → aha, matching the naive-approach → payoff structure)
- Slide 19's "why not just let it answer freely?" callback (worried → aha)
- Slide 20's end-to-end trace (pointing, tracking the example through each stage)

**Where it stays off/minimized:** dense information slides — terminology glossary (13), variants table (21), vector-DB comparison lists (10–12) — so it doesn't compete with data the audience needs to actually read.

---

## Per-slide design notes

### Slide 1 — Cover
- Static, no click-beats needed beyond entrance. Ghost idle, small, off to one side — first introduction of the character, low-key.

### Slide 2 — What is AI?
- Ladder (AI → ML → Deep Learning → LLM) reveals one rung per click, each rung's icon draws on, building upward visually (literally stacking).
- Payoff cards (Fluent / Reasoning / Fast) reveal after the ladder completes, as a single beat — a small satisfying "arrival" moment after four small clicks.
- Ghost: idle only, no reactions — this slide stays upbeat and simple.

### Slide 3 — Where it breaks down
- Four problem cards reveal one per click; ghost switches to **worried** state at the first card and stays worried through all four.
- Fine-tuning beat: appears as its own click-beat after the four cards, visually set apart (e.g. a distinct card shape or a small divider) so it reads as "an aside," not a fifth identical card.
- Final punchline ("A model can sound certain — and still be wrong.") is its own beat: everything else on screen dims/fades to low emphasis, the line animates in large and alone. Ghost holds its worried pose here, unmoving — let the line carry the weight.

### Slide 4 — The fix
- Callback line appears alone first (matching Slide 3's dimmed-background technique, so it reads as a direct continuation).
- Ghost shifts to **aha** on this beat.
- Closed-book vs. open-book reframe: two-panel reveal, closed-book fades in first (echoing Slide 3's tone), open-book reveals second with a visibly different, brighter treatment.
- Retrieve/Augment/Generate strip: three cards reveal in sequence, each with a small connecting line back to the problem-card it solves (a thin hand-drawn arrow or dotted line, since the "problem it solves" mapping is part of the content).

### Slide 5 — Two pipelines
- Offline strip draws on first (left to right), online strip second — matching the "prep first, live second" logic.
- If using the librarian framing line, it appears as a caption beat under each strip, not a separate slide element.
- Ghost: idle, small, optionally positioned near whichever strip is currently being drawn on.

### Slide 6 — Offline pipeline overview
- Simple diagram, boxes draw on left to right in one continuous beat (not one click per box — this slide is meant to move quickly, it's a preview, not a deep dive).
- No ghost reaction needed — keep pace brisk since four full deep-dive slides follow immediately.

### Slides 7–9, 14 — Parse / Chunk / Embed / Index (naive → why → payoff template)
All four share one interaction template:
1. Naive approach appears (e.g. "why not just read the raw file?") — ghost **curious**
2. Click reveals why it fails — a small visual of the failure (e.g. crossed-out/messy icon)
3. Click reveals the actual step's explanation — ghost shifts to **aha**, icon draws on cleanly
4. Final click reveals the concrete example (refund-policy text, chunk split, vector array, etc.)
- Keep the four slides visually identical in structure so the *pattern itself* becomes familiar by the second slide — the audience should recognize the rhythm and anticipate the reveal, which is part of what makes it feel authored rather than random.

### Slide 8 — Chunk (trade-off addition)
- After the standard 4-beat template, one extra beat: the chunk-size trade-off line, shown as a simple visual — a small "too big / too small / just right" spectrum rather than more text.

### Slides 10–13 — Vector Database block
- These are denser/definitional — lighter click-cadence, larger reveal chunks rather than single-line beats (e.g. Slide 10's three bullets reveal as one group, not three separate clicks).
- Slide 11 ends deliberately on the open question ("So why do dedicated vector DBs exist?") held on screen with nothing else changing — a pause beat, not an animation-heavy one, to let the question sit before Slide 12 answers it.
- Slide 13 (terminology): each term reveals as a simple row on click, consistent card style throughout — this is the one slide where the icon/ghost budget should be lowest, since it's a reference list.

### Slide 15 — Online pipeline overview
- Same brisk single-beat draw-on treatment as Slide 6.

### Slide 16 — Embed Query & Similarity Search
- Two-part beat: query embedding animates first (small vector array appearing next to the query text), then similarity search visualized as the query vector "landing" near its closest chunk vectors in a simple scatter/cluster sketch.

### Slide 17 — Top-K and Reranking
- Bi-encoder vs. cross-encoder shown as a two-column reveal (matching the content plan's table), each column drawing on separately.
- Retriever/Reranker contrast line as a final beat, ghost pointing at whichever side is being emphasized.

### Slide 18 — Augmentation
- The three components (Instructions/Context/Question) reveal in the order they'd actually be assembled, stacking visually into the example prompt shown at the bottom — the prompt box builds up piece by piece rather than appearing complete.

### Slide 19 — Generation
- Three-step reveal (LLM Reasoning → Draft Answer → Cited Response), ghost **worried** on the callback question, **aha** on the final "Grounded ✓" marker appearing.

### Slide 20 — End-to-End Trace
- This is the slide most worth the click-to-reveal investment: each of the 7 stages reveals one at a time, ghost in **pointing** state, tracking/moving toward whichever stage is currently active.
- Consider a persistent small "breadcrumb" strip at the top or bottom that fills in as each stage completes, so the audience always sees how far through the trace they are.

### Slide 21 — RAG variants
- Table reveals row by row on click, consistent two-column card per variant (name+definition / problem it solves) — same density-first treatment as the terminology slide, ghost minimized.
- Closing line ("same core idea... different trade-offs") as a final standalone beat after all rows are shown.

---

## Open items for build

- Confirm click trigger: space/arrow-key advance, click-anywhere, or an explicit "next" affordance — affects whether the ghost or any element needs to visually hint that more content is coming.
- Confirm whether slide-to-slide movement is a hard cut or a cross-fade — either is compatible with everything above, just needs to be picked once and applied consistently.
- Ghost SVG needs to be built once as a base asset with swappable state layers (idle/curious/aha/worried/pointing) rather than five separate drawings, so its proportions stay consistent across all appearances.
