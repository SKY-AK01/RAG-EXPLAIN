/**
 * Slide 22 — Thank You + Downloads
 *
 * Static slide — no beats.
 * Left: closing message.
 * Right: three download cards.
 *
 * Downloads (all client-side, no server):
 *   1. Comprehensive Guide PDF  — opens the markdown source in a print window
 *   2. Deck PDF                 — prints the deck via a print stylesheet
 *   3. Deck PPTX                — generates a real .pptx via PptxGenJS (CDN)
 */
class Slide22 {
  constructor(index) {
    this.index      = index;
    this.totalBeats = 0;

    const el = document.createElement('div');
    el.className = 'slide v-center';

    el.innerHTML = `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:48px;width:100%;align-items:center;height:100%;">

        <!-- ── LEFT: closing message ── -->
        <div style="display:flex;flex-direction:column;justify-content:center;">

          <div style="
            display:inline-block;border:3px solid #000;
            padding:5px 16px;font-weight:800;font-size:12px;
            letter-spacing:2.5px;text-transform:uppercase;
            background:#fff;box-shadow:3px 3px 0 #000;
            border-radius:2px;margin-bottom:28px;align-self:flex-start;
          "><span style="color:var(--red);margin-right:8px;">●</span>End of Deck</div>

          <h1 style="font-size:80px;line-height:.9;margin-bottom:24px;letter-spacing:-.05em;">
            Thank<br><span style="color:var(--red);">You.</span>
          </h1>

          <p style="font-size:20px;line-height:1.65;color:#333;margin-bottom:20px;">
            You've seen how RAG works end to end — from a raw document to a grounded, citable answer.
          </p>
          <p style="font-size:20px;line-height:1.65;color:#333;margin-bottom:32px;">
            The comprehensive guide attached covers everything in depth: every architecture, every trade-off, evaluation, debugging, and production patterns.
          </p>

          <div style="
            padding:18px 22px;border:3px solid #000;border-radius:8px;
            background:var(--cream);box-shadow:5px 5px 0 #000;
          ">
            <p style="margin:0;font-size:16px;font-weight:700;color:#000;line-height:1.5;">
              Same core idea — retrieve before you answer — with different trade-offs at each step.
            </p>
          </div>
        </div>

        <!-- ── RIGHT: download cards ── -->
        <div style="display:flex;flex-direction:column;gap:16px;justify-content:center;">

          <div style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:2px;color:#999;margin-bottom:4px;">
            Take it with you
          </div>

          <!-- Card 1: Comprehensive Guide PDF -->
          <div style="
            padding:22px 24px;border:3px solid var(--ink);border-radius:8px;
            background:#fff;box-shadow:5px 5px 0 rgba(0,0,0,.1);
            display:flex;align-items:center;gap:18px;
          ">
            <div style="
              width:48px;height:48px;flex-shrink:0;border-radius:6px;
              background:var(--cream);border:2px solid var(--ink);
              display:flex;align-items:center;justify-content:center;
              font-size:22px;
            ">📄</div>
            <div style="flex:1;">
              <div style="font-weight:800;font-size:16px;color:var(--ink);margin-bottom:3px;">Comprehensive Guide</div>
              <div style="font-size:13px;color:var(--muted);">All 30 chapters — architecture, evaluation, production</div>
            </div>
            <button onclick="DeckDownloads.guideAsPDF()" style="
              padding:9px 18px;background:var(--ink);color:#fff;
              border:none;border-radius:4px;font-family:'Manrope',sans-serif;
              font-weight:800;font-size:13px;cursor:pointer;
              box-shadow:3px 3px 0 rgba(0,0,0,.2);white-space:nowrap;
              letter-spacing:.5px;
            ">PDF ↓</button>
          </div>

          <!-- Card 2: Deck PDF -->
          <div style="
            padding:22px 24px;border:3px solid var(--ink);border-radius:8px;
            background:#fff;box-shadow:5px 5px 0 rgba(0,0,0,.1);
            display:flex;align-items:center;gap:18px;
          ">
            <div style="
              width:48px;height:48px;flex-shrink:0;border-radius:6px;
              background:var(--softred);border:2px solid var(--ink);
              display:flex;align-items:center;justify-content:center;
              font-size:22px;
            ">🖨</div>
            <div style="flex:1;">
              <div style="font-weight:800;font-size:16px;color:var(--ink);margin-bottom:3px;">This Deck — PDF</div>
              <div style="font-size:13px;color:var(--muted);">All 22 slides, print-optimised layout</div>
            </div>
            <button onclick="DeckDownloads.deckAsPDF()" style="
              padding:9px 18px;background:var(--red);color:#fff;
              border:none;border-radius:4px;font-family:'Manrope',sans-serif;
              font-weight:800;font-size:13px;cursor:pointer;
              box-shadow:3px 3px 0 rgba(201,56,50,.3);white-space:nowrap;
              letter-spacing:.5px;
            ">PDF ↓</button>
          </div>

          <!-- Card 3: Deck PPTX -->
          <div style="
            padding:22px 24px;border:3px solid var(--ink);border-radius:8px;
            background:#fff;box-shadow:5px 5px 0 rgba(0,0,0,.1);
            display:flex;align-items:center;gap:18px;
          ">
            <div style="
              width:48px;height:48px;flex-shrink:0;border-radius:6px;
              background:#e8f4ff;border:2px solid var(--ink);
              display:flex;align-items:center;justify-content:center;
              font-size:22px;
            ">📊</div>
            <div style="flex:1;">
              <div style="font-weight:800;font-size:16px;color:var(--ink);margin-bottom:3px;">This Deck — PowerPoint</div>
              <div style="font-size:13px;color:var(--muted);">Editable .pptx — all 22 slides</div>
            </div>
            <button onclick="DeckDownloads.deckAsPPTX()" id="pptx-btn" style="
              padding:9px 18px;background:#1a56db;color:#fff;
              border:none;border-radius:4px;font-family:'Manrope',sans-serif;
              font-weight:800;font-size:13px;cursor:pointer;
              box-shadow:3px 3px 0 rgba(26,86,219,.25);white-space:nowrap;
              letter-spacing:.5px;
            ">PPTX ↓</button>
          </div>

          <div style="
            margin-top:4px;padding:14px 18px;
            border:1.5px dashed rgba(0,0,0,.15);border-radius:6px;
            background:rgba(255,255,255,.5);
          ">
            <p style="margin:0;font-size:13px;color:#888;line-height:1.5;">
              All exports run in your browser — no server, no upload, no account required.
            </p>
          </div>

        </div>
      </div>
    `;

    this._el = el;
  }

  getElement()    { return this._el; }
  revealBeat()    {}
  hideBeat()      {}
  fastForwardTo() {}
}
