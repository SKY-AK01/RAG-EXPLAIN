class Slide18 {
  constructor(index) {
    this.index = index;
    this.totalBeats = 5;
    const i = index;
    const el = document.createElement('div');
    el.className = 'slide';
    el.style.cssText = 'padding:48px 72px 72px;';
    el.innerHTML = `
      <div style="margin-bottom:24px;">
        <div class="slide-eyebrow">Online Pipeline · Step 4</div>
        <h2 style="font-size:52px;margin:0;letter-spacing:-.04em;">Augmentation — building the prompt</h2>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:32px;">

        <!-- Left: three component reveals + note -->
        <div style="display:flex;flex-direction:column;gap:14px;">

          <div id="b1-${i}" class="beat" style="
            padding:20px 22px;border:2.5px solid var(--ink);border-radius:8px;
            background:#fff;box-shadow:5px 5px 0 rgba(0,0,0,.1);
            border-left:6px solid #aaa;
          ">
            <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#777;margin-bottom:6px;">1. Instructions (System)</div>
            <p style="margin:0 0 6px;font-size:17px;color:var(--ink);font-weight:700;">"Answer only using the context below. Cite the source."</p>
            <p style="margin:0;font-size:15px;color:var(--muted);">Without this, the model may fall back on training memory the moment the context runs out — the exact hallucination problem we're trying to fix.</p>
          </div>

          <div id="b2-${i}" class="beat" style="
            padding:20px 22px;border:2.5px solid var(--ink);border-radius:8px;
            background:var(--cream);box-shadow:5px 5px 0 rgba(0,0,0,.1);
            border-left:6px solid var(--ink);
          ">
            <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#7a5c00;margin-bottom:6px;">2. Context (Retrieved chunks)</div>
            <p style="margin:0 0 6px;font-size:17px;color:var(--ink);font-weight:700;">Top reranked chunks, pasted exactly as retrieved.</p>
            <p style="margin:0;font-size:15px;color:var(--muted);">A few highly relevant chunks presented clearly outperform a long list with the right answer buried among irrelevant ones. Order and cleanliness matter.</p>
          </div>

          <div id="b3-${i}" class="beat" style="
            padding:20px 22px;border:2.5px solid var(--ink);border-radius:8px;
            background:var(--softred);box-shadow:5px 5px 0 rgba(0,0,0,.1);
            border-left:6px solid var(--red);
          ">
            <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:var(--red);margin-bottom:6px;">3. Question (User)</div>
            <p style="margin:0 0 6px;font-size:17px;color:var(--ink);font-weight:700;">The user's actual query — placed last.</p>
            <p style="margin:0;font-size:15px;color:var(--muted);">Placing it last means it's the most recent thing the model reads before it generates — "answer this question, using that evidence above."</p>
          </div>

          <div id="b5-${i}" class="beat" style="
            padding:14px 18px;border:1.5px dashed rgba(0,0,0,.2);border-radius:6px;
            background:rgba(255,255,255,.6);
          ">
            <p style="margin:0;font-size:14px;color:var(--muted);line-height:1.5;">
              <strong style="color:var(--ink);">This is augmentation.</strong> The model's "open book" — the evidence it is allowed to reason from. RAG's quality ceiling is set here: the model can only be as good as what you hand it.
            </p>
          </div>

        </div>

        <!-- Right: assembled prompt preview -->
        <div id="b4-${i}" class="beat" style="
          padding:28px;border:2.5px solid var(--ink);border-radius:10px;
          background:#fff;box-shadow:7px 7px 0 rgba(0,0,0,.1);
          font-family:monospace;font-size:15px;line-height:1.7;
          display:flex;flex-direction:column;gap:12px;
        ">
          <div style="font-size:11px;font-weight:700;font-family:'Manrope',sans-serif;text-transform:uppercase;letter-spacing:1px;color:var(--muted);margin-bottom:4px;">Assembled prompt</div>
          <div style="padding:10px 14px;background:#f5f5f5;border-radius:4px;border-left:3px solid #aaa;">
            <span style="color:#777;">[System]</span> Answer using only the context below. Cite your source.
          </div>
          <div style="padding:10px 14px;background:#fffbee;border-radius:4px;border-left:3px solid var(--ink);">
            <span style="color:#7a5c00;">[Context]</span> "Refunds are allowed within 30 days. Enterprise plans get 45 days." — Source: Refund Policy v3
          </div>
          <div style="padding:10px 14px;background:var(--softred);border-radius:4px;border-left:3px solid var(--red);">
            <span style="color:var(--red);">[User]</span> What is our enterprise refund window?
          </div>
          <div style="margin-top:8px;padding:12px 14px;background:var(--cream);border-radius:4px;border:2px solid var(--ink);">
            <div style="font-size:11px;font-weight:700;font-family:'Manrope',sans-serif;text-transform:uppercase;letter-spacing:1px;color:#7a5c00;margin-bottom:4px;">Model sees exactly this</div>
            <span style="color:var(--ink);font-size:14px;">Three sections, in order. The grounding is visible. The question is last. No ambiguity about what to answer or what to use.</span>
          </div>
        </div>

      </div>
    `;
    this._el = el;
  }
  getElement() { return this._el; }
  revealBeat(n) {
    if (n === 0) return;
    // b5 is beat index 5 but rendered after b3 — reveal it after b4
    const id = n === 5 ? `b5-${this.index}` : `b${n}-${this.index}`;
    const b = this._el.querySelector(`#${id}`);
    if (b) b.classList.add('revealed');
  }
  hideBeat(n) {
    if (n === 0) return;
    const id = n === 5 ? `b5-${this.index}` : `b${n}-${this.index}`;
    const b = this._el.querySelector(`#${id}`);
    if (b) b.classList.remove('revealed');
  }
  fastForwardTo(n) { for (let i = 1; i <= n; i++) this.revealBeat(i); }
}
