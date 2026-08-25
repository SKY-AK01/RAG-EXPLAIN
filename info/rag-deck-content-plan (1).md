# RAG Deck — Content Plan

This is a **content-only** plan: what information each slide needs to carry, in what order, and why. No layout, color, animation, or visual-design decisions — that's a separate `design.md` to be written after this is locked.

Each slide entry has:
- **Purpose** — the one job this slide does
- **Content** — what actually needs to appear
- **Notes** — narrative beats, callbacks, or pacing reminders that came out of discussion

---

## Slide 1 — Cover

**Purpose:** Set up the topic and tone.

**Content:**
- Title: "Retrieval-Augmented Generation"
- Subtitle/tagline: why a language model alone isn't enough, and how RAG finds, assembles, and grounds an answer, end to end
- Supporting line(s): "Better answers. Fewer hallucinations. Grounded in real data. Built for trust."

**Notes:** Largely unchanged from the current deck — this slide wasn't flagged as a problem.

---

## Slide 2 — What is AI, really?

**Purpose:** Build up the audience's footing before introducing any problems — pure positive framing, no tension yet.

**Content:**
- Short ladder, one line each, building upward:
  - **AI** — software that does things that normally need human intelligence
  - **ML** — instead of hand-written rules, the system learns patterns from examples
  - **Deep Learning** — ML using layered neural networks; what makes modern language AI work
  - **LLM** — a deep learning model trained on vast text, able to write, reason, and answer instantly
- Payoff cards (existing): **Fluent / Reasoning / Fast**, one line each

**Notes:** This slide stays entirely positive. No mention of limitations yet — save all tension for Slide 3.

---

## Slide 3 — Where it breaks down

**Purpose:** The turn. Introduce the real problems, ending on the thesis line of the whole deck.

**Content:**
- Four cards (existing, keep):
  - **Knowledge cutoff** — only knows what existed up to training
  - **No private data** — has never seen your documents or internal data
  - **Can hallucinate** — states incorrect facts fluently, with no built-in way to flag uncertainty
  - *(Fine-tuning gets pulled out — see below)*
- Separate fine-tuning beat, framed as an anticipated question: **"But couldn't we just fine-tune it?"** → answer: fine-tuning changes how the model talks, not what it knows — it's slow, costly, still can't cite a source, and doesn't reliably fix hallucination
- Closing line, alone, large: **"A model can sound certain — and still be wrong."**

**Notes:** The closing line is deliberately promoted from a buried mid-slide caption to the slide's final beat — it's the thesis Slide 4 directly answers.

---

## Slide 4 — The fix, in one idea

**Purpose:** The reveal. Answer Slide 3's thesis directly.

**Content:**
- Callback line, alone first: **"What if, instead of guessing, it looked things up first?"**
- Reframe: **closed-book** (answering from memory — the Slide 3 failure mode) vs. **open-book** (RAG — answering from evidence in front of it)
- Three-step strip: **Retrieve → Augment → Generate**, each one explicitly tied back to the problem it solves:
  - Retrieve — fixes "no private data" and "knowledge cutoff"
  - Augment — fixes "sounds certain and wrong" by forcing the model to look at real evidence instead of memory
  - Generate — produces the grounded answer

**Notes:** Pure conceptual slide — no pipeline/offline-online preview here. That reveal belongs to Slide 5.

---

## Slide 5 — Two pipelines, one system

**Purpose:** First reveal that RAG is built from two separate pipelines.

**Content:**
- Offline strip: Documents → Extract Text → Chunking → Embeddings → Vector Index, labeled **"runs ahead of time"**
- Online strip: User Query → Embed Query → Similarity Search → Augment Prompt → LLM → Cited Answer, labeled **"runs live, uses the index above"**
- Optional framing line: offline = "the librarian organizing the shelves before anyone walks in," online = "the librarian helping you find the book right now"

**Notes:** Overview only — no step-by-step explanation yet. Each step gets its own slide starting at Slide 6.

---

## Slide 6 — Offline pipeline overview (diagram)

**Purpose:** Show the shape of the offline pipeline before zooming into each step individually.

**Content:**
- Diagram strip only: Documents → Parse → Chunk → Embed → Index
- Each box: name + one short phrase, no deep explanation

**Notes:** This slide exists purely to set expectations for the four deep-dive slides that follow (7–10). No "why" boxes here.

---

## Slide 7 — Parse

**Purpose:** Explain why raw files can't be used directly.

**Content:**
- Naive approach: "why not just read the raw PDF/HTML/DOCX?"
- Why it fails: raw files mix real content with formatting noise — fonts, layout tags, headers/footers
- What parsing actually does: extracts clean text, keeps structure that matters (headings, tables, lists), strips the noise
- Example: raw file with headers/layout tags → "Refunds are allowed within 30 days."

---

## Slide 8 — Chunk

**Purpose:** Explain why documents get split, and that chunk size is a real trade-off, not a solved default.

**Content:**
- Naive approach: "why not just embed the whole document?"
- Why it fails: one document covers too many topics — collapses into one vague, unusable vector
- What chunking does: splits into focused pieces, each representing one clear idea, often with slight overlap so meaning isn't cut apart
- Trade-off note: too large blurs multiple ideas together; too small loses context — there's no single "right" chunk size, it's tuned per system
- Example: "Refunds are allowed within 30 days. Enterprise plans get 45 days. Chargebacks are handled separately." → split into Chunk 1 / Chunk 2 / Chunk 3

---

## Slide 9 — Embed

**Purpose:** Explain what an embedding is and why matching on meaning beats matching on keywords.

**Content:**
- Naive approach: "why not just match on keywords, like a normal search?"
- Why it fails: keyword matching misses meaning — a question and its answer can share zero exact words
- Definition: an embedding is a numerical representation of data that captures its meaning in vector form — e.g. `[0.21, -0.74, 0.35, 0.91, ...]`
- What embedding does: compresses each chunk's full meaning into one vector, so retrieval can match by meaning even when the wording differs
- Note: embedding happens at the chunk level — not per word, not for the whole document at once
- Diagram: chunk 1 / chunk 2 / chunk 3 / chunk n → embedding model → one vector per chunk → sent to vector DB

---

## Slide 10 — What is a Vector Database?

**Purpose:** Introduce the vector database as its own concept, not just "the last box in the pipeline."

**Content:**
- Definition: a vector database stores vector embeddings (numeric representations of text, images, audio, etc.)
- Why it's used in RAG: stores the embedded chunks so they can later be retrieved based on the user's query
- What it replaces: instead of loading and searching the entire document collection every time a question comes in —
  - the query is converted into an embedding
  - the vector database performs a similarity search
  - only the most relevant chunks are retrieved and sent to the LLM
- Popular vector databases (name-drop list): Pinecone, Qdrant, Milvus, Weaviate, ChromaDB, Elasticsearch Vector Search

---

## Slide 11 — Can SQL & NoSQL databases store vectors?

**Purpose:** Address the obvious follow-up question before it's asked — build the case for *why dedicated vector DBs exist*.

**Content:**
- Answer: Yes — traditional databases can also store vectors
- Examples: PostgreSQL + pgvector, MySQL, MongoDB Atlas Vector Search, Redis, Elasticsearch, Cassandra
- Closing question, held on screen: **"So why do dedicated vector DBs exist?"**

**Notes:** This slide ends on an open question deliberately — it's the setup for Slide 12's payoff.

---

## Slide 12 — Why use a Vector Database

**Purpose:** Answer the question Slide 11 raised.

**Content:**
- Traditional databases excel at: exact matching, filters, joins, transactions
- Vector databases are optimized for: semantic search, similarity search, billion-scale embeddings, fast nearest-neighbor search
- Closing contrast pair:
  - SQL/NoSQL → finds exact records
  - Vector DB → finds similar meaning

---

## Slide 13 — Vector Database Terminology

**Purpose:** Give the audience a working vocabulary before the pipeline continues, so later slides (Index, Similarity Search) don't need to stop and define terms.

**Content:** Short glossary, one line each:
- **Vector / Embedding** — numeric representation of data
- **Point** — a stored vector with an ID
- **Record** — vector + metadata + ID
- **Collection** — like a table in SQL
- **Index** — special data structure that makes similarity search extremely fast
- **Metadata** — extra information used for filtering (date, source, department, permission level, etc.)

---

## Slide 14 — Index (how the vector index actually works)

**Purpose:** Close out the offline pipeline by explaining how the index makes search fast at scale.

**Content:**
- Naive approach: "why not just compare the query to every stored vector one by one?"
- Why it fails: fine at small scale, far too slow once there are millions of chunks
- What the index does: uses structures purpose-built for fast similarity search (e.g. HNSW, IVF, product quantization) instead of brute-force comparison
- Note: normal databases are built for exact matches; similarity search compares vectors across many dimensions, which is why vector databases use different algorithms than a normal database can run efficiently at scale

---

## Slide 15 — Online pipeline overview (diagram)

**Purpose:** Mirror Slide 6 — show the shape of the online (query-time) pipeline before zooming in.

**Content:**
- Diagram strip only: User Query → Embed Query → Similarity Search → Top-K → Rerank → Augment → Generate
- Each box: name + one short phrase, no deep explanation yet

---

## Slide 16 — Embed Query & Similarity Search

**Purpose:** Explain how a live question gets turned into a search.

**Content:**
- Embed Query: the incoming question is passed through the *same* embedding model used during ingestion, producing a query vector
- Similarity Search: the query vector is compared against every stored chunk vector in the same semantic space, to find the closest matches
- Note: this is the step that makes the vector index (Slide 14) actually pay off

---

## Slide 17 — Top-K and Reranking

**Purpose:** Explain the two-stage narrowing from "everything plausible" to "the best few," and why a second pass is needed at all.

**Content:**
- Top-K: instead of returning one answer, the system pulls back a broad shortlist (e.g. ~20 candidates) — casting a wide enough net to make sure the right information is caught
- Why a second pass is needed: vector search (a **bi-encoder**) embeds the query and each document *separately* — fast, but the model never looks at the query and a specific chunk together, so subtle relevance gets lost
- Rerank: a **cross-encoder** reads the query and each Top-K chunk *together*, rescoring and narrowing down to the best 3–5
- Simple contrast: Retriever = quickly finds candidates that *might* have the answer; Reranker = closely reads those candidates and picks the best ones

---

## Slide 18 — Augmentation (building the prompt)

**Purpose:** Explain how retrieved evidence actually becomes the text the model sees.

**Content:**
- Three components, in the order they're assembled:
  - **Instructions** — tells the model how to behave (e.g. "answer only using the context below, cite the source") — without this, the model may fall back to memory even when the right evidence is right there
  - **Context** — the top reranked chunks, pasted in as text, exactly as retrieved
  - **Question** — the user's actual query, placed last so it's the most recent thing the model reads before answering
- Example prompt shown assembled: instructions + one context chunk (with source label) + question
- Note worth including: order and cleanliness of context matters — a few highly relevant chunks presented clearly beat many chunks with only one relevant one buried among them

---

## Slide 19 — Generation (the model answers, then proves it)

**Purpose:** Close the loop from Slide 3/4 — show the model actually grounded, not guessing.

**Content:**
- LLM Reasoning: the model is constrained to reason using only the supplied context, not its pre-trained memory
- Draft Answer: extracts facts and synthesizes a response that directly addresses the question
- Cited Response: attaches source references back to the original chunks — creating a verifiable link between the answer and the raw data
- Callback question: "why not just let it answer freely?" → unconstrained generation falls back to memory the moment context runs out — the exact failure mode from Slide 3
- Example output shown: grounded answer + source citation + a visible "Grounded ✓" marker

---

## Slide 20 — End-to-End Trace

**Purpose:** Actually run one concrete question through the whole system, start to finish — this is the payoff slide, not a repeat of the diagrams.

**Content:**
- Pick one running example question (e.g. "What is our enterprise refund window?") and show it moving through every stage in sequence, with the actual intermediate result at each stage:
  1. Document ingested (offline, already done ahead of time)
  2. Query embedded
  3. Similarity search → Top-K candidates
  4. Reranked → best chunk(s) selected
  5. Prompt assembled (instructions + context + question)
  6. Model generates grounded answer
  7. Final cited answer shown
- This should read as a trace of *one* example's journey, not a second copy of the pipeline diagrams already shown in Slides 6/15.

**Notes:** This is the slide that was previously just a duplicate of the overview diagrams. The fix is to make it concrete and example-driven instead of another abstract step list.

---

## Slide 21 — Beyond the Basics: RAG is a family, not one architecture

**Purpose:** Answer the audience's real closing question — "which version do I actually need?" — with enough depth to be useful, not just a list of names.

**Content:** For each variant, one line on *what it is* and one line on *what problem it solves* (matching the two-column pattern already used elsewhere in the deck):

| Variant | What it is | What problem it solves |
|---|---|---|
| Naive RAG | Retrieve, augment, generate — one pass, no feedback loop | The baseline — what was just walked through |
| Reranking RAG | A second, more precise scoring pass after retrieval | Vector similarity alone misses subtle relevance |
| Hybrid Search RAG | Combines keyword/BM25 with vector similarity | Exact terms (names, IDs, product codes) get lost to pure semantic search |
| Agentic RAG | The model decides to search again, refine its query, or run multiple retrieval steps | Single-shot retrieval isn't enough for complex, multi-step questions |
| Graph RAG | Retrieves from a knowledge graph alongside flat vectors | Flat chunking severs entity relationships |
| Corrective RAG (CRAG) | Evaluates whether retrieved chunks are actually relevant, re-retrieves or falls back if weak | Bad retrieval can silently corrupt the final answer |
| Memory-Augmented RAG | Retains and reuses information across turns/sessions | Treating every query as fresh loses conversational context |
| Cache-Augmented Generation | Skips live retrieval for already-answered queries | Trades freshness for speed on repeat questions |

- Closing line: "Same core idea — retrieve before you answer — with different trade-offs at each step."

**Notes:** This is currently the shallowest slide in the deck despite being the payoff. Giving each variant a "what problem it solves" line (not just a definition) is the fix.

---

## Decisions locked

- **Slide ordering (10–14):** Confirmed — the vector-database block (10–13) stays right after Embed (9), ending with Index (14). Index needs the terminology and "what is a vector DB" grounding established first for its explanation to land; moving the block to sit only right before Index would strand those definitional slides with no lead-in.
- **Running example (Slide 20):** Confirmed — "What is our enterprise refund window?", consistent with the example already threaded through Parse/Chunk/Augmentation.
- **Slides 16–19:** Confirmed — stay as single slides, not given the full naive→why→payoff split. Content plan already notes these are thinner content than Parse/Chunk/Embed/Index; forcing the full template on would pad rather than add real depth.
