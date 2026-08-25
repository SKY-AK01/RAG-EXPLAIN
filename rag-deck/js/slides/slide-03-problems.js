/**
 * Slide 3 — Where it breaks down
 *
 * Story arc: the argument escalates beat by beat.
 * Each beat doesn't just add content — it tightens the case.
 *
 * Beat 1 — First problem lands: Knowledge cutoff
 *           (just the card, nothing else — let it breathe)
 * Beat 2 — Second problem: No private data
 *           (now two problems sit side by side — the pattern is emerging)
 * Beat 3 — Third problem: Can hallucinate
 *           (three problems visible — the "it's broken" case is complete)
 * Beat 4 — The escape hatch is closed: fine-tuning aside
 *           (answers the objection before it's raised)
 * Beat 5 — Punchline lands large, solo, impossible to miss
 *           (the three cards dim so only the verdict remains)
 */
class Slide3 {
  constructor(index) {
    this.index      = index;
    this.totalBeats = 5;
    const i = index;

    const el = document.createElement('div');
    el.className = 'slide';
    el.style.cssText = 'padding:52px 80px 72px; display:flex; flex-direction:column; height:100%; overflow:hidden;';

    el.innerHTML = `
      <!-- Eyebrow + Headline — always present -->
      <div style="margin-bottom:40px; flex-shrink:0;">
        <div class="slide-eyebrow">The Problem</div>
        <h2 style="font-size:56px; margin:0; letter-spacing:-.04em;">Where it breaks down</h2>
      </div>

      <!-- Problem cards — revealed one at a time -->
      <div id="cards-row-${i}"
           style="display:grid; grid-template-columns:repeat(3,1fr); gap:24px;
                  margin-bottom:28px; flex-shrink:0;">

        <!-- Beat 1 -->
        <div id="b1-${i}" class="beat" style="
          padding:28px 24px; border:3px solid var(--ink); border-radius:8px;
          background:var(--softred); box-shadow:5px 5px 0 #000;
        ">
          <div id="ico-b1-${i}" style="width:48px;height:48px;margin-bottom:14px;"></div>
          <strong style="font-size:20px;color:var(--red);display:block;margin-bottom:8px;
                         letter-spacing:-.02em;">Knowledge cutoff</strong>
          <p style="margin:0;font-size:16px;color:#222;line-height:1.5;">
            Training ends on a date. Every product update, pricing change, or news story
            after that date simply doesn't exist to the model.
          </p>
        </div>

        <!-- Beat 2 -->
        <div id="b2-${i}" class="beat" style="
          padding:28px 24px; border:3px solid var(--ink); border-radius:8px;
          background:var(--softred); box-shadow:5px 5px 0 #000;
        ">
          <div id="ico-b2-${i}" style="width:48px;height:48px;margin-bottom:14px;"></div>
          <strong style="font-size:20px;color:var(--red);display:block;margin-bottom:8px;
                         letter-spacing:-.02em;">No private data</strong>
          <p style="margin:0;font-size:16px;color:#222;line-height:1.5;">
            It has never seen your documents, contracts, internal wikis, or support history.
            Your org's knowledge is completely invisible to it.
          </p>
        </div>

        <!-- Beat 3 -->
        <div id="b3-${i}" class="beat" style="
          padding:28px 24px; border:3px solid var(--ink); border-radius:8px;
          background:var(--softred); box-shadow:5px 5px 0 #000;
        ">
          <div id="ico-b3-${i}" style="width:48px;height:48px;margin-bottom:14px;"></div>
          <strong style="font-size:20px;color:var(--red);display:block;margin-bottom:8px;
                         letter-spacing:-.02em;">Can hallucinate</strong>
          <p style="margin:0;font-size:16px;color:#222;line-height:1.5;">
            When it doesn't know, it doesn't say so. It generates a plausible-sounding answer —
            fluent, confident, and potentially wrong.
          </p>
        </div>

      </div>

      <!-- Beat 4 — fine-tune escape hatch, closed -->
      <div id="b4-${i}" class="beat" style="
        padding:18px 24px; border:1.5px dashed rgba(0,0,0,.28); border-radius:8px;
        background:rgba(255,255,255,.75); margin-bottom:28px; flex-shrink:0;
      ">
        <p style="margin:0; font-size:17px; color:#333; line-height:1.55;">
          <strong>But couldn't we just fine-tune it on our data?</strong>
          Fine-tuning reshapes the model's <em>style and tone</em> — it doesn't reliably inject
          new facts. It's slow, expensive, still can't cite a source, and doesn't stop hallucination.
          The knowledge problem remains.
        </p>
      </div>

      <!-- Beat 5 — verdict, alone, large -->
      <div id="b5-${i}" class="beat" style="flex-shrink:0;">
        <div style="
          border-left:8px solid var(--red);
          padding:22px 32px;
          background:var(--softred);
          border-radius:0 8px 8px 0;
        ">
          <div style="font-size:13px;font-weight:800;text-transform:uppercase;
                      letter-spacing:2px;color:var(--red);margin-bottom:10px;">Verdict</div>
          <h2 style="font-size:44px; margin:0; letter-spacing:-.04em; color:var(--ink);
                     line-height:1.05;">
            A model can sound certain —<br>and still be wrong.
          </h2>
        </div>
      </div>
    `;

    this._el = el;
  }

  getElement() { return this._el; }

  revealBeat(n) {
    if (n === 0) return;

    if (n <= 4) {
      const b = this._el.querySelector(`#b${n}-${this.index}`);
      if (b) b.classList.add('revealed');
    }

    if (n === 1) Icons.render(`ico-b1-${this.index}`, 'doc',      {size:48});
    if (n === 2) Icons.render(`ico-b2-${this.index}`, 'database', {size:48});
    if (n === 3) Icons.render(`ico-b3-${this.index}`, 'chat',     {size:48});

    // Beat 5: verdict arrives — dim everything above it so it lands alone
    if (n === 5) {
      const b = this._el.querySelector(`#b5-${this.index}`);
      if (b) b.classList.add('revealed');
      const row = this._el.querySelector(`#cards-row-${this.index}`);
      if (row) row.classList.add('dimmed');
      const aside = this._el.querySelector(`#b4-${this.index}`);
      if (aside) aside.classList.add('dimmed');
    }
  }

  hideBeat(n) {
    if (n === 0) return;

    if (n <= 4) {
      const b = this._el.querySelector(`#b${n}-${this.index}`);
      if (b) b.classList.remove('revealed');
    }

    if (n === 5) {
      const b = this._el.querySelector(`#b5-${this.index}`);
      if (b) b.classList.remove('revealed');
      const row = this._el.querySelector(`#cards-row-${this.index}`);
      if (row) row.classList.remove('dimmed');
      const aside = this._el.querySelector(`#b4-${this.index}`);
      if (aside) aside.classList.remove('dimmed');
    }
  }

  fastForwardTo(n) { for (let k = 1; k <= n; k++) this.revealBeat(k); }
}
