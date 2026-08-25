class Slide15 {
  constructor(index) {
    this.index = index;
    this.totalBeats = 1;
    const i = index;
    const el = document.createElement('div');
    el.className = 'slide v-center';
    el.style.cssText = 'padding:48px 72px 72px;';
    el.innerHTML = `
      <div class="slide-eyebrow">Online Pipeline</div>
      <h2 style="font-size:52px;margin:0 0 48px;letter-spacing:-.04em;">Five steps, runs live</h2>

      <div id="b1-${i}" class="beat">
        <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:0;align-items:stretch;">
          ${[
            {label:'User Query',       sub:'The question',        ico:'chat',     bg:'#fff'},
            {label:'Embed Query',      sub:'Convert to vector',   ico:'embed',    bg:'var(--cream)'},
            {label:'Similarity Search',sub:'Find closest chunks', ico:'search',   bg:'#fff'},
            {label:'Rerank',           sub:'Pick the best',       ico:'rerank',   bg:'var(--cream)'},
            {label:'Augment',          sub:'Build the prompt',    ico:'prompt',   bg:'#fff'},
            {label:'LLM',              sub:'Generate answer',     ico:'brain',    bg:'var(--cream)'},
            {label:'Cited Answer',     sub:'Grounded response',   ico:'check',    bg:'var(--softred)'},
          ].map((s, idx) => `
            <div style="display:flex;flex-direction:column;align-items:center;text-align:center;
              padding:28px 10px;border:2.5px solid var(--ink);background:${s.bg};
              ${idx === 0 ? 'border-radius:10px 0 0 10px;' : ''}
              ${idx === 6 ? 'border-radius:0 10px 10px 0;border-left:none;border-color:var(--red);' : ''}
              ${idx > 0 && idx < 6 ? 'border-left:none;' : ''}
              box-shadow:${idx===6?'7px 7px 0 rgba(201,56,50,.2)':'none'};
            ">
              <div id="online-ico-${idx}-${i}" style="width:52px;height:52px;margin-bottom:12px;"></div>
              <div style="font-weight:800;font-size:15px;color:${idx===6?'var(--red)':'var(--ink)'};">${s.label}</div>
              <div style="font-size:12px;color:var(--muted);margin-top:4px;">${s.sub}</div>
            </div>
            ${idx < 6 ? `<div style="display:flex;align-items:center;justify-content:center;
              border-top:2.5px solid var(--ink);border-bottom:2.5px solid var(--ink);
              background:${s.bg};padding:0 2px;border-left:none;border-right:none;">
              <span style="color:var(--red);font-size:18px;font-weight:800;">→</span></div>` : ''}
          `).join('')}
        </div>
      </div>
    `;
    this._el = el;
    this._icos = ['chat','embed','search','rerank','prompt','brain','check'];
  }
  getElement() { return this._el; }
  revealBeat(n) {
    if (n === 0) return;
    const b = this._el.querySelector(`#b${n}-${this.index}`);
    if (b) b.classList.add('revealed');
    this._icos.forEach((name, idx) => Icons.render(`online-ico-${idx}-${this.index}`, name, {size:52}));
  }
  hideBeat(n) {
    if (n === 0) return;
    const b = this._el.querySelector(`#b${n}-${this.index}`);
    if (b) b.classList.remove('revealed');
  }
  fastForwardTo(n) { for (let i = 1; i <= n; i++) this.revealBeat(i); }
}