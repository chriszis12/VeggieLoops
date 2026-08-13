// Studio Console (Mixer & FX Rack Visualizer)

class MixerConsole {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.selectedChannel = 0;
  }

  render() {
    if (!this.container) return;
    this.container.innerHTML = '';

    const labels = ['M', '1', '2', '3', '4', '5', '6', '7', 'M'];

    labels.forEach((label, idx) => {
      const strip = document.createElement('div');
      strip.className = `mixer-strip ${label === 'M' ? 'master-strip' : ''}`;

      const name = document.createElement('div');
      name.className = 'strip-name';
      name.textContent = label;

      // Meter
      const meter = document.createElement('div');
      meter.className = 'strip-meter';
      const fill = document.createElement('div');
      fill.className = 'meter-fill';
      fill.id = `meter-fill-${idx}`;
      meter.appendChild(fill);

      // Fader Slider
      const fader = document.createElement('input');
      fader.type = 'range';
      fader.className = 'strip-fader';
      fader.min = 0;
      fader.max = 100;
      fader.value = 80;
      fader.addEventListener('input', (e) => {
        const val = e.target.value / 100;
        if (window.audioEngine.mixerNodes[idx]) {
          window.audioEngine.mixerNodes[idx].gain.gain.value = val;
        }
      });

      strip.appendChild(name);
      strip.appendChild(meter);
      strip.appendChild(fader);

      strip.addEventListener('click', () => {
        this.selectedChannel = idx;
        document.querySelectorAll('.mixer-strip').forEach(s => s.style.borderColor = '#252b4b');
        strip.style.borderColor = '#30c5d2';
      });

      this.container.appendChild(strip);
    });

    this.drawEQCanvas();
    this.startMeterAnimation();
  }

  drawEQCanvas() {
    const canvas = document.getElementById('eq-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;

    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = '#2b395e';
    ctx.lineWidth = 1;

    // Grid lines
    for (let x = 0; x < w; x += 30) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }

    // EQ Curve
    ctx.strokeStyle = '#30c5d2';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.6);
    ctx.bezierCurveTo(w * 0.25, h * 0.2, w * 0.5, h * 0.8, w * 0.75, h * 0.3);
    ctx.lineTo(w, h * 0.5);
    ctx.stroke();
  }

  startMeterAnimation() {
    setInterval(() => {
      for (let i = 0; i < 9; i++) {
        const fill = document.getElementById(`meter-fill-${i}`);
        if (fill) {
          if (window.audioEngine.isPlaying) {
            const h = Math.floor(Math.random() * 50) + 30;
            fill.style.height = `${h}%`;
          } else {
            fill.style.height = `0%`;
          }
        }
      }
    }, 100);
  }
}

window.MixerConsole = MixerConsole;
