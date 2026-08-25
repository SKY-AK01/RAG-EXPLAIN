class Slide19 {
  constructor(index) {
    this.index = index;
    this.totalBeats = 5;
    const i = index;
    const el = document.createElement('div');
    el.className = 'slide';
    el.style.cssText = 'padding:48px 72px 72px;';
    el.innerHTML = `
      <div style="margin-bottom:24px;">
        <div class="slide-eyebrow">Online Pipeline · Step 5</div>
        <h2 style="font-size:52px;margin:0;letter-spacing:-.04em;">Generation</h2>
      </div>

      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-bottom:18px;">

        <div id="b1-${i}" class="beat" style="
          padding:26px;border:2.5px solid var(--ink);border-radius:10px;
          background:#fff;box-shadow:5px 5px 0 rgba(0,0,0,.1);
        ">
          <div id="ico-llm-${i}" style="width:64px;height:64px;margin:0 0 14px;"></div>
          <strong style="font-size:19px;display:block;margin-bottom:8px;">LLM Reasoning</strong>
          <p style="margin:0;font-size:16px;color:var(--muted);line-height:1.5;">Constrained to reason using only the supplied context. It cannot reach into training memory — if the answer isn't in the prompt, it must say so.</p>
        </div>

        <div id="b2-${i}" class="beat" style="
          padding:26px;border:2.5px solid var(--ink);border-radius:10px;
          background:var(--cream);box-shadow:5px 5px 0 rgba(0,0,0,.1);
        ">
          <div id="ico-draft-${i}" style="width:64px;height:64px;margin:0 0 14px;"></div>
          <strong style="font-size:19px;display:block;margin-bottom:8px;">Draft Answer</strong>
          <p style="margin:0;font-size:16px;color:var(--muted);line-height:1.5;">Extracts relevant facts from the context chunks and synthesizes a direct response. The draft is built from evidence, not from pattern-matching on training data.</p>
        </div>

        <div id="b3-${i}" class="beat" style="
          padding:26px;border:3px solid var(--red);border-radius:10px;
          background:var(--softred);box-shadow:7px 7px 0 rgba(201,56,50,.2);
        ">
          <div id="ico-cited-${i}" style="width:64px;height:64px;margin:0 0 14px;"></div>
          <strong style="font-size:19px;display:block;margin-bottom:8px;color:var(--red);">Cited Response</strong>
          <p style="margin:0 0 10px;font-size:16px;color:var(--ink);line-height:1.5;">Source references are attached back to the original chunks — creating a verifiable link between the answer and the raw data.</p>
          <div style="padding:8px 12px;background:#fff;border:2px solid var(--red);border-radius:4px;font-size:15px;font-weight:700;color:var(--ink);">
            "Enterprise plans get 45 days."<br>
            <span style="color:var(--red);">[Source: Refund Policy] ✓</span>
          </div>
        </div>

      </div>

      <!-- Beat 4: callback question — why not just answer freely? -->
      <div id="b4-${i}" class="beat" style="
        border-left:6px solid var(--red);padding:18px 24px;
        background:var(--softred);border-radius:0 8px 8px 0;margin-bottom:16px;
      ">
        <div style="font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:1.5px;color:var(--red);margin-bottom:6px;">The callback</div>
        <p style="font-size:20px;color:var(--ink);font-weight:700;margin:0;line-height:1.3;">
          "Why not just let the model answer freely, without the constraint?"
        </p>
      </div>

      <!-- Beat 5: the answer to that question -->
      <div id="b5-${i}" class="beat" style="
        padding:18px 24px;background:var(--cream);border:2.5px solid var(--ink);
        border-radius:8px;box-shadow:5px 5px 0 rgba(0,0,0,.1);
      ">
        <p style="margin:0;font-size:17px;color:var(--ink);line-height:1.55;">
          Unconstrained generation falls back to training memory the moment the question touches anything the model "knows." That's the exact failure from Slide 3 — fluent, confident, and potentially wrong. The constraint isn't a limitation. It's the whole point.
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
    if (n === 1) { Icons.render(`ico-llm-${this.index}`,   'brain', {size:64}); if (window.ghost) window.ghost.setState('worried'); }
    if (n === 2)   Icons.render(`ico-draft-${this.index}`, 'doc',   {size:64});
    if (n === 3) { Icons.render(`ico-cited-${this.index}`, 'check', {size:64}); if (window.ghost) window.ghost.setState('aha'); }
  }
  hideBeat(n) {
    if (n === 0) return;
    const b = this._el.querySelector(`#b${n}-${this.index}`);
    if (b) b.classList.remove('revealed');
    if (n === 3 && window.ghost) window.ghost.setState('worried');
    if (n === 1 && window.ghost) window.ghost.setState('idle');
  }
  fastForwardTo(n) { for (let i = 1; i <= n; i++) this.revealBeat(i); }
}
