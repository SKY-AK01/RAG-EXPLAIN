class Slide10 {
  constructor(index) {
    this.index = index;
    this.totalBeats = 4;
    const i = index;
    const el = document.createElement('div');
    el.className = 'slide';
    el.style.cssText = 'padding:48px 72px 72px;';
    el.innerHTML = `
      <div style="margin-bottom:24px;">
        <div class="slide-eyebrow">Vector Database Block</div>
        <h2 style="font-size:52px;margin:0 0 0;letter-spacing:-.04em;">What is a Vector Database?</h2>
      </div>

      <div style="display:grid;grid-template-columns:auto 1fr;gap:36px;align-items:start;">
        <div id="ico-db-${i}" style="width:100px;height:100px;"></div>

        <div style="display:flex;flex-direction:column;gap:16px;">

          <div id="b1-${i}" class="beat" style="
            padding:22px 26px;border:2.5px solid var(--ink);border-radius:8px;
            background:#fff;box-shadow:5px 5px 0 rgba(0,0,0,.1);
          ">
            <strong style="font-size:18px;color:var(--ink);display:block;margin-bottom:8px;">What it stores</strong>
            <p style="margin:0;font-size:17px;color:var(--muted);line-height:1.55;">A database purpose-built to store <strong>vector embeddings</strong> — the numeric representations produced in the Embed step — and to search them by similarity, not by exact match.</p>
          </div>

          <div id="b2-${i}" class="beat" style="
            padding:22px 26px;border:2.5px solid var(--ink);border-radius:8px;
            background:var(--cream);box-shadow:5px 5px 0 rgba(0,0,0,.1);
          ">
            <strong style="font-size:18px;color:var(--ink);display:block;margin-bottom:8px;">Why RAG uses it</strong>
            <p style="margin:0 0 10px;font-size:17px;color:var(--muted);line-height:1.55;">Every embedded chunk lives here. When a query arrives live, its vector gets compared against all stored chunk vectors — and only the most relevant few are pulled out and sent to the LLM. The whole collection never has to be scanned from disk again.</p>
            <div style="display:flex;gap:10px;flex-wrap:wrap;">
              <span style="padding:5px 12px;background:#fff;border:2px solid var(--ink);border-radius:4px;font-size:13px;font-weight:700;">Query → embedding</span>
              <span style="color:var(--red);font-weight:800;">→</span>
              <span style="padding:5px 12px;background:#fff;border:2px solid var(--ink);border-radius:4px;font-size:13px;font-weight:700;">similarity search</span>
              <span style="color:var(--red);font-weight:800;">→</span>
              <span style="padding:5px 12px;background:#fff;border:2px solid var(--ink);border-radius:4px;font-size:13px;font-weight:700;">top chunks → LLM</span>
            </div>
          </div>

          <div id="b3-${i}" class="beat" style="
            padding:22px 26px;border:2.5px solid var(--ink);border-radius:8px;
            background:#fff;box-shadow:5px 5px 0 rgba(0,0,0,.1);
          ">
            <strong style="font-size:18px;color:var(--ink);display:block;margin-bottom:8px;">What makes it different</strong>
            <p style="margin:0;font-size:17px;color:var(--muted);line-height:1.55;">Normal databases find <em>exact records</em>. Vector databases find <em>similar meaning</em>. That distinction — proximity in a mathematical space rather than a value match — is what the whole retrieval step depends on.</p>
          </div>

          <div id="b4-${i}" class="beat" style="
            padding:22px 26px;border:2.5px solid var(--ink);border-radius:8px;
            background:var(--softred);box-shadow:5px 5px 0 rgba(0,0,0,.1);
          ">
            <strong style="font-size:18px;color:var(--red);display:block;margin-bottom:8px;">Common options</strong>
            <p style="margin:0;font-size:17px;color:var(--ink);">Pinecone · Qdrant · Milvus · Weaviate · ChromaDB · Elasticsearch Vector Search</p>
          </div>

        </div>
      </div>
    `;
    this._el = el;
  }
  getElement() { return this._el; }
  revealBeat(n) {
    if (n === 0) { Icons.render(`ico-db-${this.index}`, 'database', {size:100}); return; }
    const b = this._el.querySelector(`#b${n}-${this.index}`);
    if (b) b.classList.add('revealed');
  }
  hideBeat(n) {
    if (n === 0) return;
    const b = this._el.querySelector(`#b${n}-${this.index}`);
    if (b) b.classList.remove('revealed');
  }
  fastForwardTo(n) { Icons.render(`ico-db-${this.index}`, 'database', {size:100}); for (let i = 1; i <= n; i++) this.revealBeat(i); }
}