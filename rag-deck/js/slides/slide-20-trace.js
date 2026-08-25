/**
 * Slide 20 — End-to-End Trace
 * "What is our enterprise refund window?"
 *
 * Layout: 7 stage cards revealed one per click, flowing across two rows.
 * Ghost in "pointing" state from beat 1 through beat 7.
 * A breadcrumb strip fills in as each stage completes (design plan §Slide 20).
 *
 * Row 1 (4 cards, offline stages):  Doc → Embed → Index  +  Query
 * Row 2 (3 cards, online stages):   Search → Rerank → Prompt → Answer
 * Final card (#7) has accent styling as the payoff.
 */
class Slide20 {
  constructor(index) {
    this.index      = index;
    this.totalBeats = 7;

    const i = index;
    const el = document.createElement('div');
    el.className = 'slide';
    el.style.cssText = 'padding: 48px 72px 72px;';

    el.innerHTML = `
      <!-- Header -->
      <div style="margin-bottom:28px;">
        <div class="slide-eyebrow">End-to-End Trace</div>
        <h2 style="font-size:38px; margin:0; letter-spacing:-.03em;">
          "What is our enterprise refund window?"
        </h2>
      </div>

      <!-- Breadcrumb strip -->
      <div id="crumb-${i}" style="
        display: flex; gap: 8px; align-items: center;
        margin-bottom: 32px;
        height: 8px;
      ">
        ${[1,2,3,4,5,6,7].map(n => `
          <div id="crumb-pip-${n}-${i}" style="
            flex:1; height:6px; border-radius:3px;
            background: #e0d8cc;
            transition: background .3s ease;
          "></div>
          ${n < 7 ? `<div style="width:4px; height:4px; border-radius:50%; background:#ccc;"></div>` : ''}
        `).join('')}
      </div>

      <!-- Stage cards: Row 1 — 4 across (offline half + query) -->
      <div style="display:grid; grid-template-columns:repeat(4,1fr); gap:18px; margin-bottom:18px;">

        <!-- Beat 1: Document ingested (offline) -->
        <div id="b1-${i}" class="beat">
          <div style="
            background:var(--cream); border:2px solid var(--ink);
            border-radius:8px; padding:20px 18px;
            box-shadow:5px 5px 0 rgba(0,0,0,.1);
            display:flex; flex-direction:column; align-items:center; text-align:center; gap:12px;
            height:100%;
          ">
            <div id="icon-b1-${i}" style="width:64px;height:64px;"></div>
            <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:var(--muted);">Step 1 · Offline</div>
            <div style="font-weight:700;font-size:17px;color:var(--ink);line-height:1.2;">Document<br>Ingested</div>
            <div class="eg-box" style="font-size:12px;width:100%;">
              "Refunds are allowed within 30 days.<br>Enterprise plans get 45 days."
            </div>
          </div>
        </div>

        <!-- Beat 2: Query embedded -->
        <div id="b2-${i}" class="beat">
          <div style="
            background:#fff; border:2px solid var(--ink);
            border-radius:8px; padding:20px 18px;
            box-shadow:5px 5px 0 rgba(0,0,0,.1);
            display:flex; flex-direction:column; align-items:center; text-align:center; gap:12px;
            height:100%;
          ">
            <div id="icon-b2-${i}" style="width:64px;height:64px;"></div>
            <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:var(--muted);">Step 2 · Online</div>
            <div style="font-weight:700;font-size:17px;color:var(--ink);line-height:1.2;">Query<br>Embedded</div>
            <div class="eg-box accent" style="font-size:12px;width:100%;">
              [0.21, −0.77, 0.61…]
            </div>
          </div>
        </div>

        <!-- Beat 3: Similarity search -->
        <div id="b3-${i}" class="beat">
          <div style="
            background:#fff; border:2px solid var(--ink);
            border-radius:8px; padding:20px 18px;
            box-shadow:5px 5px 0 rgba(0,0,0,.1);
            display:flex; flex-direction:column; align-items:center; text-align:center; gap:12px;
            height:100%;
          ">
            <div id="icon-b3-${i}" style="width:64px;height:64px;"></div>
            <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:var(--muted);">Step 3 · Online</div>
            <div style="font-weight:700;font-size:17px;color:var(--ink);line-height:1.2;">Similarity<br>Search → Top-K</div>
            <div class="eg-box" style="font-size:12px;width:100%;">20 candidate chunks retrieved</div>
          </div>
        </div>

        <!-- Beat 4: Reranked -->
        <div id="b4-${i}" class="beat">
          <div style="
            background:#fff; border:2px solid var(--ink);
            border-radius:8px; padding:20px 18px;
            box-shadow:5px 5px 0 rgba(0,0,0,.1);
            display:flex; flex-direction:column; align-items:center; text-align:center; gap:12px;
            height:100%;
          ">
            <div id="icon-b4-${i}" style="width:64px;height:64px;"></div>
            <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:var(--muted);">Step 4 · Online</div>
            <div style="font-weight:700;font-size:17px;color:var(--ink);line-height:1.2;">Reranked<br>→ Best 3 Chunks</div>
            <div class="eg-box" style="font-size:12px;width:100%;">Cross-encoder narrows to top 3</div>
          </div>
        </div>

      </div>

      <!-- Stage cards: Row 2 — 3 across + final answer full-width -->
      <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:18px;">

        <!-- Beat 5: Prompt assembled -->
        <div id="b5-${i}" class="beat">
          <div style="
            background:var(--cream); border:2px solid var(--ink);
            border-radius:8px; padding:20px 18px;
            box-shadow:5px 5px 0 rgba(0,0,0,.1);
            display:flex; flex-direction:column; align-items:center; text-align:center; gap:12px;
          ">
            <div id="icon-b5-${i}" style="width:64px;height:64px;"></div>
            <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:var(--muted);">Step 5 · Augment</div>
            <div style="font-weight:700;font-size:17px;color:var(--ink);line-height:1.2;">Prompt Assembled</div>
            <div class="eg-box" style="font-size:12px;width:100%;text-align:left;">
              [System] Answer using only context…<br>
              [Context] Enterprise plans get 45 days…<br>
              [User] What is our enterprise refund…
            </div>
          </div>
        </div>

        <!-- Beat 6: LLM generates -->
        <div id="b6-${i}" class="beat">
          <div style="
            background:#fff; border:2px solid var(--ink);
            border-radius:8px; padding:20px 18px;
            box-shadow:5px 5px 0 rgba(0,0,0,.1);
            display:flex; flex-direction:column; align-items:center; text-align:center; gap:12px;
          ">
            <div id="icon-b6-${i}" style="width:64px;height:64px;"></div>
            <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:var(--muted);">Step 6 · Generate</div>
            <div style="font-weight:700;font-size:17px;color:var(--ink);line-height:1.2;">LLM Reasons<br>from Evidence</div>
            <div class="eg-box" style="font-size:12px;width:100%;">
              Constrained to context — no hallucination
            </div>
          </div>
        </div>

        <!-- Beat 7: Cited answer — PAYOFF -->
        <div id="b7-${i}" class="beat">
          <div style="
            background:var(--softred); border:3px solid var(--red);
            border-radius:8px; padding:20px 18px;
            box-shadow:6px 6px 0 rgba(201,56,50,.25);
            display:flex; flex-direction:column; align-items:center; text-align:center; gap:12px;
          ">
            <div id="icon-b7-${i}" style="width:64px;height:64px;"></div>
            <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:var(--red);">Final Answer · Grounded ✓</div>
            <div style="font-weight:800;font-size:17px;color:var(--ink);line-height:1.3;">
              "Enterprise plans get 45 days."<br>
              <span style="font-size:13px;color:var(--red);font-weight:700;">[Source: Refund Policy]</span>
            </div>
          </div>
        </div>

      </div>
    `;

    this._el = el;

    // Map each beat → icon name + draw colour
    this._icons = [
      null,                                           // beat 0 (unused)
      { name: 'doc-stack', stroke: '#1b1916' },       // beat 1
      { name: 'vector',    stroke: '#c93832' },       // beat 2
      { name: 'search',    stroke: '#1b1916' },       // beat 3
      { name: 'rerank',    stroke: '#1b1916' },       // beat 4
      { name: 'prompt',    stroke: '#1b1916' },       // beat 5
      { name: 'brain',     stroke: '#1b1916' },       // beat 6
      { name: 'check',     stroke: '#c93832' },       // beat 7
    ];
  }

  getElement() { return this._el; }

  revealBeat(n) {
    if (n === 0) { if (window.ghost) window.ghost.setState('pointing'); return; }

    // Show card
    const card = this._el.querySelector(`#b${n}-${this.index}`);
    if (card) card.classList.add('revealed');

    // Load icon
    const ico = this._icons[n];
    if (ico) Icons.render(`icon-b${n}-${this.index}`, ico.name, { size: 64 });

    // Fill breadcrumb pip
    const pip = this._el.querySelector(`#crumb-pip-${n}-${this.index}`);
    if (pip) pip.style.background = 'var(--red)';

    // Ghost reacts on final payoff
    if (n === 7 && window.ghost) window.ghost.setState('aha');
    else if (n >= 1 && window.ghost) window.ghost.setState('pointing');
  }

  hideBeat(n) {
    if (n === 0) { if (window.ghost) window.ghost.setState('idle'); return; }
    const card = this._el.querySelector(`#b${n}-${this.index}`);
    if (card) card.classList.remove('revealed');
    const pip = this._el.querySelector(`#crumb-pip-${n}-${this.index}`);
    if (pip) pip.style.background = '#e0d8cc';
    if (n === 7 && window.ghost) window.ghost.setState('pointing');
    if (n === 1 && window.ghost) window.ghost.setState('idle');
  }

  fastForwardTo(n) {
    if (n > 0 && window.ghost) window.ghost.setState('pointing');
    for (let i = 1; i <= n; i++) this.revealBeat(i);
  }
}