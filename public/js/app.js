// Master Application Controller for Veggie Loops (VL Studio)

document.addEventListener('DOMContentLoaded', () => {
  console.log('Initializing Veggie Loops (VL Studio)...');

  // Initialize UI Components
  const patternGrid = new window.PatternGrid('channel-rack');
  const mixerConsole = new window.MixerConsole('mixer-channels');
  const arrangementView = new window.ArrangementView();
  const libraryBrowser = new window.LibraryBrowser('library-tree');

  patternGrid.render();
  mixerConsole.render();
  arrangementView.render();
  libraryBrowser.render();

  window.googleDriveService.init();

  // Transport Controls
  const btnPlay = document.getElementById('btn-play');
  const btnPause = document.getElementById('btn-pause');
  const btnStop = document.getElementById('btn-stop');
  const btnRecord = document.getElementById('btn-record');
  const bpmInput = document.getElementById('bpm-input');

  btnPlay.addEventListener('click', () => {
    window.audioEngine.play();
    btnPlay.classList.add('active');
  });

  btnPause.addEventListener('click', () => {
    window.audioEngine.pause();
    btnPlay.classList.remove('active');
  });

  btnStop.addEventListener('click', () => {
    window.audioEngine.stop();
    btnPlay.classList.remove('active');
  });

  btnRecord.addEventListener('click', () => {
    btnRecord.classList.toggle('active');
  });

  bpmInput.addEventListener('change', (e) => {
    const val = parseFloat(e.target.value) || 160.0;
    window.audioEngine.bpm = val;
  });

  // Audio Engine Step Callback
  window.audioEngine.onStep((step) => {
    patternGrid.highlightStep(step);
    
    // Update position timer
    const timeDisplay = document.getElementById('time-display');
    const secs = Math.floor((step * (60 / window.audioEngine.bpm / 4)));
    timeDisplay.textContent = `0:00:${secs < 10 ? '0' + secs : secs}`;
  });

  // Save / Import Buttons
  document.getElementById('btn-save-drive').addEventListener('click', () => {
    window.googleDriveService.saveProject();
  });

  const fileInput = document.getElementById('file-input');
  document.getElementById('btn-import-file').addEventListener('click', () => {
    fileInput.click();
  });

  fileInput.addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const ext = file.name.split('.').pop().toLowerCase();
    const arrayBuffer = await file.arrayBuffer();

    if (ext === 'flp') {
      try {
        const parsed = window.FLPParser.parse(arrayBuffer);
        window.audioEngine.bpm = parsed.bpm;
        bpmInput.value = parsed.bpm.toFixed(2);
        window.audioEngine.channels = parsed.channels;
        patternGrid.render();
        alert(`Successfully imported FL Studio project (.flp): ${file.name}`);
      } catch (err) {
        alert('Error parsing .flp file: ' + err.message);
      }
    } else if (ext === 'vlp' || ext === 'json') {
      try {
        const jsonText = new TextDecoder().decode(arrayBuffer);
        const data = JSON.parse(jsonText);
        if (data.bpm) {
          window.audioEngine.bpm = data.bpm;
          bpmInput.value = data.bpm.toFixed(2);
        }
        if (data.channels) {
          window.audioEngine.channels = data.channels;
          patternGrid.render();
        }
        alert(`Loaded Veggie Loops project (.vlp): ${file.name}`);
      } catch (err) {
        alert('Invalid .vlp project file');
      }
    } else if (ext === 'fst') {
      window.FSTParser.parse(arrayBuffer);
      alert(`Loaded FL Studio Plugin Preset (.fst): ${file.name}`);
    } else {
      alert(`Loaded Audio Sample: ${file.name}`);
    }
  });

  // Settings Modal Controls
  const settingsModal = document.getElementById('settings-modal');
  document.getElementById('btn-settings').addEventListener('click', () => {
    settingsModal.style.display = 'flex';
  });

  document.getElementById('close-settings').addEventListener('click', () => {
    settingsModal.style.display = 'none';
  });

  document.getElementById('modal-drive-auth').addEventListener('click', () => {
    window.location.href = '/api/drive/auth';
  });

  // Keyboard Shortcuts (Space bar to play/pause)
  document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && e.target.tagName !== 'INPUT') {
      e.preventDefault();
      if (window.audioEngine.isPlaying) {
        window.audioEngine.pause();
        btnPlay.classList.remove('active');
      } else {
        window.audioEngine.play();
        btnPlay.classList.add('active');
      }
    }
  });
});
