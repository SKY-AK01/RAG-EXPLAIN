class DenseListSlide {
  constructor(index, config) {
    this.index = index;
    this.config = config; // { title: string, items: [{ term, definition }] }
    this.totalBeats = config.items.length;
    
    this.el = document.createElement('div');
    this.el.className = 'slide';
    
    let itemsHtml = config.items.map((item, i) => `
      <div id="beat-${i+1}-${index}" class="beat beat-list-item" style="margin-top: 1rem; border-bottom: 1px solid #ddd; padding-bottom: 0.5rem;">
        <p><strong>${item.term}</strong> — ${item.definition}</p>
      </div>
    `).join('');

    this.el.innerHTML = `
      <h2 class="slide-title">${config.title}</h2>
      <div class="dense-list">
        ${itemsHtml}
      </div>
    `;
  }
  
  getElement() { return this.el; }
  
  revealBeat(n) {
    if (n === 0) {
      window.ghost.setState('idle'); // Minimized on dense list slides normally
      return;
    }
    const beatEl = this.el.querySelector(`#beat-${n}-${this.index}`);
    if (beatEl) beatEl.classList.add('revealed');
  }
  
  hideBeat(n) {
    if (n === 0) return;
    const beatEl = this.el.querySelector(`#beat-${n}-${this.index}`);
    if (beatEl) beatEl.classList.remove('revealed');
  }
  
  fastForwardTo(n) {
    for(let i = 1; i <= n; i++) {
      const beatEl = this.el.querySelector(`#beat-${i}-${this.index}`);
      if (beatEl) beatEl.classList.add('revealed');
    }
    window.ghost.setState('idle');
  }
}
