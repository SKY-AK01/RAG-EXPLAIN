/**
 * Slide 4 — The Fix
 *
 * Story arc: the previous slide ended on the verdict. This one pivots.
 * Each beat advances the argument from reframe → contrast → solution → payoff.
 *
 * Beat 1 — The pivot question lands, alone, big
 *           ("What if, instead of guessing, it looked things up first?")
 * Beat 2 — The contrast: closed-book vs open-book
 *           (the mental model shift in one frame)
 * Beat 3 — The three steps named and mapped to their fixes
 *           (Retrieve → Augment → Generate, each linked to what it solves)
 * Beat 4 — The payoff line closes it
 *           (cards dim slightly, scribble label anchors the whole slide)
 */
class Slide4 {
  constructor(index) {
    this.index      = index;
    this.totalBeats = 4;
    const i = index;

    const el = document.createElement('div');
    el.className = 'slide';
    el.style.cssText = 'padding:52px 80px 72px; display:flex; flex-direction:column; height:100%; overflow:hidden;';

    el.innerHTML = `
      <!-- Beat 1 — The pivot question, alone and large -->
      <div id="b1-${i}" class="beat" style="
        flex-shrink:0; margin-bottom:36px;
        border-left:8px solid var(--red);
        padding:24px 36px;
      ">
        <div style="font-size:13px;font-weight:800;text-transform:uppercase;
                    letter-spacing:2px;color:var(--red);margin-bottom:12px;">The reframe</div>
        <h2 style="font-size:52px; margin:0; letter-spacing:-.04em; line-height:1.0; color:var(--ink);">
          "What if, instead of guessing,<br>it looked things up first?"
        </h2>
      </div>

      <!-- Beat 2 — Closed-book vs open-book contrast -->
      <div id="b2-${i}" class="beat" style="
        display:grid; grid-template-columns:1fr 1fr; gap:24px;
        margin-bottom:32px; flex-shrink:0;
      ">
        <!-- Left: closed-book, deliberately muted -->
        <div style="
          padding:26px 28px; border:2px solid #ccc; border-radius:8px;
          background:#f7f7f7;
        ">
          <div style="font-size:11px;font-weight:800;text-transform:uppercase;
                      letter-spacing:2px;color:#aaa;margin-bottom:10px;">Before · Closed-book</div>
          <div style="font-size:22px;font-weight:800;color:#999;margin-bottom:10px;
                      letter-spacing:-.03em;">Answering from memory alone</div>
          <p style="margin:0;font-size:15px;color:#aaa;line-height:1.5;">
            No access to sources. No ability to cite. Confident tone, no grounding —
            whatever was baked in at training time is all it has.
          </p>
        </div>
        <!-- Right: open-book, foregrounded -->
        <div style="
          padding:26px 28px; border:3px solid var(--red); border-radius:8px;
          background:var(--softred); box-shadow:6px 6px 0 rgba(232,50,10,.15);
        ">
          <div style="font-size:11px;font-weight:800;text-transform:uppercase;
                      letter-spacing:2px;color:var(--red);margin-bottom:10px;">After · Open-book (RAG)</div>
          <div style="font-size:22px;font-weight:800;color:var(--red);margin-bottom:10px;
                      letter-spacing:-.03em;">Answering from evidence in front of it</div>
          <p style="margin:0;font-size:15px;color:#222;line-height:1.5;">
            Retrieve relevant facts first. Hand them to the model as context.
            Generate an answer that's grounded in what was retrieved — and citable.
          </p>
        </div>
      </div>

      <!-- Beat 3 — R → A → G strip, each step named + mapped to its fix -->
      <div id="b3-${i}" class="beat" style="
        display:grid; grid-template-columns:1fr 40px 1fr 40px 1fr;
        gap:0; align-items:stretch; margin-bottom:28px; flex-shrink:0;
      ">
        <div style="padding:22px 20px; border:3px solid var(--ink); border-radius:8px;
                    background:#fff; box-shadow:5px 5px 0 rgba(0,0,0,.08); text-align:center;">
          <div id="ico-retrieve-${i}" style="width:52px;height:52px;margin:0 auto 12px;"></div>
          <strong style="font-size:20px;display:block;margin-bottom:6px;letter-spacing:-.02em;">Retrieve</strong>
          <p style="margin:0;font-size:13px;color:var(--muted);line-height:1.4;">
            Finds the relevant chunks from your knowledge base
          </p>
          <div style="margin-top:10px;padding:6px 10px;background:var(--softred);
                      border-radius:4px;font-size:12px;font-weight:800;color:var(--red);">
            Fixes: cutoff + private data
          </div>
        </div>

        <div style="display:flex;align-items:center;justify-content:center;">
          <span style="font-size:28px;color:var(--red);font-weight:800;">→</span>
        </div>

        <div style="padding:22px 20px; border:3px solid var(--ink); border-radius:8px;
                    background:#fff; box-shadow:5px 5px 0 rgba(0,0,0,.08); text-align:center;">
          <div id="ico-augment-${i}" style="width:52px;height:52px;margin:0 auto 12px;"></div>
          <strong style="font-size:20px;display:block;margin-bottom:6px;letter-spacing:-.02em;">Augment</strong>
          <p style="margin:0;font-size:13px;color:var(--muted);line-height:1.4;">
            Injects those chunks into the model's prompt as grounding context
          </p>
          <div style="margin-top:10px;padding:6px 10px;background:var(--softred);
                      border-radius:4px;font-size:12px;font-weight:800;color:var(--red);">
            Fixes: hallucination
          </div>
        </div>

        <div style="display:flex;align-items:center;justify-content:center;">
          <span style="font-size:28px;color:var(--red);font-weight:800;">→</span>
        </div>

        <div style="padding:22px 20px; border:3px solid var(--ink); border-radius:8px;
                    background:#fff; box-shadow:5px 5px 0 rgba(0,0,0,.08); text-align:center;">
          <div id="ico-generate-${i}" style="width:52px;height:52px;margin:0 auto 12px;"></div>
          <strong style="font-size:20px;display:block;margin-bottom:6px;letter-spacing:-.02em;">Generate</strong>
          <p style="margin:0;font-size:13px;color:var(--muted);line-height:1.4;">
            Produces a grounded, citable answer from the supplied evidence
          </p>
          <div style="margin-top:10px;padding:6px 10px;background:var(--cream);
                      border-radius:4px;font-size:12px;font-weight:800;color:#7a5c00;">
            Result: grounded + citable
          </div>
        </div>
      </div>

      <!-- Beat 4 — Payoff scribble, everything above dims slightly -->
      <div id="b4-${i}" class="beat" style="text-align:center; flex-shrink:0;">
        <span class="scribble" style="font-size:26px;">
          One idea. Three steps. Grounded answers.
        </span>
      </div>
    `;

    this._el = el;
  }

  getElement() { return this._el; }

  revealBeat(n) {
    if (n === 0) return;
    const b = this._el.querySelector(`#b${n}-${this.index}`);
    if (b) b.classList.add('revealed');

    if (n === 3) {
      Icons.render(`ico-retrieve-${this.index}`, 'search', {size:52});
      Icons.render(`ico-augment-${this.index}`,  'prompt', {size:52});
      Icons.render(`ico-generate-${this.index}`, 'brain',  {size:52});
    }
  }

  hideBeat(n) {
    if (n === 0) return;
    const b = this._el.querySelector(`#b${n}-${this.index}`);
    if (b) b.classList.remove('revealed');
  }

  fastForwardTo(n) { for (let k = 1; k <= n; k++) this.revealBeat(k); }
}
