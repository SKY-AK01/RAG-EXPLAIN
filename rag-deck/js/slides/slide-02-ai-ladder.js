/**
 * Slide 2 — What is AI, really?
 *
 * Layout: left explanation cards (AI + ML) | center diagram | right explanation cards (DL + LLM)
 * Diagram: clean concentric circles, each labeled directly on the ring.
 * Leader lines connect each ring to its explanation card on the appropriate side.
 *
 * Beat sequence:
 *   1 — AI ring + left AI card
 *   2 — ML ring + left ML card
 *   3 — DL ring + right DL card
 *   4 — LLM ring + right LLM card
 *   5 — Fluent / Reasoning / Fast payoff strip
 */
class Slide2 {
  constructor(index) {
    this.index      = index;
    this.totalBeats = 5;
    const i = index;

    const el = document.createElement('div');
    el.className = 'slide';
    el.style.cssText = 'padding:44px 64px 64px; display:flex; flex-direction:column; height:100%; overflow:hidden;';

    el.innerHTML = `
      <!-- Header -->
      <div style="margin-bottom:14px; flex-shrink:0;">
        <div class="slide-eyebrow">Foundation</div>
        <h2 style="font-size:50px;margin:0;letter-spacing:-.04em;">What is AI, really?</h2>
      </div>

      <!-- Main 3-column layout -->
      <div style="flex:1; display:grid; grid-template-columns:1fr 480px 1fr; gap:28px; min-height:0; align-items:center;">

        <!-- ══ LEFT column: AI + ML cards ══ -->
        <div style="display:flex; flex-direction:column; gap:14px; justify-content:center;">

          <!-- Beat 1 card: AI -->
          <div id="c-ai-${i}" style="opacity:0; transform:translateX(-16px);
               transition:opacity .35s ease, transform .35s ease;">
            <div style="border:3px solid #000; border-radius:6px; background:#fff;
                        box-shadow:5px 5px 0 #000; padding:16px 18px;">
              <div style="font-size:10px;font-weight:800;text-transform:uppercase;
                          letter-spacing:2px;color:#999;margin-bottom:4px;">Outermost ring</div>
              <div style="font-size:18px;font-weight:800;text-transform:uppercase;
                          margin-bottom:7px;letter-spacing:-.02em;">Artificial Intelligence</div>
              <p style="margin:0 0 8px;font-size:13px;line-height:1.55;color:#333;">
                The broadest category: any system that performs tasks we'd normally say require human
                intelligence — recognising speech, translating language, planning a route.
                It doesn't have to <em>learn</em> to qualify; it just has to act intelligently.
              </p>
              <div style="padding:7px 12px; background:#f5f5f5; border-left:3px solid #000;
                          border-radius:0 4px 4px 0; font-size:12px; font-weight:700; color:#555;">
                e.g. A rule-based chess engine from the 1980s, or a spam filter built on hand-coded rules
              </div>
            </div>
          </div>

          <!-- Beat 2 card: ML -->
          <div id="c-ml-${i}" style="opacity:0; transform:translateX(-16px);
               transition:opacity .35s ease, transform .35s ease;">
            <div style="border:3px solid #000; border-radius:6px; background:#fff;
                        box-shadow:5px 5px 0 #000; padding:16px 18px;">
              <div style="font-size:10px;font-weight:800;text-transform:uppercase;
                          letter-spacing:2px;color:#999;margin-bottom:4px;">Subset of AI</div>
              <div style="font-size:18px;font-weight:800;text-transform:uppercase;
                          margin-bottom:7px;letter-spacing:-.02em;">Machine Learning</div>
              <p style="margin:0 0 8px;font-size:13px;line-height:1.55;color:#333;">
                The shift from <em>writing rules by hand</em> to <em>learning patterns from data</em>.
                Feed the algorithm labelled examples; it infers the decision boundary itself.
                No explicit "if refund &gt; 30 days then flag" — it figures it out.
              </p>
              <div style="padding:7px 12px; background:#ffc90022; border-left:3px solid #ffc900;
                          border-radius:0 4px 4px 0; font-size:12px; font-weight:700; color:#555;">
                e.g. Netflix / Spotify recommendations — learns taste from watch/listen history
              </div>
            </div>
          </div>

        </div>

        <!-- ══ CENTER column: Diagram ══ -->
        <div style="display:flex; align-items:center; justify-content:center;">
          <svg viewBox="0 0 480 480" width="480" height="480"
               font-family="Manrope,sans-serif" overflow="visible">
            <defs>
              <!-- Subtle wobble filter on the rings only -->
              <filter id="ring-wobble" x="-4%" y="-4%" width="108%" height="108%">
                <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="4"
                              seed="7" result="noise"/>
                <feDisplacementMap in="SourceGraphic" in2="noise"
                                   scale="3.5" xChannelSelector="R" yChannelSelector="G"/>
              </filter>
            </defs>

            <!-- ── Beat 1: AI outer ring (white/outline) ── -->
            <g id="g-ai-${i}" filter="url(#ring-wobble)"
               style="opacity:0; transition:opacity .35s ease, transform .35s cubic-bezier(.17,.88,.32,1.27);
                      transform:scale(0.94); transform-origin:240px 240px;">
              <circle cx="240" cy="240" r="218"
                      fill="#ffffff" stroke="#000" stroke-width="4.5"/>
            </g>
            <!-- AI ring label (appears with beat 1, no filter so it stays crisp) -->
            <g id="g-ai-lbl-${i}"
               style="opacity:0; transition:opacity .35s ease .1s;">
              <!-- Black text on white ring — maximum contrast -->
              <text x="240" y="46" text-anchor="middle"
                    font-size="16" font-weight="800" fill="#000" letter-spacing="3">AI</text>
              <!-- Leader line: dark, solid, clearly visible -->
              <line x1="28" y1="195" x2="-20" y2="195"
                    stroke="#000" stroke-width="2.5" stroke-dasharray="6,4"/>
            </g>

            <!-- ── Beat 2: ML ring (yellow) ── -->
            <g id="g-ml-${i}" filter="url(#ring-wobble)"
               style="opacity:0; transition:opacity .35s ease, transform .35s cubic-bezier(.17,.88,.32,1.27);
                      transform:scale(0.94); transform-origin:240px 240px;">
              <circle cx="240" cy="240" r="163"
                      fill="#ffc900" stroke="#000" stroke-width="4.5"/>
            </g>
            <g id="g-ml-lbl-${i}"
               style="opacity:0; transition:opacity .35s ease .1s;">
              <!-- Black text on yellow ring — strong contrast, yellow is light -->
              <text x="240" y="96" text-anchor="middle"
                    font-size="15" font-weight="800" fill="#000" letter-spacing="2">ML</text>
              <line x1="84" y1="268" x2="-20" y2="290"
                    stroke="#000" stroke-width="2.5" stroke-dasharray="6,4"/>
            </g>

            <!-- ── Beat 3: Deep Learning ring (purple) ── -->
            <g id="g-dl-${i}" filter="url(#ring-wobble)"
               style="opacity:0; transition:opacity .35s ease, transform .35s cubic-bezier(.17,.88,.32,1.27);
                      transform:scale(0.94); transform-origin:240px 240px;">
              <circle cx="240" cy="240" r="108"
                      fill="#b185fa" stroke="#000" stroke-width="4.5"/>
            </g>
            <g id="g-dl-lbl-${i}"
               style="opacity:0; transition:opacity .35s ease .1s;">
              <!-- White text on purple ring — white gives best contrast against #b185fa -->
              <text x="240" y="148" text-anchor="middle"
                    font-size="13" font-weight="800" fill="#ffffff" letter-spacing="1">DEEP LEARNING</text>
              <!-- Right leader line -->
              <line x1="344" y1="198" x2="500" y2="198"
                    stroke="#000" stroke-width="2.5" stroke-dasharray="6,4"/>
            </g>

            <!-- ── Beat 4: LLM center (yellow) ── -->
            <g id="g-llm-${i}" filter="url(#ring-wobble)"
               style="opacity:0; transition:opacity .35s ease, transform .35s cubic-bezier(.17,.88,.32,1.27);
                      transform:scale(0.94); transform-origin:240px 240px;">
              <circle cx="240" cy="240" r="54"
                      fill="#ffc900" stroke="#000" stroke-width="4.5"/>
            </g>
            <g id="g-llm-lbl-${i}"
               style="opacity:0; transition:opacity .35s ease .1s;">
              <!-- Black text on yellow center — already good contrast, keep black -->
              <text x="240" y="244" text-anchor="middle" dominant-baseline="middle"
                    font-size="17" font-weight="800" fill="#000">LLM</text>
              <!-- Right leader line -->
              <line x1="292" y1="272" x2="500" y2="312"
                    stroke="#000" stroke-width="2.5" stroke-dasharray="6,4"/>
            </g>

            <!-- Footnote -->
            <text x="240" y="472" text-anchor="middle"
                  font-size="11" font-weight="700" fill="#888">* each ring ⊂ the ring outside it</text>
          </svg>
        </div>

        <!-- ══ RIGHT column: DL + LLM cards ══ -->
        <div style="display:flex; flex-direction:column; gap:14px; justify-content:center;">

          <!-- Beat 3 card: Deep Learning -->
          <div id="c-dl-${i}" style="opacity:0; transform:translateX(16px);
               transition:opacity .35s ease, transform .35s ease;">
            <div style="border:3px solid #000; border-radius:6px; background:#fff;
                        box-shadow:5px 5px 0 #000; padding:16px 18px;">
              <div style="font-size:10px;font-weight:800;text-transform:uppercase;
                          letter-spacing:2px;color:#999;margin-bottom:4px;">Subset of ML</div>
              <div style="font-size:18px;font-weight:800;text-transform:uppercase;
                          margin-bottom:7px;letter-spacing:-.02em;">Deep Learning</div>
              <p style="margin:0 0 8px;font-size:13px;line-height:1.55;color:#333;">
                ML using neural networks stacked many layers deep. Each layer learns a richer
                representation: pixels → edges → shapes → objects. Needs massive data and GPU
                compute, but it's what enabled modern speech recognition, image understanding,
                and ultimately language models.
              </p>
              <div style="padding:7px 12px; background:#b185fa22; border-left:3px solid #b185fa;
                          border-radius:0 4px 4px 0; font-size:12px; font-weight:700; color:#555;">
                e.g. Google Photos recognising faces, or Siri/Alexa understanding speech in noise
              </div>
            </div>
          </div>

          <!-- Beat 4 card: LLM -->
          <div id="c-llm-${i}" style="opacity:0; transform:translateX(16px);
               transition:opacity .35s ease, transform .35s ease;">
            <div style="border:3px solid #000; border-radius:6px; background:#ffc900;
                        box-shadow:5px 5px 0 #000; padding:16px 18px;">
              <div style="font-size:10px;font-weight:800;text-transform:uppercase;
                          letter-spacing:2px;color:#7a5c00;margin-bottom:4px;">Where we are · Subset of DL</div>
              <div style="font-size:18px;font-weight:800;text-transform:uppercase;
                          margin-bottom:7px;letter-spacing:-.02em;">Large Language Model</div>
              <p style="margin:0 0 8px;font-size:13px;line-height:1.55;color:#1a1000;">
                A deep-learning model trained to predict the next word across hundreds of billions
                of tokens. That deceptively simple task, at sufficient scale, produces a system
                that writes, reasons, translates, codes, and explains. Fluent and instant —
                but frozen at training time, with no access to your data.
              </p>
              <div style="padding:7px 12px; background:#0000001a; border-left:3px solid #000;
                          border-radius:0 4px 4px 0; font-size:12px; font-weight:700; color:#1a1000;">
                e.g. ChatGPT, Claude, Gemini — and exactly why RAG exists
              </div>
            </div>
          </div>

        </div>
      </div>

      <!-- ══ Beat 5: Payoff strip ══ -->
      <div id="b5-${i}" class="beat" style="margin-top:12px; flex-shrink:0;">
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;">
          <div style="padding:11px 18px;border:3px solid #000;background:#fff;
                      box-shadow:4px 4px 0 #000;border-radius:4px;">
            <strong style="font-size:17px;text-transform:uppercase;display:block;margin-bottom:2px;">Fluent</strong>
            <span style="font-size:13px;font-weight:700;color:#444;">Natural language on any topic, any register</span>
          </div>
          <div style="padding:11px 18px;border:3px solid #000;background:#fff;
                      box-shadow:4px 4px 0 #000;border-radius:4px;">
            <strong style="font-size:17px;text-transform:uppercase;display:block;margin-bottom:2px;">Reasoning</strong>
            <span style="font-size:13px;font-weight:700;color:#444;">Decomposes problems and chains logic steps</span>
          </div>
          <div style="padding:11px 18px;border:3px solid #000;background:#fff;
                      box-shadow:4px 4px 0 #000;border-radius:4px;">
            <strong style="font-size:17px;text-transform:uppercase;display:block;margin-bottom:2px;">Fast</strong>
            <span style="font-size:13px;font-weight:700;color:#444;">Millisecond responses — no retrieval, no lookup</span>
          </div>
        </div>
      </div>
    `;

    this._el = el;
  }

  getElement() { return this._el; }

  _show(ringId, lblId, cardId, cardSlide) {
    const g = this._el.querySelector(`#${ringId}`);
    if (g) { g.style.opacity = '1'; g.style.transform = 'scale(1)'; }
    const l = this._el.querySelector(`#${lblId}`);
    if (l) l.style.opacity = '1';
    if (cardId) {
      const c = this._el.querySelector(`#${cardId}`);
      if (c) { c.style.opacity = '1'; c.style.transform = 'translateX(0)'; }
    }
  }
  _hide(ringId, lblId, cardId, dir) {
    const g = this._el.querySelector(`#${ringId}`);
    if (g) { g.style.opacity = '0'; g.style.transform = 'scale(0.94)'; }
    const l = this._el.querySelector(`#${lblId}`);
    if (l) l.style.opacity = '0';
    if (cardId) {
      const c = this._el.querySelector(`#${cardId}`);
      if (c) { c.style.opacity = '0'; c.style.transform = `translateX(${dir})`; }
    }
  }

  revealBeat(n) {
    const i = this.index;
    if (n === 1) this._show(`g-ai-${i}`,  `g-ai-lbl-${i}`,  `c-ai-${i}`);
    if (n === 2) this._show(`g-ml-${i}`,  `g-ml-lbl-${i}`,  `c-ml-${i}`);
    if (n === 3) this._show(`g-dl-${i}`,  `g-dl-lbl-${i}`,  `c-dl-${i}`);
    if (n === 4) this._show(`g-llm-${i}`, `g-llm-lbl-${i}`, `c-llm-${i}`);
    if (n === 5) {
      const b = this._el.querySelector(`#b5-${i}`);
      if (b) b.classList.add('revealed');
    }
  }

  hideBeat(n) {
    const i = this.index;
    if (n === 1) this._hide(`g-ai-${i}`,  `g-ai-lbl-${i}`,  `c-ai-${i}`,  '-16px');
    if (n === 2) this._hide(`g-ml-${i}`,  `g-ml-lbl-${i}`,  `c-ml-${i}`,  '-16px');
    if (n === 3) this._hide(`g-dl-${i}`,  `g-dl-lbl-${i}`,  `c-dl-${i}`,  '16px');
    if (n === 4) this._hide(`g-llm-${i}`, `g-llm-lbl-${i}`, `c-llm-${i}`, '16px');
    if (n === 5) {
      const b = this._el.querySelector(`#b5-${i}`);
      if (b) b.classList.remove('revealed');
    }
  }

  fastForwardTo(n) { for (let k = 1; k <= n; k++) this.revealBeat(k); }
}
