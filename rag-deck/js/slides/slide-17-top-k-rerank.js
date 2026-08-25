class Slide17 {
  constructor(index) {
    this.index = index;
    this.totalBeats = 3;
    const i = index;
    const el = document.createElement('div');
    el.className = 'slide v-center';
    el.style.cssText = 'padding:48px 72px 72px;';
    el.innerHTML = `
      <div class="slide-eyebrow">Online Pipeline · Step 3</div>
      <h2 style="font-size:52px;margin:0 0 36px;letter-spacing:-.04em;">Top-K and Reranking</h2>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:32px;margin-bottom:28px;">
        <div id="b1-${i}" class="beat" style="
          padding:32px;border:2.5px solid var(--ink);border-radius:10px;
          background:var(--cream);box-shadow:7px 7px 0 rgba(0,0,0,.1);
        ">
          <div style="display:flex;align-items:center;gap:16px;margin-bottom:16px;">
            <div id="ico-topk-${i}" style="width:64px;height:64px;flex-shrink:0;"></div>
            <div>
              <div style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:var(--muted);">Bi-encoder</div>
              <h3 style="margin:4px 0 0;font-size:24px;">Top-K Retrieval</h3>
            </div>
          </div>
          <p style="margin:0;font-size:18px;color:var(--muted);line-height:1.5;">
            Pulls back a broad shortlist (~20 candidates) — casting a wide net quickly.
          </p>
          <div class="note-panel" style="margin-top:14px;">
            <p style="font-size:16px;"><em>Limitation:</em> Embeds query and document <strong>separately</strong> — never reads them together, so subtle relevance is lost.</p>
          </div>
        </div>

        <div id="b2-${i}" class="beat" style="
          padding:32px;border:3px solid var(--red);border-radius:10px;
          background:var(--softred);box-shadow:7px 7px 0 rgba(201,56,50,.2);
        ">
          <div style="display:flex;align-items:center;gap:16px;margin-bottom:16px;">
            <div id="ico-rerank-${i}" style="width:64px;height:64px;flex-shrink:0;"></div>
            <div>
              <div style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:var(--red);">Cross-encoder</div>
              <h3 style="margin:4px 0 0;font-size:24px;">Reranker</h3>
            </div>
          </div>
          <p style="margin:0;font-size:18px;color:var(--ink);line-height:1.5;">
            Reads the query and each Top-K chunk <strong>together</strong>, rescoring and narrowing down to the best 3–5.
          </p>
        </div>
      </div>

      <div id="b3-${i}" class="beat" style="
        padding:18px 26px;background:var(--cream);border:2px solid var(--ink);
        border-radius:8px;display:grid;grid-template-columns:1fr auto 1fr;gap:18px;align-items:center;
        box-shadow:5px 5px 0 rgba(0,0,0,.1);
      ">
        <div style="font-size:18px;"><strong>Retriever</strong> — quickly finds candidates that <em>might</em> have the answer</div>
        <div style="color:var(--red);font-size:24px;font-weight:800;">vs</div>
        <div style="font-size:18px;"><strong>Reranker</strong> — closely reads those candidates and picks the best ones</div>
      </div>
    `;
    this._el = el;
  }
  getElement() { return this._el; }
  revealBeat(n) {
    if (n === 0) return;
    const b = this._el.querySelector(`#b${n}-${this.index}`);
    if (b) b.classList.add('revealed');
    if (n === 1) Icons.render(`ico-topk-${this.index}`,   'search', {size:64});
    if (n === 2) Icons.render(`ico-rerank-${this.index}`, 'rerank', {size:64});
    if (n === 3 && window.ghost) window.ghost.setState('pointing');
  }
  hideBeat(n) {
    if (n === 0) return;
    const b = this._el.querySelector(`#b${n}-${this.index}`);
    if (b) b.classList.remove('revealed');
    if (n === 3 && window.ghost) window.ghost.setState('idle');
  }
  fastForwardTo(n) { for (let i = 1; i <= n; i++) this.revealBeat(i); }
}