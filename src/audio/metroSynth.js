// Web Audio API Generative Synthesizer & Polyrhythmic Sequencer for Atlas 3D CDMX
// Pure Web Audio API (zero external dependencies)

const SCALES = {
  pentatonic_minor: { name: 'Pentatónica Menor', notes: [0, 3, 5, 7, 10, 12, 15, 17, 19, 22, 24] },
  dorian: { name: 'Dórica (Ambient)', notes: [0, 2, 3, 5, 7, 9, 10, 12, 14, 15, 17, 19] },
  lydian: { name: 'Lidia (Espacial)', notes: [0, 2, 4, 6, 7, 9, 11, 12, 14, 16, 18, 19] },
  prehispanic: { name: 'Prehispánica (Pent. Mayor)', notes: [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24] },
};

const midiToFreq = (midi) => 440 * Math.pow(2, (midi - 69) / 12);

class MetroSynthEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.delay = null;
    this.delayFeedback = null;
    this.delayWet = null;
    this.droneOsc = null;
    this.droneGain = null;
    this.enabled = false;
    this.autoGen = true;
    this.droneOn = false;
    this.scaleKey = 'pentatonic_minor';
    this.volume = 0.45;
    this.space = 0.4;
    this.autoTimer = null;
    this.step = 0;
  }

  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    this.ctx = new AudioCtx();

    this.master = this.ctx.createGain();
    this.master.gain.value = this.volume;

    // Stereo-feel feedback delay (space/reverb vibe)
    this.delay = this.ctx.createDelay(1.0);
    this.delay.delayTime.value = 0.36;
    this.delayFeedback = this.ctx.createGain();
    this.delayFeedback.gain.value = 0.42;
    this.delayWet = this.ctx.createGain();
    this.delayWet.gain.value = this.space;

    const delayFilter = this.ctx.createBiquadFilter();
    delayFilter.type = 'lowpass';
    delayFilter.frequency.value = 2200;

    this.delay.connect(delayFilter);
    delayFilter.connect(this.delayFeedback);
    this.delayFeedback.connect(this.delay);
    delayFilter.connect(this.delayWet);
    this.delayWet.connect(this.master);
    this.master.connect(this.ctx.destination);
  }

  setEnabled(on) {
    this.enabled = on;
    if (on) {
      this.init();
      this.updateDrone();
      this.startAutoGen();
    } else {
      this.stopAutoGen();
      this.stopDrone();
    }
  }

  setScale(key) {
    if (SCALES[key]) this.scaleKey = key;
  }

  setVolume(v) {
    this.volume = v;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(v, this.ctx.currentTime, 0.05);
    }
  }

  setSpace(v) {
    this.space = v;
    if (this.delayWet && this.ctx) {
      this.delayWet.gain.setTargetAtTime(v, this.ctx.currentTime, 0.05);
    }
  }

  setDrone(on) {
    this.droneOn = on;
    this.updateDrone();
  }

  setAutoGen(on) {
    this.autoGen = on;
    if (this.enabled && on) this.startAutoGen();
    else this.stopAutoGen();
  }

  updateDrone() {
    if (!this.ctx) return;
    if (this.enabled && this.droneOn) {
      if (!this.droneOsc) {
        this.droneOsc = this.ctx.createOscillator();
        const subOsc = this.ctx.createOscillator();
        const filter = this.ctx.createBiquadFilter();
        this.droneGain = this.ctx.createGain();

        this.droneOsc.type = 'sawtooth';
        this.droneOsc.frequency.value = midiToFreq(36); // C2 deep drainage drone
        subOsc.type = 'sine';
        subOsc.frequency.value = midiToFreq(43); // G2 fifth

        filter.type = 'lowpass';
        filter.frequency.value = 220;
        filter.Q.value = 4;

        this.droneGain.gain.value = 0.001;
        this.droneGain.gain.linearRampToValueAtTime(0.14, this.ctx.currentTime + 1.5);

        this.droneOsc.connect(filter);
        subOsc.connect(filter);
        filter.connect(this.droneGain);
        this.droneGain.connect(this.master);

        this.droneOsc.start();
        subOsc.start();
        this.droneOsc._sub = subOsc;
      }
    } else {
      this.stopDrone();
    }
  }

  stopDrone() {
    if (this.droneOsc && this.ctx) {
      try {
        this.droneGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.25);
        const o = this.droneOsc;
        setTimeout(() => {
          try { o.stop(); o._sub?.stop(); } catch {}
        }, 400);
      } catch {}
      this.droneOsc = null;
      this.droneGain = null;
    }
  }

  playNote({ degree = 0, octave = 4, type = 'triangle', duration = 0.55, gain = 0.16, filterFreq = 2600 }) {
    if (!this.enabled || !this.ctx) return;
    const scale = SCALES[this.scaleKey] || SCALES.pentatonic_minor;
    const semi = scale.notes[Math.abs(degree) % scale.notes.length];
    const midi = 12 * octave + semi;
    const freq = midiToFreq(midi);
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(filterFreq, now);
    filter.frequency.exponentialRampToValueAtTime(320, now + duration);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(gain, now + 0.015);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(env);
    env.connect(this.master);
    env.connect(this.delay);

    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  triggerMarker(marker, eraYear = 2026) {
    if (!this.enabled) return;
    this.init();
    const hash = (marker?.name || 'CDMX').split('').reduce((a, c) => a + c.charCodeAt(0), 0);
    const isAncient = eraYear <= 1628;

    if (marker?.markerType === 'archaeology' || marker?.markerType === 'monument') {
      // Rich triad chord
      [0, 2, 4].forEach((offset, i) => {
        setTimeout(() => {
          this.playNote({
            degree: hash + offset,
            octave: isAncient ? 4 : 5,
            type: isAncient ? 'sine' : 'triangle',
            duration: 1.4,
            gain: 0.12,
            filterFreq: isAncient ? 1400 : 3200,
          });
        }, i * 65);
      });
    } else if (marker?.markerType === 'drainage') {
      this.playNote({ degree: hash, octave: 2, type: 'sawtooth', duration: 1.6, gain: 0.22, filterFreq: 480 });
    } else {
      // Metro station / transit
      const level = marker?.primaryLevel;
      const octave = level === 'deep' ? 3 : level === 'elevated' ? 5 : 4;
      const type = level === 'deep' ? 'sawtooth' : level === 'elevated' ? 'sine' : 'triangle';
      this.playNote({ degree: hash, octave, type, duration: 0.75, gain: 0.18, filterFreq: 2800 });
      if (marker?.lines?.length > 1) {
        // Transfer hub plays a fifth harmony!
        setTimeout(() => {
          this.playNote({ degree: hash + 3, octave: octave + 1, type: 'sine', duration: 0.9, gain: 0.11, filterFreq: 3600 });
        }, 55);
      }
    }
  }

  startAutoGen() {
    this.stopAutoGen();
    if (!this.enabled || !this.autoGen) return;
    this.autoTimer = setInterval(() => {
      if (!this.enabled || !this.autoGen) return;
      this.step++;
      // Polyrhythmic generative metro pulses
      if (this.step % 2 === 0) {
        this.playNote({ degree: (this.step * 3) % 11, octave: 4, type: 'triangle', duration: 0.5, gain: 0.09, filterFreq: 2400 });
      }
      if (this.step % 5 === 0) {
        this.playNote({ degree: (this.step * 2) % 7, octave: 3, type: 'sawtooth', duration: 1.1, gain: 0.11, filterFreq: 750 });
      }
      if (this.step % 7 === 0) {
        this.playNote({ degree: (this.step * 5) % 11, octave: 5, type: 'sine', duration: 0.85, gain: 0.08, filterFreq: 4200 });
      }
    }, 340);
  }

  stopAutoGen() {
    if (this.autoTimer) {
      clearInterval(this.autoTimer);
      this.autoTimer = null;
    }
  }
}

export const metroSynth = new MetroSynthEngine();
export const SYNTH_SCALES = SCALES;
