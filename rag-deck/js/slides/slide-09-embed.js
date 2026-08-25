/**
 * Slide 9 — Embed
 *
 * Beat 0 (slide entry): Definition visible immediately.
 * Beat 1: Naive question
 * Beat 2: Why keyword search fails
 * Beat 3: Payoff — embedding (ghost → aha)
 * Beat 4: Example vector
 */
class Slide9 {
  constructor(index) {
    this.index = index;
    this.totalBeats = 4;
    const i = index;
    const el = document.createElement('div');
    el.className = 'slide';
    el.style.cssText = 'padding:48px 72px 72px;';
    el.innerHTML = `
      <div style="margin-bottom:28px;">
        <div class="slide-eyebrow">Offline Pipeline · Step 3 of 4</div>
        <h2 style="font-size:56px;margin:0 0 18px;letter-spacing:-.04em;">Embed</h2>
        <!-- Definition: large, prominent, shown FIRST -->
        <div style="
          padding:20px 28px;
          background:var(--cream);border:3px solid #000;
          box-shadow:5px 5px 0 #000;border-radius:6px;
          display:flex;align-items:flex-start;gap:18px;
        ">
          <div id="icon-def-${i}" style="width:56px;height:56px;flex-shrink:0;margin-top:2px;"></div>
          <div>
            <div style="font-size:13px;font-weight:800;text-transform:uppercase;letter-spacing:1.5px;color:#7a5c00;margin-bottom:6px;">What it does</div>
            <p style="font-size:22px;font-weight:700;color:var(--ink);margin:0;line-height:1.4;">
              Pass each chunk through an embedding model to produce a numeric vector — a list of numbers that encodes the <em>meaning</em> of that text, not just its words.
            </p>
          </div>
        </div>
      </div>

      <div id="b1-${i}" class="beat" style="
        border-left:6px solid var(--red);padding:18px 24px;
        background:var(--softred);border-radius:0 8px 8px 0;margin-bottom:20px;
      ">
        <div style="font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:1.5px;color:var(--red);margin-bottom:6px;">The naive approach</div>
        <p style="font-size:26px;color:var(--ink);font-weight:700;margin:0;line-height:1.3;">
          "Why not just match on keywords, like a normal search engine?"
        </p>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-bottom:18px;">
        <div id="b2-${i}" class="beat" style="background:var(--softred);border:3px solid #000;border-radius:8px;padding:22px 24px;box-shadow:5px 5px 0 rgba(0,0,0,.1);">
          <div style="display:flex;align-items:flex-start;gap:16px;">
            <div id="ico-why-${i}" style="width:56px;height:56px;flex-shrink:0;"></div>
            <div>
              <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1.2px;color:var(--red);margin-bottom:8px;">Why it fails</div>
              <p style="margin:0;font-size:17px;color:var(--ink);line-height:1.5;">
                Keyword matching misses meaning entirely. A user asking "how long do I have to return something?" and a chunk saying "Refunds are allowed within 30 days" share zero exact words — keyword search returns nothing, despite the perfect match.
              </p>
            </div>
          </div>
        </div>

        <div id="b3-${i}" class="beat" style="background:#fff;border:3px solid #000;border-radius:8px;padding:22px 24px;box-shadow:5px 5px 0 rgba(0,0,0,.1);">
          <div style="display:flex;align-items:flex-start;gap:16px;">
            <div id="ico-payoff-${i}" style="width:56px;height:56px;flex-shrink:0;"></div>
            <div>
              <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1.2px;color:#555;margin-bottom:8px;">How embedding fixes it</div>
              <p style="margin:0;font-size:17px;color:var(--ink);line-height:1.5;">
                The embedding model maps both the question and the answer into the same <strong>meaning space</strong>. Two sentences about refunds land near each other regardless of which words they use. Retrieval becomes a proximity problem, not a word-match problem.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div id="b4-${i}" class="beat">
        <div class="note-panel" style="display:flex;align-items:center;gap:18px;width:100%;">
          <div style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:var(--muted);white-space:nowrap;">e.g.</div>
          <div class="eg-box" style="font-size:15px;flex:1;">"Refunds are allowed within 30 days."</div>
          <div class="eg-arrow">→</div>
          <div class="eg-box accent" style="font-size:14px;flex:1;font-family:monospace;">[0.24, −0.81, 0.63, 0.17, −0.44…]</div>
        </div>
      </div>
    `;
    this._el = el;
  }
  getElement() { return this._el; }
  revealBeat(n) {
    if (n === 0) {
      Icons.render(`icon-def-${this.index}`, 'embed', {size:56});
      if (window.ghost) window.ghost.setState('curious');
      return;
    }
    const b = this._el.querySelector(`#b${n}-${this.index}`);
    if (b) b.classList.add('revealed');
    if (n === 2) Icons.render(`ico-why-${this.index}`,    'magnifying-glass', {size:56});
    if (n === 3) { Icons.render(`ico-payoff-${this.index}`, 'vector', {size:56}); if (window.ghost) window.ghost.setState('aha'); }
  }
  hideBeat(n) {
    if (n === 0) { if (window.ghost) window.ghost.setState('idle'); return; }
    const b = this._el.querySelector(`#b${n}-${this.index}`);
    if (b) b.classList.remove('revealed');
    if (n === 3 && window.ghost) window.ghost.setState('curious');
  }
  fastForwardTo(n) { for (let k = 0; k <= n; k++) this.revealBeat(k); }
}
