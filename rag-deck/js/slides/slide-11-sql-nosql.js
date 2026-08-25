class Slide11 {
  constructor(index) {
    this.index = index;
    this.totalBeats = 3;
    const i = index;
    const el = document.createElement('div');
    el.className = 'slide';
    el.style.cssText = 'padding:48px 72px 72px;';
    el.innerHTML = `
      <div style="margin-bottom:28px;">
        <div class="slide-eyebrow">Vector Database Block</div>
        <h2 style="font-size:52px;margin:0;letter-spacing:-.04em;">Can SQL &amp; NoSQL store vectors?</h2>
      </div>

      <div id="b1-${i}" class="beat" style="margin-bottom:20px;">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:22px;">
          <div style="padding:26px;border:2.5px solid var(--ink);border-radius:8px;background:#fff;box-shadow:5px 5px 0 rgba(0,0,0,.1);">
            <strong style="font-size:20px;display:block;margin-bottom:10px;">Yes — traditional DBs can too</strong>
            <p style="margin:0 0 10px;font-size:17px;color:var(--muted);">PostgreSQL + pgvector · MySQL · MongoDB Atlas · Redis · Cassandra · Elasticsearch</p>
            <p style="margin:0;font-size:17px;color:var(--muted);">Vector storage is a feature you bolt on. Works fine at small scale — teams with existing SQL infrastructure often start here.</p>
          </div>
          <div style="padding:26px;border:2.5px solid var(--ink);border-radius:8px;background:var(--cream);box-shadow:5px 5px 0 rgba(0,0,0,.1);">
            <strong style="font-size:20px;display:block;margin-bottom:10px;">But they weren't built for it</strong>
            <p style="margin:0;font-size:17px;color:var(--muted);">Their indexes are optimized for exact matching, filters, and transactions — not nearest-neighbor search across a billion high-dimensional vectors. At production scale, they slow down fast.</p>
          </div>
        </div>
      </div>

      <div id="b2-${i}" class="beat" style="margin-bottom:20px;">
        <div style="padding:20px 26px;border:2px solid rgba(0,0,0,.15);border-radius:8px;background:rgba(255,255,255,.6);">
          <strong style="font-size:16px;color:var(--muted);display:block;margin-bottom:8px;">Why this matters in practice</strong>
          <p style="margin:0;font-size:17px;color:var(--muted);line-height:1.55;">
            A RAG system might store millions of chunks — each a high-dimensional vector. Every incoming query triggers a similarity search across all of them. The database has to return the closest matches in under 100 ms, at concurrent load, reliably. That's a fundamentally different workload from looking up a user by ID.
          </p>
        </div>
      </div>

      <div id="b3-${i}" class="beat" style="
        border-left:8px solid var(--red);padding:22px 30px;
        background:var(--softred);border-radius:0 8px 8px 0;
      ">
        <h2 style="font-size:36px;margin:0;letter-spacing:-.03em;">"So why do dedicated vector DBs exist?"</h2>
      </div>
    `;
    this._el = el;
  }
  getElement() { return this._el; }
  revealBeat(n) {
    if (n === 0) return;
    const b = this._el.querySelector(`#b${n}-${this.index}`);
    if (b) b.classList.add('revealed');
  }
  hideBeat(n) {
    if (n === 0) return;
    const b = this._el.querySelector(`#b${n}-${this.index}`);
    if (b) b.classList.remove('revealed');
  }
  fastForwardTo(n) { for (let i = 1; i <= n; i++) this.revealBeat(i); }
}