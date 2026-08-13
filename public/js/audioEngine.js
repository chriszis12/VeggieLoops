// Veggie Loops - Audio Engine using Web Audio API

class AudioEngine {
  constructor() {
    this.ctx = null;
    this.bpm = 160.0;
    this.isPlaying = false;
    this.currentStep = 0;
    this.totalSteps = 16;
    this.masterGain = null;
    this.channels = [];
    this.mixerNodes = [];
    this.fxChain = [];
    this.timerId = null;
    this.listeners = [];
  }

  init() {
    if (this.ctx) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    this.ctx = new AudioContext();

    // Master Gain
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.8;

    // Master Analyser
    this.masterAnalyser = this.ctx.createAnalyser();
    this.masterAnalyser.fftSize = 64;

    this.masterGain.connect(this.masterAnalyser);
    this.masterAnalyser.connect(this.ctx.destination);

    // Initialize default channels matching FL Studio Pattern Grid image
    this.setupDefaultChannels();
  }

  setupDefaultChannels() {
    const defaultTracks = [
      { id: 1, name: "Don't Blame Me", type: "kick", color: "#d85888", steps: [1,0,0,0, 1,0,0,0, 1,0,0,0, 1,0,0,0] },
      { id: 2, name: "Darkmatter Freestyle", type: "snare", color: "#d85888", steps: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0] },
      { id: 3, name: "Carl H loop", type: "hihat", color: "#d85888", steps: [1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1] },
      { id: 4, name: "WHHOOP", type: "synth", color: "#d85888", steps: [0,0,1,0, 0,0,1,0, 0,0,1,0, 0,1,0,1] }
    ];

    this.channels = defaultTracks;

    // Setup Mixer Routing for 8 tracks
    for (let i = 0; i < 8; i++) {
      const gain = this.ctx.createGain();
      const panner = this.ctx.createStereoPanner ? this.ctx.createStereoPanner() : null;
      const analyser = this.ctx.createAnalyser();
      analyser.fftSize = 32;

      gain.gain.value = 0.8;
      if (panner) {
        gain.connect(panner);
        panner.connect(analyser);
      } else {
        gain.connect(analyser);
      }
      analyser.connect(this.masterGain);

      this.mixerNodes.push({ gain, panner, analyser, volume: 0.8, mute: false });
    }
  }

  play() {
    this.init();
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    this.isPlaying = true;
    this.currentStep = 0;
    this.scheduler();
  }

  pause() {
    this.isPlaying = false;
    if (this.timerId) clearTimeout(this.timerId);
  }

  stop() {
    this.isPlaying = false;
    if (this.timerId) clearTimeout(this.timerId);
    this.currentStep = 0;
    this.notifyStep(0);
  }

  scheduler() {
    if (!this.isPlaying) return;

    this.triggerStep(this.currentStep);
    this.notifyStep(this.currentStep);

    this.currentStep = (this.currentStep + 1) % this.totalSteps;

    // Calculate time per sixteenth note in ms
    const stepTime = (60 / this.bpm / 4) * 1000;
    this.timerId = setTimeout(() => this.scheduler(), stepTime);
  }

  triggerStep(step) {
    this.channels.forEach((ch, idx) => {
      if (ch.steps[step]) {
        this.playSound(ch.type, idx);
      }
    });
  }

  playSound(type, channelIdx = 0) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const dest = this.mixerNodes[channelIdx] ? this.mixerNodes[channelIdx].gain : this.masterGain;

    if (type === 'kick') {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(150, now);
      osc.frequency.exponentialRampToValueAtTime(0.01, now + 0.3);
      gain.gain.setValueAtTime(1, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
      osc.connect(gain);
      gain.connect(dest);
      osc.start(now);
      osc.stop(now + 0.3);
    } else if (type === 'snare') {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(250, now);
      gain.gain.setValueAtTime(0.7, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
      osc.connect(gain);
      gain.connect(dest);
      osc.start(now);
      osc.stop(now + 0.2);
    } else if (type === 'hihat') {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(8000, now);
      gain.gain.setValueAtTime(0.3, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.05);
      osc.connect(gain);
      gain.connect(dest);
      osc.start(now);
      osc.stop(now + 0.05);
    } else {
      // Synth / Whoop / Synth Lead
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(640, now + 0.15);
      gain.gain.setValueAtTime(0.4, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
      osc.connect(gain);
      gain.connect(dest);
      osc.start(now);
      osc.stop(now + 0.25);
    }
  }

  onStep(cb) {
    this.listeners.push(cb);
  }

  notifyStep(step) {
    this.listeners.forEach(cb => cb(step));
  }
}

window.audioEngine = new AudioEngine();
