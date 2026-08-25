/**
 * Slide 14 — Under the Hood: How the Vector Store finds things fast
 *
 * Reframed from "Step 4 of 4" to an "under the hood" explainer.
 * You don't manually build an index — the vector DB does it automatically
 * when you store vectors. This slide explains what it's doing internally
 * so the audience understands why retrieval is fast at scale.
 *
 * Beat 0: "What it does" definition — always visible
 * Beat 1: Naive question
 * Beat 2: Why brute-force fails at scale
 * Beat 3: What HNSW actually does (ghost → aha)
 * Beat 4: Example timing
 */
class Slide14 {
  constructor(index) {
    this.index = index;
    this.totalBeats = 4;
    const i = index;
    const el = document.createElement('div');
    el.className = 'slide';
    el.style.cssText = 'padding:48px 72px 72px;';
    el.innerHTML = `
      <div style="margin-bottom:28px;">
        <div class="slide-eyebrow">Under the Hood · Vector Store</div>
        <h2 style="font-size:56px;margin:0 0 18px;letter-spacing:-.04em;">How does search stay fast?</h2>
        <!-- Definition: large, prominent, always visible -->
        <div style="
          padding:20px 28px;
          background:var(--cream);border:3px solid #000;
          box-shadow:5px 5px 0 #000;border-radius:6px;
          display:flex;align-items:flex-start;gap:18px;
        ">
          <div id="icon-def-${i}" style="width:56px;height:56px;flex-shrink:0;margin-top:2px;"></div>
          <div>
            <div style="font-size:13px;font-weight:800;text-transform:uppercase;letter-spacing:1.5px;color:#7a5c00;margin-bottom:6px;">What the vector DB does automatically</div>
            <p style="font-size:22px;font-weight:700;color:var(--ink);margin:0;line-height:1.4;">
              When you store a vector, the database builds a search index internally — a data structure purpose-built for fast similarity search. You don't run this step manually. It happens as part of storing.
            </p>
          </div>
        </div>
      </div>

      <div id="b1-${i}" class="beat" style="
        border-left:6px solid var(--red);padding:18px 24px;
        background:var(--softred);border-radius:0 8px 8px 0;margin-bottom:20px;
      ">
        <div style="font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:1.5px;color:var(--red);margin-bottom:6px;">The obvious question</div>
        <p style="font-size:26px;color:var(--ink);font-weight:700;margin:0;line-height:1.3;">
          "Why not just compare the query to every stored vector one by one?"
        </p>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-bottom:18px;">
        <div id="b2-${i}" class="beat" style="background:var(--softred);border:3px solid #000;border-radius:8px;padding:22px 24px;box-shadow:5px 5px 0 rgba(0,0,0,.1);">
          <div style="display:flex;align-items:flex-start;gap:16px;">
            <div id="ico-why-${i}" style="width:56px;height:56px;flex-shrink:0;"></div>
            <div>
              <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1.2px;color:var(--red);margin-bottom:8px;">Why brute-force fails at scale</div>
              <p style="margin:0;font-size:17px;color:var(--ink);line-height:1.5;">
                Fine at a few thousand vectors. At millions of chunks — a realistic production system — comparing every vector one by one is far too slow. You'd wait seconds, not milliseconds.
              </p>
            </div>
          </div>
        </div>

        <div id="b3-${i}" class="beat" style="background:#fff;border:3px solid #000;border-radius:8px;padding:22px 24px;box-shadow:5px 5px 0 rgba(0,0,0,.1);">
          <div style="display:flex;align-items:flex-start;gap:16px;">
            <div id="ico-payoff-${i}" style="width:56px;height:56px;flex-shrink:0;"></div>
            <div>
              <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1.2px;color:#555;margin-bottom:8px;">What HNSW does instead</div>
              <p style="margin:0;font-size:17px;color:var(--ink);line-height:1.5;">
                Organizes vectors into a navigable graph of clusters. A search hops between nearby clusters rather than scanning everything — finds the closest vectors in milliseconds regardless of how many are stored.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div id="b4-${i}" class="beat">
        <div class="note-panel" style="display:flex;align-items:center;gap:18px;width:100%;">
          <div style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:var(--muted);white-space:nowrap;">e.g.</div>
          <div class="eg-box" style="font-size:15px;flex:1;">Query vector [0.21, −0.77, 0.61…] against 10M stored vectors</div>
          <div class="eg-arrow">→</div>
          <div class="eg-box accent" style="font-size:15px;flex:1;">Top match: "Refunds within 30 days." (~2 ms)</div>
        </div>
      </div>
    `;
    this._el = el;
  }
  getElement() { return this._el; }
  revealBeat(n) {
    if (n === 0) {
      Icons.render(`icon-def-${this.index}`, 'database', {size:56});
      if (window.ghost) window.ghost.setState('curious');
      return;
    }
    const b = this._el.querySelector(`#b${n}-${this.index}`);
    if (b) b.classList.add('revealed');
    if (n === 2) Icons.render(`ico-why-${this.index}`,    'search', {size:56});
    if (n === 3) { Icons.render(`ico-payoff-${this.index}`, 'index', {size:56}); if (window.ghost) window.ghost.setState('aha'); }
  }
  hideBeat(n) {
    if (n === 0) { if (window.ghost) window.ghost.setState('idle'); return; }
    const b = this._el.querySelector(`#b${n}-${this.index}`);
    if (b) b.classList.remove('revealed');
    if (n === 3 && window.ghost) window.ghost.setState('curious');
  }
  fastForwardTo(n) { for (let k = 0; k <= n; k++) this.revealBeat(k); }
}
