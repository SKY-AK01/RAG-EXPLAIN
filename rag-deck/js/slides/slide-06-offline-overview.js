class Slide6 {
  constructor(index) {
    this.index = index;
    this.totalBeats = 1;
    const i = index;
    const el = document.createElement('div');
    el.className = 'slide v-center';
    el.style.cssText = 'padding:48px 72px 72px;';
    el.innerHTML = `
      <div class="slide-eyebrow">Offline Pipeline</div>
      <h2 style="font-size:52px;margin:0 0 48px;letter-spacing:-.04em;">Four steps, runs once</h2>

      <div id="b1-${i}" class="beat">
        <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:0;align-items:stretch;">
          ${[
            {label:'Documents', sub:'Raw source files',      ico:'doc-stack', bg:'#fff'},
            {label:'Parse',     sub:'Extract clean text',    ico:'doc',       bg:'var(--cream)'},
            {label:'Chunk',     sub:'Split into pieces',     ico:'chunk',     bg:'#fff'},
            {label:'Embed',     sub:'Convert to vectors',    ico:'embed',     bg:'var(--cream)'},
            {label:'Store',     sub:'Save to vector DB',     ico:'database',  bg:'var(--softred)'},
          ].map((s, idx) => `
            <div style="display:flex;flex-direction:column;align-items:center;text-align:center;
              padding:36px 18px;border:2.5px solid var(--ink);background:${s.bg};
              ${idx === 0 ? 'border-radius:10px 0 0 10px;' : ''}
              ${idx === 4 ? 'border-radius:0 10px 10px 0;border-left:none;' : ''}
              ${idx > 0 && idx < 4 ? 'border-left:none;' : ''}
              box-shadow:${idx===4?'7px 7px 0 rgba(201,56,50,.2)':'none'};
              ${idx===4?'border-color:var(--red);':''}
            ">
              <div id="node-ico-${idx}-${i}" style="width:64px;height:64px;margin-bottom:16px;"></div>
              <div style="font-weight:800;font-size:20px;color:${idx===4?'var(--red)':'var(--ink)'};">${s.label}</div>
              <div style="font-size:14px;color:var(--muted);margin-top:6px;">${s.sub}</div>
            </div>
            ${idx < 4 ? `<div style="display:flex;align-items:center;justify-content:center;
              border-top:2.5px solid var(--ink);border-bottom:2.5px solid var(--ink);
              background:${s.bg};padding:0 4px;border-left:none;border-right:none;">
              <span style="color:var(--red);font-size:22px;font-weight:800;">→</span></div>` : ''}
          `).join('')}
        </div>
      </div>
    `;
    this._el = el;
    this._icos = ['doc-stack','doc','chunk','embed','database'];
  }
  getElement() { return this._el; }
  revealBeat(n) {
    if (n === 0) return;
    const b = this._el.querySelector(`#b${n}-${this.index}`);
    if (b) b.classList.add('revealed');
    this._icos.forEach((name, idx) => Icons.render(`node-ico-${idx}-${this.index}`, name, {size:64}));
  }
  hideBeat(n) {
    if (n === 0) return;
    const b = this._el.querySelector(`#b${n}-${this.index}`);
    if (b) b.classList.remove('revealed');
  }
  fastForwardTo(n) { for (let i = 1; i <= n; i++) this.revealBeat(i); }
}