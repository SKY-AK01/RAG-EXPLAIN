/**
 * DeckDownloads — all client-side, no server, no API key.
 *
 * guideAsPDF()  — fetch the markdown source, render it as HTML in a
 *                 hidden print window, and trigger window.print() so
 *                 the user can save to PDF via the browser's built-in
 *                 print-to-PDF dialog.
 *
 * deckAsPDF()   — open a print-optimised view of all deck slides
 *                 and trigger window.print().
 *
 * deckAsPPTX()  — use PptxGenJS (loaded via CDN in index.html) to
 *                 generate a real .pptx file client-side and download it.
 */
const DeckDownloads = {

  /* ─── 1. Comprehensive Guide → PDF ─────────────────────────── */
  guideAsPDF() {
    const btn = document.querySelector('[onclick="DeckDownloads.guideAsPDF()"]');
    if (btn) { btn.textContent = 'Loading…'; btn.disabled = true; }

    fetch('../rag_comprehensive_guide (1) (1).md')
      .then(r => {
        if (!r.ok) throw new Error('File not found');
        return r.text();
      })
      .then(md => {
        const html = DeckDownloads._mdToHtml(md);
        const win = window.open('', '_blank');
        win.document.write(`<!doctype html><html><head>
          <meta charset="utf-8">
          <title>RAG Comprehensive Guide</title>
          <style>
            @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;700;800&display=swap');
            body { font-family: 'Manrope', Georgia, serif; max-width: 860px; margin: 40px auto; padding: 0 40px; color: #1a1a1a; font-size: 15px; line-height: 1.75; }
            h1 { font-size: 36px; font-weight: 800; margin: 48px 0 16px; line-height: 1.1; }
            h2 { font-size: 26px; font-weight: 800; margin: 36px 0 12px; border-bottom: 3px solid #000; padding-bottom: 6px; }
            h3 { font-size: 20px; font-weight: 700; margin: 24px 0 8px; }
            h4 { font-size: 17px; font-weight: 700; margin: 18px 0 6px; }
            p  { margin: 0 0 14px; }
            ul, ol { margin: 0 0 14px; padding-left: 24px; }
            li { margin-bottom: 6px; }
            code { font-family: 'Courier New', monospace; background: #f5f5f5; padding: 2px 6px; border-radius: 3px; font-size: 13px; }
            pre  { background: #f5f5f5; border: 1px solid #ddd; border-radius: 4px; padding: 16px; overflow-x: auto; font-size: 13px; line-height: 1.5; margin: 0 0 16px; }
            pre code { background: none; padding: 0; }
            blockquote { border-left: 4px solid #e8320a; margin: 0 0 14px; padding: 8px 16px; background: #fff8f6; color: #333; }
            table { width: 100%; border-collapse: collapse; margin: 0 0 16px; font-size: 13px; }
            th { background: #ffc900; font-weight: 800; text-align: left; padding: 8px 12px; border: 1px solid #000; }
            td { padding: 7px 12px; border: 1px solid #ccc; vertical-align: top; }
            tr:nth-child(even) td { background: #fafafa; }
            a  { color: #e8320a; }
            hr { border: none; border-top: 2px solid #eee; margin: 32px 0; }
            @media print {
              body { max-width: 100%; margin: 0; padding: 20px; }
              h1, h2 { page-break-after: avoid; }
              pre, blockquote, table { page-break-inside: avoid; }
              @page { margin: 20mm; }
            }
          </style>
        </head><body>${html}</body></html>`);
        win.document.close();
        setTimeout(() => { win.print(); }, 600);
        if (btn) { btn.textContent = 'PDF ↓'; btn.disabled = false; }
      })
      .catch(() => {
        if (btn) { btn.textContent = 'PDF ↓'; btn.disabled = false; }
        alert('Could not load the guide file. Make sure the deck is served from a local server (not opened as file://).');
      });
  },

  /* ─── 2. Deck → PDF ────────────────────────────────────────── */
  deckAsPDF() {
    const btn = document.querySelector('[onclick="DeckDownloads.deckAsPDF()"]');
    if (btn) { btn.textContent = 'Opening…'; btn.disabled = true; }

    // Collect all slide HTML + CSS from the live DOM
    const stage = document.getElementById('stage');
    const stageStyle = `
      @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;700;800&display=swap');
      :root {
        --paper:#ffffff; --cream:#ffc900; --ink:#000000;
        --muted:#333333; --red:#e8320a; --softred:#fff0ec;
        --green:#b185fa; --softgrn:#ede5ff;
      }
      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      body { font-family: 'Manrope', sans-serif; background: #fff; }
      .slide-page {
        width: 297mm; min-height: 167mm;
        padding: 16mm 20mm;
        background: #fff;
        page-break-after: always;
        position: relative;
        overflow: hidden;
        display: flex; flex-direction: column;
      }
      h1 { font-size: 42pt; font-weight: 800; line-height: .9; letter-spacing: -.05em; text-transform: uppercase; color:#000; margin:0 0 12px; }
      h2 { font-size: 22pt; font-weight: 800; line-height: 1.05; letter-spacing: -.04em; text-transform: uppercase; color:#000; margin:0 0 10px; }
      h3 { font-size: 14pt; font-weight: 800; letter-spacing: -.02em; text-transform: uppercase; color:#000; margin:0 0 6px; }
      p  { font-size: 10pt; line-height: 1.5; color:#333; margin:0 0 8px; max-width:100%; }
      strong { font-weight:700; color:#000; }
      .beat { opacity:1 !important; visibility:visible !important; }
      .slide-eyebrow { font-size:7pt; font-weight:800; color:#fff; background:#000; display:inline-block; padding:3px 8px; text-transform:uppercase; letter-spacing:2px; margin-bottom:8px; border-radius:999px; }
      .eg-box { border:2px solid #000; border-radius:5px; background:#fff; padding:6px 10px; font-family:monospace; font-size:8pt; line-height:1.4; box-shadow:3px 3px 0 #000; }
      .eg-box.accent { border-color:#e8320a; color:#e8320a; }
      .eg-arrow { font-size:14pt; font-weight:800; color:#e8320a; align-self:center; }
      .note-panel { border:1px dashed rgba(201,56,50,.35); border-radius:6px; padding:8px 12px; background:rgba(255,255,255,.55); }
      .scribble { display:inline-block; border:2px solid #000; background:#ffc900; padding:4px 10px; box-shadow:3px 3px 0 #000; transform:rotate(-1.5deg); font-size:11pt; font-weight:700; }
      @media print { .slide-page { page-break-after: always; } @page { size: A4 landscape; margin: 0; } }
    `;

    // Get all slide instances from the deck
    const slides = window.deck ? window.deck.slideInstances : [];
    let pagesHtml = '';

    slides.forEach((slideInstance, idx) => {
      // Fast-forward to show all beats
      const el = slideInstance.getElement().cloneNode(true);
      // Make all beats visible in the print copy
      el.querySelectorAll('.beat').forEach(b => {
        b.style.opacity = '1';
        b.style.visibility = 'visible';
      });
      // Remove icon placeholder divs that never rendered (they stay empty in clone)
      pagesHtml += `<div class="slide-page">
        <div style="font-size:7pt;font-weight:700;color:#aaa;text-transform:uppercase;letter-spacing:1px;margin-bottom:4px;">
          Slide ${idx + 1} of ${slides.length}
        </div>
        ${el.innerHTML}
      </div>`;
    });

    const win = window.open('', '_blank');
    win.document.write(`<!doctype html><html><head>
      <meta charset="utf-8">
      <title>RAG Deck — All Slides</title>
      <style>${stageStyle}</style>
    </head><body>${pagesHtml}</body></html>`);
    win.document.close();
    setTimeout(() => {
      win.print();
      if (btn) { btn.textContent = 'PDF ↓'; btn.disabled = false; }
    }, 800);
  },

  /* ─── 3. Deck → PPTX (screenshot each slide, embed as image) ── */
  /**
   * Strategy: use html2canvas to rasterize each live slide at 1680×945,
   * then PptxGenJS to place each image full-bleed on a 16:9 PPTX slide.
   * Result is pixel-identical to the deck — icons, colors, fonts, layout.
   */
  async deckAsPPTX() {
    const btn = document.getElementById('pptx-btn');
    const setLabel = t => { if (btn) { btn.textContent = t; btn.disabled = (t !== 'PPTX ↓'); } };

    if (typeof PptxGenJS === 'undefined' || typeof html2canvas === 'undefined') {
      alert('Required libraries (PptxGenJS / html2canvas) not loaded. Check your internet connection.');
      return;
    }

    setLabel('Capturing…');

    const deck        = window.deck;
    const slides      = deck.slideInstances;
    const total       = slides.length;
    const stage       = document.getElementById('stage');
    const container   = document.getElementById('slide-container');

    // Save current state so we can restore it
    const savedSlide = deck.currentSlide;
    const savedBeat  = deck.currentBeat;

    // Temporarily make the stage full-size unscaled for clean capture
    // (it's already 1680×945 in the DOM — scaling is CSS transform only)
    const images = [];

    for (let i = 0; i < total; i++) {
      setLabel(`${i + 1} / ${total}…`);

      // Activate slide and fast-forward all beats
      deck.currentSlide = i;
      deck.currentBeat  = slides[i].totalBeats;
      slides.forEach((s, si) => {
        s.getElement().classList.toggle('active', si === i);
      });
      slides[i].fastForwardTo(slides[i].totalBeats);

      // Small pause for icons/animations to settle
      await new Promise(r => setTimeout(r, 120));

      // Capture
      const canvas = await html2canvas(stage, {
        scale: 1,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        width: 1680,
        height: 945,
        windowWidth: 1680,
        windowHeight: 945,
        x: 0,
        y: 0,
        scrollX: 0,
        scrollY: 0,
        logging: false,
      });

      images.push(canvas.toDataURL('image/png'));
    }

    // Restore original state
    deck.currentSlide = savedSlide;
    deck.currentBeat  = savedBeat;
    slides.forEach((s, si) => {
      s.getElement().classList.toggle('active', si === savedSlide);
    });

    // Build PPTX — each slide is the captured image, full-bleed
    setLabel('Building…');
    const pptx  = new PptxGenJS();
    pptx.layout = 'LAYOUT_WIDE'; // 13.33 × 7.5 in, 16:9

    images.forEach((dataUrl, idx) => {
      const slide = pptx.addSlide();
      slide.addImage({
        data: dataUrl,
        x: 0, y: 0,
        w: '100%', h: '100%',
        sizing: { type: 'contain', w: 13.33, h: 7.5 }
      });
    });

    try {
      await pptx.writeFile({ fileName: 'RAG-Deck.pptx' });
    } catch (err) {
      console.error(err);
      alert('PPTX generation failed. See console for details.');
    }
    setLabel('PPTX ↓');
  },

  /* ─── Minimal Markdown → HTML converter ────────────────────── */
  _mdToHtml(md) {
    // Process line by line for block elements, then inline
    const lines = md.split('\n');
    let html = '';
    let inCode = false;
    let inTable = false;
    let inUl = false;
    let inOl = false;

    const closeList = () => {
      if (inUl) { html += '</ul>\n'; inUl = false; }
      if (inOl) { html += '</ol>\n'; inOl = false; }
    };
    const closeTable = () => {
      if (inTable) { html += '</tbody></table>\n'; inTable = false; }
    };

    for (let i = 0; i < lines.length; i++) {
      let line = lines[i];

      // Fenced code blocks
      if (line.startsWith('```')) {
        if (!inCode) {
          closeList(); closeTable();
          html += '<pre><code>';
          inCode = true;
        } else {
          html += '</code></pre>\n';
          inCode = false;
        }
        continue;
      }
      if (inCode) { html += DeckDownloads._esc(line) + '\n'; continue; }

      // Tables
      if (line.includes('|') && line.trim().startsWith('|')) {
        closeList();
        const cells = line.split('|').slice(1, -1).map(c => c.trim());
        const isHeader = !inTable;
        const isSep = cells.every(c => /^[-:]+$/.test(c));
        if (isSep) continue;
        if (isHeader) { html += '<table><thead><tr>'; cells.forEach(c => { html += `<th>${DeckDownloads._inline(c)}</th>`; }); html += '</tr></thead><tbody>\n'; inTable = true; }
        else { html += '<tr>'; cells.forEach(c => { html += `<td>${DeckDownloads._inline(c)}</td>`; }); html += '</tr>\n'; }
        continue;
      }
      if (inTable && !line.includes('|')) { closeTable(); }

      // Headings
      const hm = line.match(/^(#{1,4})\s+(.*)/);
      if (hm) {
        closeList(); closeTable();
        const level = hm[1].length;
        html += `<h${level}>${DeckDownloads._inline(hm[2])}</h${level}>\n`;
        continue;
      }

      // Horizontal rule
      if (/^---+$/.test(line.trim())) { closeList(); closeTable(); html += '<hr>\n'; continue; }

      // Unordered list
      const ulm = line.match(/^[-*+]\s+(.*)/);
      if (ulm) {
        closeTable();
        if (!inUl) { if (inOl) { html += '</ol>\n'; inOl = false; } html += '<ul>\n'; inUl = true; }
        html += `<li>${DeckDownloads._inline(ulm[1])}</li>\n`;
        continue;
      }

      // Ordered list
      const olm = line.match(/^\d+\.\s+(.*)/);
      if (olm) {
        closeTable();
        if (!inOl) { if (inUl) { html += '</ul>\n'; inUl = false; } html += '<ol>\n'; inOl = true; }
        html += `<li>${DeckDownloads._inline(olm[1])}</li>\n`;
        continue;
      }

      // Blockquote
      const bqm = line.match(/^>\s?(.*)/);
      if (bqm) { closeList(); closeTable(); html += `<blockquote>${DeckDownloads._inline(bqm[1])}</blockquote>\n`; continue; }

      // Empty line
      if (line.trim() === '') { closeList(); closeTable(); html += '\n'; continue; }

      // Paragraph
      closeList(); closeTable();
      html += `<p>${DeckDownloads._inline(line)}</p>\n`;
    }
    closeList(); closeTable();
    if (inCode) html += '</code></pre>\n';
    return html;
  },

  _inline(text) {
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>')
      .replace(/`(.+?)`/g, '<code>$1</code>')
      .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2">$1</a>');
  },

  _esc(text) {
    return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
};
