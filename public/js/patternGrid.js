// Pattern Grid (Channel Rack & Step Sequencer)

class PatternGrid {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
  }

  render() {
    if (!this.container) return;
    this.container.innerHTML = '';

    window.audioEngine.channels.forEach((ch, chIdx) => {
      const row = document.createElement('div');
      row.className = 'channel-row';

      // Controls (LED, Button)
      const controls = document.createElement('div');
      controls.className = 'channel-controls';

      const led = document.createElement('div');
      led.className = 'led-indicator';

      const btn = document.createElement('button');
      btn.className = 'channel-btn';
      btn.textContent = ch.name;
      btn.title = `Click to play sample preview: ${ch.name}`;
      btn.addEventListener('click', () => {
        window.audioEngine.playSound(ch.type, chIdx);
      });

      controls.appendChild(led);
      controls.appendChild(btn);

      // Step Sequencer Grid (16 Steps in 4x4 Groups)
      const grid = document.createElement('div');
      grid.className = 'step-sequencer-grid';

      for (let s = 0; s < 16; s++) {
        const stepBtn = document.createElement('div');
        const groupClass = Math.floor(s / 4) % 2 === 0 ? 'group-A' : 'group-B';
        stepBtn.className = `step-btn ${groupClass} ${ch.steps[s] ? 'active' : ''}`;
        stepBtn.dataset.channel = chIdx;
        stepBtn.dataset.step = s;

        stepBtn.addEventListener('click', () => {
          ch.steps[s] = ch.steps[s] ? 0 : 1;
          stepBtn.classList.toggle('active');
        });

        grid.appendChild(stepBtn);
      }

      row.appendChild(controls);
      row.appendChild(grid);
      this.container.appendChild(row);
    });
  }

  highlightStep(step) {
    const allSteps = this.container.querySelectorAll('.step-btn');
    allSteps.forEach(btn => {
      if (parseInt(btn.dataset.step) === step) {
        btn.style.borderColor = '#ffffff';
      } else {
        btn.style.borderColor = '';
      }
    });
  }
}

window.PatternGrid = PatternGrid;
