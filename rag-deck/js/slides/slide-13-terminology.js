class Slide13 {
  constructor(index) {
    this.index = index;
    const terms = [
      {term:'Vector / Embedding', def:'Numeric representation of data — a list of numbers that encode meaning.'},
      {term:'Point',              def:'A single stored vector with an ID.'},
      {term:'Record',             def:'Vector + metadata + ID — the full stored unit.'},
      {term:'Collection',         def:'Like a table in SQL — a named group of records.'},
      {term:'Index',              def:'Special data structure (e.g. HNSW) that makes similarity search fast.'},
      {term:'Metadata',           def:'Extra info attached to each record — used for filtering (date, source, permission level).'},
    ];
    this.totalBeats = terms.length;
    const i = index;
    const el = document.createElement('div');
    el.className = 'slide';
    el.style.cssText = 'padding:48px 72px 72px;';
    el.innerHTML = `
      <div class="slide-eyebrow">Vector Database Block</div>
      <h2 style="font-size:46px;margin:0 0 24px;letter-spacing:-.04em;">Vector DB Terminology</h2>
      <div style="display:flex;flex-direction:column;gap:10px;">
        ${terms.map((t, idx) => `
          <div id="b${idx+1}-${i}" class="beat" style="
            display:grid;grid-template-columns:230px 1fr;gap:0;
            border:2.5px solid var(--ink);border-radius:6px;overflow:hidden;
            box-shadow:3px 3px 0 rgba(0,0,0,.08);
          ">
            <div style="padding:13px 18px;background:var(--cream);border-right:2.5px solid var(--ink);">
              <strong style="font-size:16px;color:var(--ink);">${t.term}</strong>
            </div>
            <div style="padding:13px 20px;background:#fff;">
              <p style="margin:0;font-size:16px;color:var(--muted);">${t.def}</p>
            </div>
          </div>
        `).join('')}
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