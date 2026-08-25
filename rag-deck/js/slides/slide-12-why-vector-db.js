class Slide12 {
  constructor(index) {
    this.index = index;
    this.totalBeats = 4;
    const i = index;
    const el = document.createElement('div');
    el.className = 'slide';
    el.style.cssText = 'padding:48px 72px 72px;';
    el.innerHTML = `
      <div style="margin-bottom:28px;">
        <div class="slide-eyebrow">Vector Database Block</div>
        <h2 style="font-size:52px;margin:0;letter-spacing:-.04em;">Why use a dedicated Vector DB?</h2>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-bottom:20px;">
        <div id="b1-${i}" class="beat" style="
          padding:26px;border:2.5px solid var(--ink);border-radius:8px;
          background:#fff;box-shadow:5px 5px 0 rgba(0,0,0,.1);
        ">
          <div style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:var(--muted);margin-bottom:12px;">SQL / NoSQL excel at</div>
          <ul style="padding-left:20px;font-size:17px;color:var(--ink);line-height:1.9;margin:0;">
            <li>Exact value matching</li>
            <li>Filters, joins, transactions</li>
            <li>Structured queries (WHERE, GROUP BY)</li>
            <li>Scaling out reads of known records</li>
          </ul>
          <div style="margin-top:16px;padding:12px;border:2px solid var(--ink);border-radius:4px;background:var(--cream);font-weight:700;font-size:17px;">
            → Finds <em>exact records</em>
          </div>
        </div>

        <div id="b2-${i}" class="beat" style="
          padding:26px;border:3px solid var(--red);border-radius:8px;
          background:var(--softred);box-shadow:6px 6px 0 rgba(201,56,50,.2);
        ">
          <div style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:var(--red);margin-bottom:12px;">Vector DBs optimized for</div>
          <ul style="padding-left:20px;font-size:17px;color:var(--ink);line-height:1.9;margin:0;">
            <li>Semantic / similarity search</li>
            <li>Billion-scale embeddings</li>
            <li>Fast nearest-neighbor (HNSW)</li>
            <li>Metadata filtering alongside vectors</li>
          </ul>
          <div style="margin-top:16px;padding:12px;border:2px solid var(--red);border-radius:4px;background:#fff;font-weight:700;font-size:17px;color:var(--red);">
            → Finds <em>similar meaning</em>
          </div>
        </div>
      </div>

      <div id="b3-${i}" class="beat" style="
        padding:18px 26px;background:rgba(255,255,255,.6);border:2px solid rgba(0,0,0,.12);
        border-radius:8px;margin-bottom:16px;
      ">
        <p style="margin:0;font-size:17px;color:var(--muted);line-height:1.55;">
          <strong style="color:var(--ink);">The real difference:</strong> SQL finds the row where <code>user_id = 42</code>. A vector DB finds the 20 chunks whose meaning is closest to a question — not because the words match, but because the numbers are near each other in a mathematical space with hundreds of dimensions.
        </p>
      </div>

      <div id="b4-${i}" class="beat" style="
        padding:18px 24px;background:var(--cream);border:2px solid var(--ink);
        border-radius:8px;text-align:center;box-shadow:5px 5px 0 rgba(0,0,0,.1);
      ">
        <p style="margin:0;font-size:20px;color:var(--ink);">
          Both store vectors. Only one is <strong>built to find them at scale</strong>.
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
  }
  hideBeat(n) {
    if (n === 0) return;
    const b = this._el.querySelector(`#b${n}-${this.index}`);
    if (b) b.classList.remove('revealed');
  }
  fastForwardTo(n) { for (let i = 1; i <= n; i++) this.revealBeat(i); }
}