/**
 * Slide 8 — Chunk
 *
 * Beat 0 (slide entry): Definition visible immediately.
 * Beat 1: Naive question
 * Beat 2: Why it fails
 * Beat 3: Payoff (ghost → aha)
 * Beat 4: Example
 * Beat 5: Trade-off note
 */
class Slide8 {
  constructor(index) {
    this.index = index;
    this.totalBeats = 5;
    const i = index;
    const el = document.createElement('div');
    el.className = 'slide';
    el.style.cssText = 'padding:48px 72px 72px;';
    el.innerHTML = `
      <div style="margin-bottom:28px;">
        <div class="slide-eyebrow">Offline Pipeline · Step 2 of 4</div>
        <h2 style="font-size:56px;margin:0 0 18px;letter-spacing:-.04em;">Chunk</h2>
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
              Split parsed text into focused, overlapping pieces — each piece represents one clear idea — so they can be embedded and retrieved individually, with precision.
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
          "Why not just embed the whole document as one unit?"
        </p>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-bottom:18px;">
        <div id="b2-${i}" class="beat" style="background:var(--softred);border:3px solid #000;border-radius:8px;padding:22px 24px;box-shadow:5px 5px 0 rgba(0,0,0,.1);">
          <div style="display:flex;align-items:flex-start;gap:16px;">
            <div id="ico-why-${i}" style="width:56px;height:56px;flex-shrink:0;"></div>
            <div>
              <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1.2px;color:var(--red);margin-bottom:8px;">Why it fails</div>
              <p style="margin:0;font-size:17px;color:var(--ink);line-height:1.5;">
                One document covers many topics — its embedding collapses into one vague, blended vector. When a query comes in, there's no way to match against any specific idea inside it. Retrieval misses.
              </p>
            </div>
          </div>
        </div>

        <div id="b3-${i}" class="beat" style="background:#fff;border:3px solid #000;border-radius:8px;padding:22px 24px;box-shadow:5px 5px 0 rgba(0,0,0,.1);">
          <div style="display:flex;align-items:flex-start;gap:16px;">
            <div id="ico-payoff-${i}" style="width:56px;height:56px;flex-shrink:0;"></div>
            <div>
              <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1.2px;color:#555;margin-bottom:8px;">How chunking fixes it</div>
              <p style="margin:0;font-size:17px;color:var(--ink);line-height:1.5;">
                Each chunk holds one idea. A query about refund windows matches the refund chunk specifically — not the whole policy mixed together. Slight overlap between chunks means no meaning gets cut apart at a boundary.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div id="b4-${i}" class="beat" style="margin-bottom:16px;">
        <div class="note-panel" style="display:flex;align-items:center;gap:18px;width:100%;">
          <div style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:var(--muted);white-space:nowrap;">e.g.</div>
          <div class="eg-box" style="font-size:14px;flex:1;">"Refunds within 30 days. Enterprise: 45 days. Chargebacks separate."</div>
          <div class="eg-arrow">→</div>
          <div class="eg-box accent" style="font-size:14px;flex:1;">Chunk 1: "Refunds within 30 days."<br>Chunk 2: "Enterprise plans: 45 days."</div>
        </div>
      </div>

      <div id="b5-${i}" class="beat" style="
        padding:14px 22px;border:1.5px dashed rgba(0,0,0,.3);border-radius:8px;
        background:rgba(255,255,255,.7);display:flex;align-items:center;gap:20px;
      ">
        <div style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:var(--muted);white-space:nowrap;">Trade-off</div>
        <div style="display:flex;gap:10px;align-items:center;flex:1;flex-wrap:wrap;">
          <span style="padding:7px 14px;background:var(--softred);border:2px solid #000;border-radius:4px;font-size:14px;font-weight:700;">Too large → blurs multiple ideas → vague match</span>
          <span style="color:var(--red);font-weight:800;font-size:18px;">·</span>
          <span style="padding:7px 14px;background:var(--softred);border:2px solid #000;border-radius:4px;font-size:14px;font-weight:700;">Too small → loses context → incomplete answer</span>
          <span style="color:var(--red);font-weight:800;font-size:18px;">·</span>
          <span style="padding:7px 14px;background:var(--cream);border:2px solid #000;border-radius:4px;font-size:14px;font-weight:700;">No universal right size — tuned per system</span>
        </div>
      </div>
    `;
    this._el = el;
  }
  getElement() { return this._el; }
  revealBeat(n) {
    if (n === 0) {
      Icons.render(`icon-def-${this.index}`, 'chunk-block', {size:56});
      if (window.ghost) window.ghost.setState('curious');
      return;
    }
    const b = this._el.querySelector(`#b${n}-${this.index}`);
    if (b) b.classList.add('revealed');
    if (n === 2) Icons.render(`ico-why-${this.index}`,    'doc',   {size:56});
    if (n === 3) { Icons.render(`ico-payoff-${this.index}`, 'chunk', {size:56}); if (window.ghost) window.ghost.setState('aha'); }
  }
  hideBeat(n) {
    if (n === 0) { if (window.ghost) window.ghost.setState('idle'); return; }
    const b = this._el.querySelector(`#b${n}-${this.index}`);
    if (b) b.classList.remove('revealed');
    if (n === 3 && window.ghost) window.ghost.setState('curious');
  }
  fastForwardTo(n) { for (let k = 0; k <= n; k++) this.revealBeat(k); }
}
