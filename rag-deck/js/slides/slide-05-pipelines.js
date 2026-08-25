class Slide5 {
  constructor(index) {
    this.index = index;
    this.totalBeats = 2;
    const i = index;
    const el = document.createElement('div');
    el.className = 'slide v-center';
    el.style.cssText = 'padding:48px 72px 72px;';
    el.innerHTML = `
      <div class="slide-eyebrow">System Architecture</div>
      <h2 style="font-size:52px;margin:0 0 36px;letter-spacing:-.04em;">Two pipelines, one system</h2>

      <!-- Offline lane -->
      <div id="b1-${i}" class="beat" style="
        border:3px solid var(--ink);border-radius:10px;
        background:var(--cream);padding:28px 32px;
        box-shadow:7px 7px 0 rgba(0,0,0,.1);margin-bottom:20px;
      ">
        <div style="font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;color:var(--muted);margin-bottom:14px;">
          🗄  Offline · Ingestion — runs ahead of time
        </div>
        <div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap;">
          ${['Documents','Parse','Chunk','Embed','Vector Store'].map((s,idx) => `
            <span style="border:2px solid var(--ink);background:#fff;padding:8px 18px;border-radius:4px;font-weight:700;font-size:17px;">${s}</span>
            ${idx < 4 ? '<span style="color:var(--red);font-size:24px;font-weight:800;">→</span>' : ''}
          `).join('')}
        </div>
        <p style="margin:14px 0 0;font-size:17px;color:var(--muted);font-style:italic;">Like a librarian organizing shelves before anyone walks in.</p>
      </div>

      <!-- Online lane -->
      <div id="b2-${i}" class="beat" style="
        border:3px solid var(--ink);border-radius:10px;
        background:var(--softred);padding:28px 32px;
        box-shadow:7px 7px 0 rgba(0,0,0,.1);
      ">
        <div style="font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;color:var(--red);margin-bottom:14px;">
          ⚡ Online · Query Time — live, uses the index above
        </div>
        <div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap;">
          ${['User Query','Embed Query','Similarity Search','Top-K + Rerank','Augment Prompt','LLM','Cited Answer'].map((s,idx) => `
            <span style="border:2px solid var(--ink);background:#fff;padding:8px 18px;border-radius:4px;font-weight:700;font-size:16px;">${s}</span>
            ${idx < 6 ? '<span style="color:var(--red);font-size:24px;font-weight:800;">→</span>' : ''}
          `).join('')}
        </div>
        <p style="margin:14px 0 0;font-size:17px;color:var(--muted);font-style:italic;">Like the librarian helping you find the right book right now.</p>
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