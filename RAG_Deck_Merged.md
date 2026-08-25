● End-To-End System Walkthrough

# Retrieval- Augmented Generation

Why a language model alone isn’t enough, and exactly how a RAG system finds, assembles, and grounds an answer — end to end, one pipeline at a time.

💡

Better answers. Fewer hallucinations.

Grounded in real data. Built for trust.

### What is an LLM?

A large language model trained on vast amounts of text — able to write, reason, and answer questions instantly.

**Fluent**
Writes clear, natural language on almost any topic, adapting tone and style to the context.

**Reasoning**
Breaks down problems and explains its thinking step by step, connecting ideas logically.

**Fast**
Answers instantly, with no lookup or search delay, drawing entirely from what it already learned.

### Where LLMs fall short

**Knowledge cutoff**
Only knows what existed up to its training date, so it's blind to anything that happened or changed after that.

**No private data**
Has never seen your documents, policies, or internal data, so it can't answer questions specific to your organization.

**Can hallucinate**
May state incorrect facts fluently and confidently, with no built-in way to flag uncertainty.

**Fine-tuning isn't a fix**
Retraining is slow, costly, still can't cite sources, and doesn't reliably reduce hallucination — it changes behavior more than it injects reliable facts.

The result

## A model can sound certain — and still be wrong.

Without access to your private material, it answers from memory.

### The fix, in one idea

Instead of relying only on what it memorized, RAG lets the model look things up first — searching your actual documents before it answers, so responses are grounded in real evidence instead of guesswork.

## RAG is an open-book exam.

Search first. Answer second.

### Retrieve

**Find relevant passages.** Searches your knowledge base — documents, databases, or files — to pull out the pieces most relevant to the question.

→

### Augment

**Attach them to the prompt.** Inserts the retrieved passages directly into the LLM's context, alongside the original question.

→

### Generate

**Answer using the evidence.** Produces a grounded response based on what was retrieved, instead of relying only on memory.

One pipeline, three steps, grounded answers.

### Two pipelines, one system

## Offline indexing + Online querying

### Offline · Ingestion & Indexing

Prepare the knowledge base — runs ahead of time.

Documents
Raw source files

→

Extract Text
Pull out clean text

→

Chunking
Split into small pieces

→

Embeddings
Convert to vectors

→

Vector Index
Store for fast search

### Online · Query Time

Answer the live question — uses the index above.

User Query
The question asked

→

Retrieve

Embed Query
Convert query to vector

→

Similarity Search
Find closest matches

→

Augment

Augment Prompt
Add context to prompt

→

Generate

LLM
Generate the answer

→

Cited Answer
Grounded, sourced response

### Offline Pipeline — Zoomed In

## Four quiet steps make the index searchable.

This path runs ahead of time to prepare the data.

Data Ingestion

Parse

→
clean text

Data Indexing

Chunk

→

refund
policy...

[0.24, -0.81,
0.63, ...]

Embed

→

Index

Parse

**The system opens source files and pulls out clean, usable text.**

It reads PDFs, HTML, Word files, and similar sources. It keeps the structure that matters, like headings, tables, and lists, while removing noisy formatting that would hurt retrieval later.

PDF / HTML / DOCX
with headers, layout, tags

→

"Refunds are allowed
within 30 days."

**i** Why not just read the raw file? Raw files mix real content with formatting noise like fonts, layout tags, and headers or footers. Parsing extracts clean text so the system works with meaning, not markup.

Chunk

**The clean text is split into smaller chunks that are easier to match well.**

Large chunks blur multiple ideas together. Tiny chunks lose context. Good chunking keeps each piece focused and semantically whole, often with slight overlap so important meaning is not cut apart.

"Refunds are allowed within 30 days.
Enterprise plans get 45 days.
Chargebacks are handled separately."

→

Chunk 1: "Refunds are allowed..."
Chunk 2: "Enterprise plans..."

**i** Why not embed the whole document at once? A full document covers too many topics, so it turns into one vague vector. Smaller chunks let each piece represent one focused idea, which makes retrieval far more precise.

Embed

**Each chunk becomes one vector that captures the meaning of the whole chunk.**

The model reads the full chunk and compresses it into one numeric representation. That lets retrieval match by meaning, even when the wording in the question is different from the wording in the source text.

"Refunds are allowed
within 30 days."

→

[0.24, -0.81,
0.63, ...]

**i** Does it embed each word, or the whole document? Neither. Embedding happens at the chunk level. Each chunk becomes one vector representing its overall meaning, not one vector per word or one vector for the whole document.

Index

**The vectors are stored in a fast structure built for similarity search.**

When a question comes in, the system searches this index to find the closest chunks quickly. That speed matters because retrieval still needs to feel instant, even across very large collections.

Question vector
[0.21, -0.77, 0.61, ...]

→

Top match:
"Refunds are allowed within 30 days."

**i** Why not just use a normal database? Normal databases are built for exact matches. Similarity search means comparing vectors across many dimensions, so vector databases use algorithms like HNSW that regular databases cannot run efficiently at scale.

### Online Pipeline — Zoomed In

## Turn a question into the right shortlist.

This path runs live, every time a question comes in.

Query Processing

Question

→

Embed

→

Retrieval

Similarity
Search

→

Top-K

→

Rerank

Embed

**Turn the question into a vector using the same embedding model used during ingestion.**

The incoming question is passed through the embedding model to produce a numeric vector representation that captures its meaning.

Similarity Search

**Compare the query vector against every stored chunk vector.**

The embedded question is projected into the same semantic space as the documents. The database then calculates the distance between the question and every chunk to find the closest matches.

Top-K

**Pull back the ~20 closest candidates.**

Instead of returning just one answer, the system retrieves a broad shortlist of potential matches. This casts a wide enough net to ensure the right information is caught.

Rerank

**A more precise second pass narrows candidates down to the best 3-5.**

A specialized cross-encoder model evaluates the query against each Top-K chunk with higher accuracy. It rescores and reorders them, filtering out irrelevant chunks before sending the final shortlist to the LLM.

### Augmentation Pipeline — Zoomed In

## Context is composed, not just attached.

This path assembles what the model actually sees, every time.

Retrieved Evidence

Top Chunks

→

Prompt Assembly

Instructions

→

Context

→

Question

Instructions

**Tell the model exactly how to behave.**

The system prompt establishes the rules of engagement before anything else is shown.

**i** Why include instructions at all? Without them the model may answer from memory instead of the supplied evidence, even when the right context is right there.

Context

**Inject the retrieved evidence into the prompt.**

The top chunks from the database are pasted in exactly as text. The model reads this like an open book.

Question

**Append the user's actual query.**

Placed at the very end so it is the most recent thing the model reads before generating its response.

SYSTEM:

Answer only using the context below. Cite the source.

CONTEXT:

[1] refund\_policy\_v3.pdf, §4.2 — "Enterprise accounts receive a 45-day window."

QUESTION:

What is our enterprise refund window?

### Generation Pipeline — Zoomed In

## The model answers, then proves it.

This is where retrieved evidence becomes a grounded response.

Assembled Prompt

Final Prompt

→

Generation

LLM Reasoning

→

Draft Answer

→

Cited Response

LLM Reasoning

**The model is constrained to the supplied context.**

It relies strictly on the injected evidence to reason about the user's question, rather than its pre-trained memory.

Draft Answer

**Produces a response grounded in the evidence.**

The language model extracts facts and synthesizes an answer that directly addresses the user's question.

Cited Response

**Attaches source references back to the original chunks.**

The answer is accompanied by verifiable citations, creating a closed loop of trust between the response and the raw data.

Why not just let it answer freely?

Unconstrained generation falls back to memory the moment context runs out, which is exactly the failure mode from slide 2.

Generated Output

Enterprise accounts receive a 45-day refund window.

Source: refund\_policy\_v3.pdf, §4.2
✓ Grounded

### End-to-End Trace

## Watch one question travel the whole system.

Every step you just saw on slides 5 through 8, happening in sequence.

### Offline · Ingestion & Indexing

Prepare the knowledge base — runs ahead of time.

Documents
Raw source files

Extract Text
Pull out clean text

Chunking
Split into small pieces

Embeddings
Convert to vectors

Vector Index
Store for fast search

### Online · Query Time

Answer the live question — uses the index above.

User Query
The question asked

Embed Query
Convert query to vector

Similarity Search
Find closest matches

Augment Prompt
Add context to prompt

LLM
Generate the answer

Cited Answer
Grounded, sourced response

Beyond the Basics

## RAG isn't one architecture — it's a family.

Everything so far was the standard pipeline. Real systems often extend it.

### Naive RAG

The standard pipeline: retrieve, augment, generate — one pass, no feedback loop. Exactly what you just walked through.

### Reranking RAG

A second, more precise scoring pass after initial retrieval surfaces the truly best chunks — catching what vector similarity missed.

### Agentic RAG

The model decides to search again, refine its query, or run multiple retrieval steps before answering — it's in the loop.

### Graph RAG

Retrieves from a knowledge graph alongside flat vectors, following entity relationships that flat chunking would sever.

### Hybrid Search RAG

Combines keyword/BM25 with vector similarity so exact terms — names, IDs, product codes — aren't lost to semantics.

### Corrective RAG (CRAG)

Evaluates whether retrieved chunks are actually relevant; re-retrieves or falls back to web search if the first pass is weak.

### Memory-Augmented RAG

Retains and reuses information across turns and sessions instead of treating every query as a fresh, isolated request.

### Cache-Augmented Generation

Skips live retrieval for already-answered queries — serving cached context and answers for speed, trading freshness for latency.

Same core idea — retrieve before you answer — with different tradeoffs at each step.

01 / 10
Presented by Aakash