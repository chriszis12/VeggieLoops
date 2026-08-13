// Google Drive & Local Storage Autosave Service

class GoogleDriveService {
  constructor() {
    this.autoSaveInterval = 5 * 60 * 1000; // 5 minutes
    this.timer = null;
  }

  init() {
    this.startAutoSave();
  }

  async saveProject(projectName = 'VeggieLoops_Beat') {
    const projectData = {
      appName: "Veggie Loops - VL Studio",
      version: "1.0",
      bpm: window.audioEngine.bpm,
      channels: window.audioEngine.channels,
      timestamp: new Date().toISOString()
    };

    try {
      const response = await fetch('/api/projects/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ projectName, projectData })
      });

      const res = await response.json();
      if (res.success) {
        console.log(`[VL Studio] Project saved successfully: ${res.filename}`);
        alert(`Project saved successfully! (Saved as: ${res.filename})`);
      } else {
        console.error('Save failed:', res.error);
        this.saveToLocalStorage(projectData);
      }
    } catch (err) {
      console.warn('Network error, saving to browser LocalStorage instead:', err);
      this.saveToLocalStorage(projectData);
    }
  }

  saveToLocalStorage(data) {
    localStorage.setItem('vlstudio_project_backup', JSON.stringify(data));
    alert('Project saved locally to browser storage!');
  }

  startAutoSave() {
    this.timer = setInterval(() => {
      console.log('[VL Studio] Auto-saving project...');
      this.saveProject('AutoSave_Project');
    }, this.autoSaveInterval);
  }
}

window.googleDriveService = new GoogleDriveService();
