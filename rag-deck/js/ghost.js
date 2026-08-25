/**
 * Ghost — loads the SVG rig once, then toggles state layers by
 * showing/hiding the matching <g class="ghost-state-{name}"> group.
 * No API calls at runtime. No key in any committed file.
 */
class Ghost {
  constructor() {
    this.container = document.getElementById('ghost-container');
    this._state = 'idle';
    this._svg = null;
    this._load();
  }

  _load() {
    fetch('assets/ghost/ghost.svg')
      .then(r => r.text())
      .then(html => {
        this.container.innerHTML = html;
        this._svg = this.container.querySelector('svg');
        this._applyState(this._state);
      })
      .catch(() => {
        // Graceful fallback: tiny ink circle so layout doesn't break
        this.container.innerHTML =
          '<svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg">' +
          '<circle cx="50" cy="60" r="34" stroke="#1b1916" stroke-width="2.5" fill="#fbf6ec"/>' +
          '<circle cx="38" cy="54" r="4" fill="#1b1916"/>' +
          '<circle cx="62" cy="54" r="4" fill="#1b1916"/>' +
          '</svg>';
      });
  }

  _applyState(state) {
    if (!this._svg) return;
    const all = this._svg.querySelectorAll('.ghost-state');
    all.forEach(g => g.setAttribute('display', 'none'));
    const target = this._svg.querySelector(`.ghost-state-${state}`);
    if (target) target.setAttribute('display', '');

    // Drive container animation class
    this.container.className = `state-${state}`;
  }

  setState(state) {
    if (this._state === state) return;
    this._state = state;
    this._applyState(state);
  }

  hide() { this.container.style.opacity = '0'; }
  show() { this.container.style.opacity = '1'; }
}

window.ghost = new Ghost();
