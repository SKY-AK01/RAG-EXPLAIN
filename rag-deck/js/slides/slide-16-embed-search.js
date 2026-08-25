class Slide16 {
  constructor(index) {
    this.index = index;
    this.totalBeats = 3;
    const i = index;
    const el = document.createElement('div');
    el.className = 'slide';
    el.style.cssText = 'padding:48px 72px 72px;';
    el.innerHTML = `
      <div style="margin-bottom:28px;">
        <div class="slide-eyebrow">Online Pipeline · Steps 1–2</div>
        <h2 style="font-size:52px;margin:0;letter-spacing:-.04em;">Embed Query &amp; Similarity Search</h2>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:32px;margin-bottom:20px;">

        <div id="b1-${i}" class="beat" style="
          padding:32px;border:2.5px solid var(--ink);border-radius:10px;
          background:var(--cream);box-shadow:7px 7px 0 rgba(0,0,0,.1);
        ">
          <div style="display:flex;align-items:center;gap:16px;margin-bottom:18px;">
            <div id="ico-embed-${i}" style="width:64px;height:64px;flex-shrink:0;"></div>
            <h3 style="margin:0;font-size:26px;">1. Embed Query</h3>
          </div>
          <p style="margin:0 0 14px;font-size:18px;color:var(--muted);line-height:1.55;">
            The incoming question is passed through the <em>same embedding model</em> used during ingestion — producing a query vector in the same semantic space as all stored chunk vectors.
          </p>
          <p style="margin:0;font-size:17px;color:var(--muted);line-height:1.5;">
            Using the same model is critical. If the query is embedded with a different model than the chunks, the vectors live in different spaces and similarity scores become meaningless.
          </p>
          <div class="eg-box accent" style="margin-top:16px;font-size:15px;font-family:monospace;">
            "What is our enterprise refund window?" → [0.21, −0.77, 0.61…]
          </div>
        </div>

        <div id="b2-${i}" class="beat" style="
          padding:32px;border:2.5px solid var(--ink);border-radius:10px;
          background:#fff;box-shadow:7px 7px 0 rgba(0,0,0,.1);
        ">
          <div style="display:flex;align-items:center;gap:16px;margin-bottom:18px;">
            <div id="ico-search-${i}" style="width:64px;height:64px;flex-shrink:0;"></div>
            <h3 style="margin:0;font-size:26px;">2. Similarity Search</h3>
          </div>
          <p style="margin:0 0 14px;font-size:18px;color:var(--muted);line-height:1.55;">
            The query vector is compared against every stored chunk vector. The index (HNSW) navigates the graph to find the closest matches — no brute-force scan needed.
          </p>
          <p style="margin:0;font-size:17px;color:var(--muted);line-height:1.5;">
            "Closest" here means closest in meaning — not closest alphabetically, not most recent, not most popular. The math measures how similar two ideas are across hundreds of dimensions simultaneously.
          </p>
          <div class="eg-box" style="margin-top:16px;font-size:15px;">
            → Top-K candidate chunks returned in ~2ms
          </div>
        </div>

      </div>

      <div id="b3-${i}" class="beat" style="
        padding:18px 26px;background:rgba(255,255,255,.6);border:2px solid rgba(0,0,0,.12);
        border-radius:8px;
      ">
        <p style="margin:0;font-size:17px;color:var(--muted);line-height:1.5;">
          <strong style="color:var(--ink);">This is where the Index pays off.</strong> All the work done in the Offline pipeline — parsing, chunking, embedding, indexing — was to make this step fast, accurate, and scalable. The online pipeline inherits that investment on every single query.
        </p>
      </div>
    `;
    this._el = el;
  }
  getElement() { return this._el; }
  revealBeat(n) {
    if (n === 0) return;
    const b = this._el.querySelector(`#b${n}-${this.index}`);
    if (b) b.classList.add('revealed');
    if (n === 1) Icons.render(`ico-embed-${this.index}`,  'embed',  {size:64});
    if (n === 2) Icons.render(`ico-search-${this.index}`, 'search', {size:64});
  }
  hideBeat(n) {
    if (n === 0) return;
    const b = this._el.querySelector(`#b${n}-${this.index}`);
    if (b) b.classList.remove('revealed');
  }
  fastForwardTo(n) { for (let i = 1; i <= n; i++) this.revealBeat(i); }
}