/**
 * Audio engine for the AI Call demo.
 *
 * Modes (first match wins):
 *   1. ElevenLabs — real neural voice, one request per AI line (exact sync).
 *   2. speechSynthesis — built-in OS voice reading the transcript locally.
 *   3. Bundled demo MP3 (/audio/voice-demo.mp3) — offline last resort.
 *
 * Autoplay policy: audio is only ever started from a user gesture. Call
 * `unlockAudio()` inside the click handler that opens the Phone demo (the tab
 * bar, the services "Try it live" buttons and the Replay button all route
 * through this flow) so the AudioContext, the <audio> element and
 * speechSynthesis are primed before any playback is scheduled.
 */

export type AudioMode = 'elevenlabs' | 'speech' | 'mp3';

const ELEVEN_KEY = import.meta.env.VITE_ELEVENLABS_API_KEY as string | undefined;
const ELEVEN_VOICE =
  (import.meta.env.VITE_ELEVENLABS_VOICE_ID as string | undefined) ?? '21m00Tcm4TlvDq8ikWAM';
const DEMO_MP3 = `${import.meta.env.BASE_URL}audio/voice-demo.mp3`;
const FORCED = import.meta.env.VITE_DEMO_AUDIO as AudioMode | undefined;

let audioEl: HTMLAudioElement | null = null;
let audioCtx: AudioContext | null = null;
let forced: AudioMode | null = null;
let voiceCache: SpeechSynthesisVoice[] | null = null;
const elevenCache = new Map<string, string>();

/** Must run inside a user-gesture handler. Primes every audio backend once. */
export function unlockAudio(): void {
  if (typeof window === 'undefined') return;

  // 1. WebAudio — needed for the ring tone on iOS/desktop.
  try {
    const Ctor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (Ctor && !audioCtx) audioCtx = new Ctor();
    if (audioCtx && audioCtx.state === 'suspended') void audioCtx.resume();
  } catch {
    /* audio unavailable */
  }

  // 2. <audio> element — iOS Safari requires a play() inside a gesture once.
  try {
    if (!audioEl) {
      audioEl = new Audio();
      audioEl.preload = 'auto';
      audioEl.src = DEMO_MP3;
    }
    const p = audioEl.play();
    if (p) {
      void p
        .then(() => {
          audioEl?.pause();
          if (audioEl) audioEl.currentTime = 0;
        })
        .catch(() => {
          /* still muted by the browser */
        });
    }
  } catch {
    /* audio unavailable */
  }

  // 3. speechSynthesis — unlocks delayed speak() on mobile.
  try {
    if ('speechSynthesis' in window) {
      const u = new SpeechSynthesisUtterance(' ');
      u.volume = 0;
      window.speechSynthesis.speak(u);
      window.speechSynthesis.cancel();
    }
  } catch {
    /* speech unavailable */
  }
}

function detect(): AudioMode {
  if (forced) return forced;
  if (FORCED) return FORCED;
  if (ELEVEN_KEY) return 'elevenlabs';
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) return 'speech';
  return 'mp3';
}

/** Current audio backend (after any runtime fallback). */
export function audioMode(): AudioMode {
  return detect();
}

/** Soft two-tone ring played during the ringing phase. No-op without WebAudio. */
export function playRing(): void {
  try {
    if (!audioCtx) return;
    if (audioCtx.state === 'suspended') void audioCtx.resume();
    const t0 = audioCtx.currentTime;
    const beep = (t: number, f: number, d: number) => {
      const osc = audioCtx!.createOscillator();
      const gain = audioCtx!.createGain();
      osc.type = 'sine';
      osc.frequency.value = f;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.08, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + d);
      osc.connect(gain).connect(audioCtx!.destination);
      osc.start(t);
      osc.stop(t + d + 0.04);
    };
    for (let i = 0; i < 2; i++) {
      const base = t0 + i * 0.8;
      beep(base, 425, 0.22);
      beep(base + 0.28, 320, 0.22);
    }
  } catch {
    /* no ring tone available */
  }
}

/**
 * Plays one AI line and resolves when it finishes speaking — this keeps the
 * transcript locked to the audio. Falls back to a local backend if ElevenLabs
 * is configured but fails.
 */
export async function playAiLine(text: string): Promise<void> {
  let mode = detect();

  if (mode === 'elevenlabs') {
    try {
      await playUrl(await elevenUrl(text));
      return;
    } catch {
      forced = typeof window !== 'undefined' && 'speechSynthesis' in window ? 'speech' : 'mp3';
      mode = forced;
    }
  }

  if (mode === 'speech') {
    await speakSpeech(text);
    return;
  }

  await playUrl(DEMO_MP3);
}

/** Plays the bundled demo MP3 and resolves when it ends. */
export function playDemoMp3(): Promise<void> {
  return playUrl(DEMO_MP3);
}

export function pauseAudio(): void {
  if (detect() === 'speech') {
    try {
      window.speechSynthesis.pause();
    } catch {
      /* ignore */
    }
    return;
  }
  try {
    audioEl?.pause();
  } catch {
    /* ignore */
  }
}

export function resumeAudio(): void {
  if (detect() === 'speech') {
    try {
      window.speechSynthesis.resume();
    } catch {
      /* ignore */
    }
    return;
  }
  try {
    const p = audioEl?.play();
    if (p) void p.catch(() => {});
  } catch {
    /* ignore */
  }
}

/** Cancels speech and silences the audio element immediately. */
export function stopAudio(): void {
  try {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  } catch {
    /* ignore */
  }
  try {
    if (audioEl) {
      audioEl.pause();
      audioEl.removeAttribute('src');
      audioEl.load();
    }
  } catch {
    /* ignore */
  }
}

async function elevenUrl(text: string): Promise<string> {
  const cached = elevenCache.get(text);
  if (cached) return cached;

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 12_000);

  let res: Response;
  try {
    res = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${ELEVEN_VOICE}?output_format=mp3_44100_128`,
      {
        method: 'POST',
        headers: {
          'xi-api-key': ELEVEN_KEY ?? '',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text, model_id: 'eleven_multilingual_v2' }),
        signal: controller.signal,
      },
    );
  } catch (err) {
    const name = err instanceof Error ? err.name : 'network error';
    throw new Error(`ElevenLabs request failed (${name})`, { cause: err });
  } finally {
    window.clearTimeout(timeout);
  }
  if (!res.ok) throw new Error(`ElevenLabs request failed (${res.status})`);

  const buf = await res.arrayBuffer();
  const url = URL.createObjectURL(new Blob([buf], { type: 'audio/mpeg' }));
  elevenCache.set(text, url);
  return url;
}

function playUrl(url: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const el = audioEl ?? (audioEl = new Audio());
    el.src = url;
    let settled = false;
    const done = (err?: unknown) => {
      if (settled) return;
      settled = true;
      el.removeEventListener('ended', done);
      el.removeEventListener('error', onError);
      if (err) reject(err);
      else resolve();
    };
    const onError = () => done(new Error('audio playback failed'));
    el.addEventListener('ended', done);
    el.addEventListener('error', onError);
    const p = el.play();
    if (p) void p.catch((err) => done(err));
  });
}

function speakSpeech(text: string): Promise<void> {
  return new Promise((resolve) => {
    const synth = window.speechSynthesis;
    try {
      synth.cancel();
    } catch {
      /* ignore */
    }
    const u = new SpeechSynthesisUtterance(text);
    const voice = pickVoice();
    if (voice) u.voice = voice;
    u.rate = 1.02;
    u.pitch = 1;
    u.volume = 1;
    let settled = false;
    const done = () => {
      if (settled) return;
      settled = true;
      resolve();
    };
    u.onend = done;
    u.onerror = done;
    try {
      synth.resume();
    } catch {
      /* ignore */
    }
    synth.speak(u);
  });
}

function pickVoice(): SpeechSynthesisVoice | undefined {
  const synth = window.speechSynthesis;
  const voices = voiceCache ?? synth.getVoices();
  voiceCache = voices;
  if (!voices.length) {
    try {
      synth.addEventListener?.(
        'voiceschanged',
        () => {
          voiceCache = synth.getVoices();
        },
        { once: true },
      );
    } catch {
      /* ignore */
    }
    return undefined;
  }
  return (
    voices.find((v) => /Google US English/.test(v.name)) ??
    voices.find((v) => /en-US/i.test(v.lang) && /female|samantha|zira|susan|aria/i.test(v.name)) ??
    voices.find((v) => /^en/i.test(v.lang)) ??
    voices[0]
  );
}
