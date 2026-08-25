class NaiveWhyPayoffSlide {
  constructor(index, config) {
    this.index = index;
    this.totalBeats = 3; // 1: naive, 2: why it fails, 3: payoff/answer
    this.config = config;
    
    this.el = document.createElement('div');
    this.el.className = 'slide';
    
    this.el.innerHTML = `
      <h2 class="slide-title">${config.title}</h2>
      <div id="beat-1-${index}" class="beat beat-naive">
        <p><strong>Naive approach:</strong> ${config.naiveText}</p>
      </div>
      <div id="beat-2-${index}" class="beat beat-why" style="margin-top: 2rem;">
        <p><strong>Why it fails:</strong> ${config.whyText}</p>
      </div>
      <div id="beat-3-${index}" class="beat beat-payoff" style="margin-top: 2rem;">
        <p><strong>The answer:</strong> ${config.payoffText}</p>
      </div>
    `;
  }
  
  getElement() { return this.el; }
  
  revealBeat(n) {
    if (n === 0) {
      window.ghost.setState('idle');
      return;
    }
    const beatEl = this.el.querySelector(`#beat-${n}-${this.index}`);
    if (beatEl) beatEl.classList.add('revealed');
    
    if (n === 1) window.ghost.setState('curious');
    if (n === 2) window.ghost.setState('aha');
  }
  
  hideBeat(n) {
    if (n === 0) return;
    const beatEl = this.el.querySelector(`#beat-${n}-${this.index}`);
    if (beatEl) beatEl.classList.remove('revealed');
    
    if (n === 1) window.ghost.setState('idle');
    if (n === 2) window.ghost.setState('curious');
  }
  
  fastForwardTo(n) {
    for(let i = 1; i <= n; i++) {
      const beatEl = this.el.querySelector(`#beat-${i}-${this.index}`);
      if (beatEl) beatEl.classList.add('revealed');
    }
    if (n === 0) window.ghost.setState('idle');
    if (n === 1) window.ghost.setState('curious');
    if (n >= 2) window.ghost.setState('aha');
  }
}
