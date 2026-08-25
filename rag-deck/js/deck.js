class Deck {
  constructor(config) {
    this.container       = document.getElementById(config.containerId);
    this.slides          = config.slides;
    this.currentSlide    = 0;
    this.currentBeat     = 0;
    this.slideInstances  = [];

    this._progressBar = document.getElementById('progress-bar');
    this._counter     = document.getElementById('slide-counter');

    this.init();
  }

  init() {
    this.setupScaling();
    window.addEventListener('resize', () => this.setupScaling());

    this.slides.forEach((SlideClass, i) => {
      const slide = new SlideClass(i);
      this.slideInstances.push(slide);
      this.container.appendChild(slide.getElement());
    });

    this.bindEvents();
    this.renderSlide();
  }

  setupScaling() {
    const stage  = document.getElementById('stage');
    const scaleX = window.innerWidth  / 1680;
    const scaleY = window.innerHeight / 945;
    const scale  = Math.min(scaleX, scaleY);
    stage.style.setProperty('--scale', scale);
    stage.style.transform = `scale(${scale})`;
  }

  bindEvents() {
    document.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); this.advance(); }
      if (e.key === 'ArrowLeft')                   { e.preventDefault(); this.back();    }
    });
    document.addEventListener('click', e => {
      if (e.target.closest('.stage-control')) return;
      this.advance();
    });
  }

  advance() {
    const slide = this.slideInstances[this.currentSlide];
    if (this.currentBeat < slide.totalBeats) {
      this.currentBeat++;
      slide.revealBeat(this.currentBeat);
    } else if (this.currentSlide < this.slideInstances.length - 1) {
      this.currentSlide++;
      this.currentBeat = 0;
      this.renderSlide();
    }
    this.updateChrome();
  }

  back() {
    if (this.currentBeat > 0) {
      const slide = this.slideInstances[this.currentSlide];
      slide.hideBeat(this.currentBeat);
      this.currentBeat--;
    } else if (this.currentSlide > 0) {
      this.currentSlide--;
      this.currentBeat = this.slideInstances[this.currentSlide].totalBeats;
      this.renderSlide();
      this.slideInstances[this.currentSlide].fastForwardTo(this.currentBeat);
    }
    this.updateChrome();
  }

  renderSlide() {
    this.slideInstances.forEach((s, i) => {
      s.getElement().classList.toggle('active', i === this.currentSlide);
    });
    // Ghost is temporarily paused
    // if (window.ghost) window.ghost.setState('idle');
    this.updateChrome();
  }

  updateChrome() {
    const total = this.slideInstances.length;
    const pct   = ((this.currentSlide) / (total - 1)) * 100;
    if (this._progressBar) this._progressBar.style.width = pct + '%';
    if (this._counter)
      this._counter.textContent = `${this.currentSlide + 1} / ${total}`;
  }
}
