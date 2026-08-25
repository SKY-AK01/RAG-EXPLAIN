/**
 * Slide 7 — Parse
 *
 * Beat 0 (slide entry): Definition card visible immediately — shows what Parse IS.
 * Beat 1: Naive question appears ("Why not just read the raw file?")
 * Beat 2: Why-it-fails panel
 * Beat 3: Payoff panel (ghost → aha)
 * Beat 4: Concrete example
 */
class Slide7 {
  constructor(index) {
    this.index      = index;
    this.totalBeats = 4;
    const i = index;
    const el = document.createElement('div');
    el.className = 'slide';
    el.style.cssText = 'padding:48px 72px 72px;';

    el.innerHTML = `
      <!-- Header + BIG "What it does" — always visible, dominant -->
      <div style="margin-bottom:28px;">
        <div class="slide-eyebrow">Offline Pipeline · Step 1 of 4</div>
        <h2 style="font-size:56px;margin:0 0 18px;letter-spacing:-.04em;">Parse</h2>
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
              Extract clean, structured text from raw source files — PDFs, HTML, DOCX — stripping every piece of formatting noise so only meaningful content reaches the next step.
            </p>
          </div>
        </div>
      </div>

      <!-- Beat 1: Naive question -->
      <div id="b1-${i}" class="beat" style="
        border-left:6px solid var(--red);padding:18px 24px;
        background:var(--softred);border-radius:0 8px 8px 0;margin-bottom:20px;
      ">
        <div style="font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:1.5px;color:var(--red);margin-bottom:6px;">The naive approach</div>
        <p style="font-size:26px;color:var(--ink);font-weight:700;margin:0;line-height:1.3;">
          "Why not just read the raw PDF / HTML / DOCX directly?"
        </p>
      </div>

      <!-- Beats 2 & 3 side by side -->
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-bottom:20px;">

        <div id="b2-${i}" class="beat">
          <div style="background:var(--softred);border:3px solid #000;border-radius:8px;padding:22px 24px;box-shadow:5px 5px 0 rgba(0,0,0,.1);height:100%;">
            <div style="display:flex;align-items:flex-start;gap:16px;">
              <div id="icon-why-${i}" style="width:56px;height:56px;flex-shrink:0;"></div>
              <div>
                <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1.2px;color:var(--red);margin-bottom:8px;">Why it fails</div>
                <p style="font-size:17px;color:var(--ink);margin:0;line-height:1.5;">
                  Raw files mix real content with <strong>formatting noise</strong> — layout tags, repeating headers, font metadata. The retriever matches noise, not meaning. It finds junk.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div id="b3-${i}" class="beat">
          <div style="background:#fff;border:3px solid #000;border-radius:8px;padding:22px 24px;box-shadow:5px 5px 0 rgba(0,0,0,.1);height:100%;">
            <div style="display:flex;align-items:flex-start;gap:16px;">
              <div id="icon-payoff-${i}" style="width:56px;height:56px;flex-shrink:0;"></div>
              <div>
                <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1.2px;color:#555;margin-bottom:8px;">How parsing fixes it</div>
                <p style="font-size:17px;color:var(--ink);margin:0;line-height:1.5;">
                  A parser extracts <strong>clean text only</strong>, keeping structure that matters — headings, tables, lists — and discarding everything that hurts retrieval. Same document, different signal.
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>

      <!-- Beat 4: Concrete example -->
      <div id="b4-${i}" class="beat">
        <div class="note-panel" style="display:flex;align-items:center;gap:18px;width:100%;">
          <div style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:var(--muted);white-space:nowrap;">e.g.</div>
          <div class="eg-box" style="font-size:15px;flex:1;">PDF: layout tags, headers, footers, fonts, repeated nav text…</div>
          <div class="eg-arrow">→</div>
          <div class="eg-box accent" style="font-size:15px;flex:1;">"Refunds are allowed within 30 days."</div>
        </div>
      </div>
    `;

    this._el = el;
  }

  getElement() { return this._el; }

  revealBeat(n) {
    if (n === 0) {
      Icons.render(`icon-def-${this.index}`, 'doc-stack', {size:56});
      if (window.ghost) window.ghost.setState('curious');
      return;
    }
    const b = this._el.querySelector(`#b${n}-${this.index}`);
    if (b) b.classList.add('revealed');
    if (n === 2) Icons.render(`icon-why-${this.index}`,    'raw-doc',    {size:56});
    if (n === 3) { Icons.render(`icon-payoff-${this.index}`, 'clean-text', {size:56}); if (window.ghost) window.ghost.setState('aha'); }
  }

  hideBeat(n) {
    if (n === 0) { if (window.ghost) window.ghost.setState('idle'); return; }
    const b = this._el.querySelector(`#b${n}-${this.index}`);
    if (b) b.classList.remove('revealed');
    if (n === 3 && window.ghost) window.ghost.setState('curious');
  }

  fastForwardTo(n) { for (let k = 0; k <= n; k++) this.revealBeat(k); }
}
