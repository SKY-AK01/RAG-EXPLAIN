class Slide21 {
  constructor(index) {
    this.index = index;
    const variants = [
      {name:'Naive RAG',            def:'One pass, no feedback loop.',                           fix:'The baseline — establishes the core pattern.'},
      {name:'Reranking RAG',        def:'Second precise scoring pass (cross-encoder).',           fix:'Fixes: vector similarity misses subtle relevance.'},
      {name:'Hybrid Search',        def:'Combines keyword + vector similarity.',                  fix:'Fixes: exact terms getting lost in semantic space.'},
      {name:'Agentic RAG',          def:'Model decides to search again or refine.',               fix:'Fixes: single-shot not enough for complex queries.'},
      {name:'Graph RAG',            def:'Retrieves from a knowledge graph.',                      fix:'Fixes: flat chunking severs entity relationships.'},
      {name:'Corrective RAG (CRAG)',def:'Evaluates whether retrieved chunks are relevant.',       fix:'Fixes: bad retrieval corrupting the final answer.'},
      {name:'Memory-Augmented',     def:'Retains information across sessions.',                   fix:'Fixes: losing conversational context between turns.'},
      {name:'Cache-Augmented',      def:'Skips live retrieval for repeated queries.',             fix:'Trades freshness for speed.'},
    ];
    this.totalBeats = variants.length + 1;
    const i = index;
    const el = document.createElement('div');
    el.className = 'slide';
    el.style.cssText = 'padding:44px 72px 72px;';
    el.innerHTML = `
      <div class="slide-eyebrow">Beyond the Basics</div>
      <h2 style="font-size:44px;margin:0 0 18px;letter-spacing:-.04em;">RAG Variants</h2>

      <div style="display:flex;flex-direction:column;gap:7px;">
        ${variants.map((v, idx) => `
          <div id="b${idx+1}-${i}" class="beat" style="
            display:grid;grid-template-columns:210px 1fr 1fr;gap:0;
            border:2px solid var(--ink);border-radius:6px;overflow:hidden;
            box-shadow:2px 2px 0 rgba(0,0,0,.08);
          ">
            <div style="padding:11px 16px;background:var(--cream);border-right:2px solid var(--ink);">
              <strong style="font-size:14px;color:var(--ink);">${v.name}</strong>
            </div>
            <div style="padding:11px 16px;background:#fff;border-right:1px dashed rgba(0,0,0,.2);">
              <p style="margin:0;font-size:13px;color:var(--muted);line-height:1.35;">${v.def}</p>
            </div>
            <div style="padding:11px 16px;background:#fff;">
              <p style="margin:0;font-size:13px;color:var(--muted);line-height:1.35;">${v.fix}</p>
            </div>
          </div>
        `).join('')}
      </div>

      <div id="b${variants.length+1}-${i}" class="beat" style="margin-top:14px;text-align:center;">
        <span class="scribble" style="font-size:20px;">Same core idea — retrieve before you answer — different trade-offs at each step.</span>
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