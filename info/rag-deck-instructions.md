# RAG Deck — Master Instructions

Read this file first. It points to the three other planning files and sets the overall intent — it does not repeat their detail, so all four files need to be read before building anything.

**Read, in this order, before writing a single line of the deck:**
1. `rag-deck-content-plan.md` — what information appears on each of the 21 slides, in what order
2. `rag-deck-design-plan.md` — how each slide looks and animates: visual style, the click-to-reveal interaction model, the ghost mascot
3. `rag-deck-technical-plan.md` — the actual build: stack, file structure, the state engine behind the click flow, icon sourcing

Do not start building from partial context. If any of the three files is missing or hasn't been read, stop and read it — building from memory of "roughly what was discussed" is exactly the kind of drift this whole plan exists to prevent.

---

## What this presentation is

A single, self-contained, click-through presentation explaining Retrieval-Augmented Generation (RAG) end to end — from why LLMs alone fall short, through the full offline (ingestion) and online (query) pipelines, to the wider family of RAG architectures. Built to feel like **watching a well-animated video**, not paging through static slides.

## The flow, at a glance

1. **Build up** — what AI/LLMs are, and what they're genuinely good at (positive, no tension yet)
2. **The turn** — where LLMs break down, closing on one thesis line
3. **The reveal** — RAG as the direct answer to that thesis
4. **The two pipelines** — offline (prep) vs. online (live), introduced as an overview only
5. **Offline pipeline, one step at a time** — Parse, Chunk, Embed, then a full Vector Database detour, then Index — each step given real room, not compressed
6. **Online pipeline, one step at a time** — Embed Query, Similarity Search, Top-K & Reranking
7. **Augmentation and Generation** — how retrieved evidence actually becomes a grounded, cited answer
8. **End-to-end trace** — one concrete example question run through every stage, for real, with actual intermediate results — this is the payoff slide, not another copy of the pipeline diagram
9. **Beyond the basics** — the family of RAG variants, each with what it is *and* what problem it solves

Full detail for every slide lives in `rag-deck-content-plan.md` — this is the shape, not the script.

## How it should feel to watch

- Each slide is a **fixed stage** that builds up through click-triggered beats — not a deck that pages/swipes between static slides.
- A recurring **ghost mascot**, drawn in the deck's hand-drawn/sketchy style, reacts at real stakes-bearing moments (a problem posed, a question answered, a callback landing) — not present on every slide, and never just decorative.
- Icons and diagrams are hand-drawn/sketchy (sourced from Koboyo), consistent stroke weight and restrained palette throughout — nothing that looks like it was dropped in from a different icon set.
- The same four-part rhythm (naive approach → why it fails → the real answer → a concrete example) repeats across Parse/Chunk/Embed/Index so the audience starts *recognizing and anticipating* the pattern by the second occurrence — that recognition is part of what makes it feel authored rather than templated.

## What NOT to do

These are hard-won from reviewing the earlier version of this deck — do not reintroduce them:

- **Do not show the same pipeline diagram more than once at the same level of detail.** The original deck showed the full pipeline three times (overview, "zoomed in," "end-to-end trace") with no new information added each time. The overview (content plan Slides 6, 15) must stay a fast, single-beat preview; the deep-dive slides must be where the real explanation lives; the trace (Slide 20) must run one concrete example through with actual intermediate results, not just re-list the step names again.
- **Do not front-load all the "why" reasoning into one slide and then drop it.** The old deck's three explanatory "why not just—" asides all lived on one slide and never returned. The naive→why→answer rhythm needs to recur across every relevant slide (7, 8, 9, 11, 14), not appear once and vanish.
- **Do not let the payoff slide (RAG variants, Slide 21) be the shallowest one.** It's the slide answering the audience's real closing question ("which one do I need?") — give it the "what problem it solves" depth specified in the content plan, not a bare list of names.
- **Do not reuse the exact same example inconsistently.** If a running example (e.g. the refund-policy question) is used, it should read as one thread carried through, not a prop that changes shape slide to slide.
- **Do not let the ghost or icons become decoration.** Per the design plan, the ghost only appears at stakes-bearing beats and stays off dense/reference slides (terminology, variants table) — if it's animating on every single slide regardless of content, that's drift from the plan, not a stylistic choice.
- **Do not introduce a framework or build step.** Per the technical plan, this is vanilla HTML/CSS/JS, no React/Next, no bundler — self-contained and portable is a requirement, not a preference.
- **Do not fetch icons live from Koboyo at runtime.** Icons are fetched once and cached locally as static SVGs during asset-gathering — the deck itself should never depend on a live API call or an exposed key to render.
- **Do not dump a slide's content all at once on entry.** Even dense slides (terminology, variants) reveal progressively on click, per the design plan — a slide that shows everything the instant it loads defeats the whole click-to-reveal premise.
