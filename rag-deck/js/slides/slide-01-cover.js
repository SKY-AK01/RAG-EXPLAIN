/**
 * Slide 1 — Cover
 *
 * Layout: left 55% headline/copy  |  right 45% structural pipeline sketch
 *
 * No cartoon figures or clipart. The right column shows the
 * RAG concept as a typographic/structural graphic — documents →
 * retrieve → augment → grounded answer — consistent with the
 * deck's ink/type visual language.
 */
class Slide1 {
  constructor(index) {
    this.index      = index;
    this.totalBeats = 0;

    const el = document.createElement('div');
    el.className = 'slide v-center';

    el.innerHTML = `
      <div style="display:grid; grid-template-columns:55% 45%; gap:0; width:100%; align-items:center; height:100%;">

        <!-- ── LEFT: headline + copy ─────────────────────────────── -->
        <div style="padding-right:56px; display:flex; flex-direction:column; justify-content:center;">

          <div style="
            display:inline-block; border:3px solid #000;
            padding:5px 16px; font-weight:800; font-size:12px;
            letter-spacing:2.5px; text-transform:uppercase;
            background:#fff; box-shadow:3px 3px 0 #000;
            border-radius:2px; margin-bottom:28px; align-self:flex-start;
          "><span style="color:var(--red);margin-right:8px;">●</span>End-to-End System Walkthrough</div>

          <h1 style="font-size:88px;line-height:.88;margin-bottom:28px;letter-spacing:-.05em;">
            Retrieval-<br>Augmented<br><span style="color:var(--red);">Generation</span>
          </h1>

          <p style="font-size:22px;line-height:1.6;color:#222;margin-bottom:20px;">
            A language model only knows what it was trained on.
            Ask it about your documents, last week's data, or anything it's never seen —
            and it has to <em>guess</em>.
          </p>
          <p style="font-size:22px;line-height:1.6;color:#222;margin-bottom:32px;">
            RAG teaches it to <strong style="color:var(--red);">look things up first</strong>.
            Retrieve the relevant evidence, hand it to the model, get an answer
            that's grounded in real information — not manufactured from memory.
          </p>

          <div style="
            display:flex; align-items:flex-start; gap:16px;
            border:3px solid #000; padding:16px 22px;
            border-radius:6px; background:#fff; box-shadow:5px 5px 0 #000;
          ">
            <div style="
              font-size:26px; border:3px solid #000; border-radius:50%;
              width:48px; height:48px; display:flex; align-items:center;
              justify-content:center; flex-shrink:0; background:var(--cream);
              margin-top:2px;
            ">✓</div>
            <div>
              <div style="font-weight:800;font-size:17px;color:#000;margin-bottom:3px;">Better answers. Fewer hallucinations.</div>
              <div style="font-size:15px;font-weight:700;color:#555;">Grounded in real data — not what the model happens to remember.</div>
            </div>
          </div>

        </div>

        <!-- ── RIGHT: Structural concept graphic ─────────────────── -->
        <div style="display:flex; flex-direction:column; justify-content:center; gap:0; height:100%; padding:40px 0;">

          <!-- Title label -->
          <div style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:2px;color:#999;margin-bottom:20px;">How it works</div>

          <!-- Step 1: Documents -->
          <div style="
            border:3px solid #000; border-radius:8px;
            background:#fff; box-shadow:5px 5px 0 #000;
            padding:18px 24px; margin-bottom:0;
          ">
            <div style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:1.5px;color:#999;margin-bottom:4px;">Your knowledge</div>
            <div style="font-size:20px;font-weight:800;color:var(--ink);">Documents, databases, wikis</div>
            <div style="font-size:14px;color:var(--muted);margin-top:4px;">PDFs, HTML, internal data — anything you control</div>
          </div>

          <!-- Arrow -->
          <div style="text-align:center;padding:6px 0;font-size:22px;color:var(--red);font-weight:800;">↓</div>

          <!-- Step 2: Retrieve -->
          <div style="
            border:3px solid #000; border-radius:8px;
            background:var(--cream); box-shadow:5px 5px 0 #000;
            padding:18px 24px; margin-bottom:0;
          ">
            <div style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:1.5px;color:#7a5c00;margin-bottom:4px;">Step 1 — Retrieve</div>
            <div style="font-size:20px;font-weight:800;color:var(--ink);">Find the relevant evidence</div>
            <div style="font-size:14px;color:var(--muted);margin-top:4px;">Semantic search, not keyword guessing</div>
          </div>

          <!-- Arrow -->
          <div style="text-align:center;padding:6px 0;font-size:22px;color:var(--red);font-weight:800;">↓</div>

          <!-- Step 3: Augment -->
          <div style="
            border:3px solid #000; border-radius:8px;
            background:#fff; box-shadow:5px 5px 0 #000;
            padding:18px 24px; margin-bottom:0;
          ">
            <div style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:1.5px;color:#999;margin-bottom:4px;">Step 2 — Augment</div>
            <div style="font-size:20px;font-weight:800;color:var(--ink);">Hand the evidence to the model</div>
            <div style="font-size:14px;color:var(--muted);margin-top:4px;">Context injected into the prompt — not baked into weights</div>
          </div>

          <!-- Arrow -->
          <div style="text-align:center;padding:6px 0;font-size:22px;color:var(--red);font-weight:800;">↓</div>

          <!-- Step 4: Grounded answer -->
          <div style="
            border:3px solid var(--red); border-radius:8px;
            background:var(--softred); box-shadow:5px 5px 0 rgba(232,50,10,.2);
            padding:18px 24px;
          ">
            <div style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:1.5px;color:var(--red);margin-bottom:4px;">Step 3 — Generate · Grounded ✓</div>
            <div style="font-size:20px;font-weight:800;color:var(--ink);">A cited, verifiable answer</div>
            <div style="font-size:14px;color:var(--muted);margin-top:4px;">"Enterprise plans get 45 days." [Source: Refund Policy]</div>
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
