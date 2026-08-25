/**
 * Icons — fetches SVG files from /assets/icons/, injects inline, triggers draw-on.
 * All SVGs are baked into the repo at build time — no runtime API calls, no keys.
 *
 * Cache: fetched SVGs are stored in Icons._cache so each file is only fetched once.
 */
const Icons = {
  _cache: {},

  /**
   * Fetch an icon SVG (with caching) and inject it into a DOM element.
   * Adds class="draw-on" to the <svg> element and calls drawOnSvg() to set path lengths.
   *
   * @param {string|Element} target  – element id string or DOM element
   * @param {string}         name    – filename without .svg (e.g. 'doc', 'brain')
   * @param {object}         opts    – { size, strokeOverride }
   */
  async render(target, name, opts = {}) {
    const el = typeof target === 'string'
      ? document.getElementById(target)
      : target;
    if (!el) return;

    let svg = this._cache[name];
    if (!svg) {
      try {
        const res = await fetch(`assets/icons/${name}.svg`);
        if (!res.ok) throw new Error(res.status);
        svg = await res.text();
        this._cache[name] = svg;
      } catch (e) {
        // Graceful fallback: grey placeholder square
        el.innerHTML = `<svg viewBox="0 0 64 64" width="64" height="64"
          stroke="#686158" fill="none" stroke-width="2.5"
          stroke-linecap="round" stroke-linejoin="round">
          <rect x="8" y="8" width="48" height="48" rx="6"/>
          <path d="M20 32h24M32 20v24"/>
        </svg>`;
        return;
      }
    }

    // Parse and enhance the SVG
    const parser = new DOMParser();
    const doc    = parser.parseFromString(svg, 'image/svg+xml');
    const svgEl  = doc.querySelector('svg');
    if (!svgEl) return;

    // Apply size if requested
    const size = opts.size || 72;
    svgEl.setAttribute('width',  size);
    svgEl.setAttribute('height', size);

    // Add draw-on class to trigger CSS animation
    svgEl.classList.add('draw-on');

    // Inject
    el.innerHTML = svgEl.outerHTML;

    // Measure actual path lengths for accurate animation timing
    const injected = el.querySelector('svg');
    this.drawOnSvg(injected);
  },

  /**
   * Set --path-len on each stroke element so drawOn animation is accurate.
   */
  drawOnSvg(svgEl) {
    if (!svgEl) return;
    let delay = 0;
    svgEl.querySelectorAll('path, circle, ellipse, rect, polyline, line').forEach(el => {
      try {
        const len = Math.ceil(el.getTotalLength ? el.getTotalLength() : 400);
        el.style.setProperty('--path-len', len);
        el.style.strokeDasharray  = len;
        el.style.strokeDashoffset = len;
        el.style.animationDelay   = `${delay}s`;
        delay += 0.06;
      } catch (_) {}
    });
  }
};
