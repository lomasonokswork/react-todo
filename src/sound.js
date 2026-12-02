// Tiny synth made with the Web Audio API (no audio files needed)

let ctx;
let master;

function audio() {
  if (!ctx) {
    ctx = new AudioContext();
    master = ctx.createGain();
    master.gain.value = 0.45;
    master.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, length, type = 'square', volume = 0.15, filterFreq = 4000) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const filter = ctx.createBiquadFilter();
  osc.type = type;
  osc.frequency.value = freq;
  filter.type = 'lowpass';
  filter.frequency.value = filterFreq;
  gain.gain.setValueAtTime(volume, start);
  gain.gain.exponentialRampToValueAtTime(0.001, start + length);
  osc.connect(filter).connect(gain).connect(master);
  osc.start(start);
  osc.stop(start + length);
}

// Short "blip" when a task is checked. Higher pitch for each finished task.
export function blip(step = 0) {
  audio();
  const t = ctx.currentTime;
  const base = 523.25 * Math.pow(2, (step * 4) / 12);
  tone(base, t, 0.15, 'square', 0.12);
  tone(base * 1.5, t + 0.07, 0.2, 'square', 0.1);
}

// Party song: drop your own copy of "The Sound of Silence" into
// public/sound-of-silence.mp3. If the file is missing, a quiet synth loop plays instead.
const PARTY_SONG = `${import.meta.env.BASE_URL}sound-of-silence.mp3`;
const SONG_BPM = 106;
const SONG_START = 60; // seconds: skip the first minute

// Plays the party song and calls onBeat in time with it. Returns a function that stops it.
export function startPartyMusic(onBeat) {
  let stopped = false;
  let stopFallback = null;

  const song = new Audio(PARTY_SONG);
  song.volume = 0.6;
  song.currentTime = SONG_START;
  // loop back to the 1-minute mark instead of the very start
  song.addEventListener('ended', () => {
    song.currentTime = SONG_START;
    song.play();
  });

  // gentle pulse every 2 beats
  const beatTimer = setInterval(() => {
    if (!song.paused) onBeat?.();
  }, (60000 / SONG_BPM) * 2);

  song.play().catch(() => {
    if (!stopped) stopFallback = startFallbackMusic(onBeat);
  });

  return () => {
    stopped = true;
    song.pause();
    clearInterval(beatTimer);
    stopFallback?.();
  };
}

// Slow, quiet minor-key loop (Dm - C - Bb - C), used when the song file is missing.
function startFallbackMusic(onBeat) {
  audio();
  const beatLength = 60 / 72;
  const chords = [
    [146.83, 174.61, 220], // Dm
    [130.81, 164.81, 196], // C
    [116.54, 146.83, 174.61], // Bb
    [130.81, 164.81, 196], // C
  ];

  let step = 0;
  let next = ctx.currentTime + 0.05;

  const schedule = () => {
    while (next < ctx.currentTime + 0.2) {
      const chord = chords[Math.floor(step / 4) % chords.length];
      if (step % 4 === 0) chord.forEach((f) => tone(f, next, beatLength * 4, 'triangle', 0.06, 1200));
      tone(chord[step % 3] * 2, next, beatLength * 0.9, 'sine', 0.05, 2000);
      if (step % 2 === 0) {
        const delay = (next - ctx.currentTime) * 1000;
        setTimeout(() => onBeat?.(), delay);
      }
      next += beatLength;
      step++;
    }
  };

  const timer = setInterval(schedule, 50);
  return () => clearInterval(timer);
}
