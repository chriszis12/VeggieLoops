// Arrangement View (Playlist Timeline)

class ArrangementView {
  constructor() {
    this.rulerBars = document.getElementById('ruler-bars');
    this.tracksContainer = document.getElementById('playlist-tracks');
  }

  render() {
    if (!this.rulerBars || !this.tracksContainer) return;

    // Render Timeline Ruler Bars (0, 2, 6, 12, 16, 17, 19, 20, 21)
    this.rulerBars.innerHTML = '';
    const barNumbers = [0, 2, 4, 6, 8, 10, 12, 14, 16, 17, 19, 20, 21, 22, 24];
    barNumbers.forEach(num => {
      const bar = document.createElement('div');
      bar.className = 'ruler-bar-num';
      bar.textContent = num;
      this.rulerBars.appendChild(bar);
    });

    // Tracks & Clips matching Image 0
    const tracksData = [
      {
        name: 'Track 3',
        clips: [
          { type: 'audio', title: '= Don't Blame Me', left: 0, width: 110 },
          { type: 'audio', title: '= Carl Hultgre liis', left: 115, width: 110 },
          { type: 'audio', title: '= Carl Hultgre nct', left: 230, width: 100 },
          { type: 'audio', title: '= Carl Hallg...nct', left: 335, width: 90 }
        ]
      },
      {
        name: 'Track 3',
        clips: []
      },
      {
        name: 'Track 6',
        clips: [
          { type: 'audio', title: '= WHOOP IL_01', left: 230, width: 195 }
        ]
      },
      {
        name: 'Track 6',
        clips: [
          { type: 'audio', title: '= KIHOOP IL_01', left: 0, width: 220 }
        ]
      },
      {
        name: 'Track 10',
        clips: []
      },
      {
        name: 'Track 10',
        clips: [
          { type: 'pattern', title: '3 3 3', left: 340, width: 25 },
          { type: 'pattern', title: '3 3 3', left: 370, width: 25 },
          { type: 'pattern', title: '3 3 3', left: 400, width: 25 }
        ]
      },
      {
        name: 'Track 11',
        clips: [
          { type: 'pattern', title: '3 3 3', left: 350, width: 25 },
          { type: 'pattern', title: '3 3 3', left: 380, width: 25 },
          { type: 'pattern', title: '3 3 3', left: 410, width: 25 }
        ]
      }
    ];

    this.tracksContainer.innerHTML = '';
    tracksData.forEach(tr => {
      const row = document.createElement('div');
      row.className = 'playlist-track-row';

      const header = document.createElement('div');
      header.className = 'playlist-track-header';
      header.textContent = tr.name;

      const lane = document.createElement('div');
      lane.className = 'playlist-track-lane';

      tr.clips.forEach(c => {
        const clipEl = document.createElement('div');
        clipEl.className = `clip ${c.type}-clip`;
        clipEl.style.left = `${c.left}px`;
        clipEl.style.width = `${c.width}px`;

        if (c.type === 'audio') {
          clipEl.innerHTML = `<span>${c.title}</span><svg class="waveform-svg" viewBox="0 0 100 20"><path d="M0,10 Q10,0 20,10 T40,10 T60,10 T80,10 T100,10" fill="none" stroke="#68d8ee" stroke-width="2"/></svg>`;
        } else {
          clipEl.innerHTML = `<span>${c.title}</span>`;
        }

        lane.appendChild(clipEl);
      });

      row.appendChild(header);
      row.appendChild(lane);
      this.tracksContainer.appendChild(row);
    });
  }
}

window.ArrangementView = ArrangementView;
