/* =========================================================================
   AUDIO ENGINE — ElevenLabs-Only Pipeline (Alice)
   Voice: Alice (Clear, Engaging Educator) — Voice ID: Xb7hH8MSUJpSbSDYk0k2
   Model: eleven_multilingual_v2
   No browser Web Speech API fallback.
   ========================================================================= */
import { audioMap, AUDIO_MAP } from './audioMap.js';

export const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';
export const MODEL_ID = 'eleven_multilingual_v2';

export const STYLE_SETTINGS = {
  celebration: {
    stability: 0.25,
    similarity_boost: 0.75,
    style: 0.65,
    use_speaker_boost: true
  },
  encouragement: {
    stability: 0.35,
    similarity_boost: 0.75,
    style: 0.55,
    use_speaker_boost: true
  },
  question: {
    stability: 0.40,
    similarity_boost: 0.75,
    style: 0.45,
    use_speaker_boost: true
  },
  emphasis: {
    stability: 0.45,
    similarity_boost: 0.80,
    style: 0.50,
    use_speaker_boost: true
  },
  thinking: {
    stability: 0.45,
    similarity_boost: 0.75,
    style: 0.35,
    use_speaker_boost: true
  },
  statement: {
    stability: 0.40,
    similarity_boost: 0.75,
    style: 0.40,
    use_speaker_boost: true
  }
};

export let audioMuted = false;
let currentAudioElement = null;
let currentQueue = 0;
let audioUnlocked = false;
let sharedAudioCtx = null;

const elevenLabsCache = new Map();
const pendingFetches = new Map();
const preloadedAudio = new Map();

// Tiny silent WAV data URI for unlocking iOS Safari / Android Chrome HTML5 Audio
const SILENT_WAV =
  'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

export function unlockAudio() {
  if (audioUnlocked || typeof window === 'undefined') return;
  audioUnlocked = true;

  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) {
      if (!sharedAudioCtx) {
        sharedAudioCtx = new AudioCtx();
      }
      if (sharedAudioCtx.state === 'suspended') {
        sharedAudioCtx.resume().catch(() => {});
      }
    }
  } catch {
    // Ignore AudioContext restriction errors
  }

  try {
    const silent = new Audio(SILENT_WAV);
    silent.volume = 0;
    const p = silent.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        silent.pause();
      }).catch(() => {});
    }
  } catch {
    // Ignore unlock attempt errors
  }
}

if (typeof window !== 'undefined') {
  const onFirstGesture = () => {
    unlockAudio();
    window.removeEventListener('pointerdown', onFirstGesture);
    window.removeEventListener('touchstart', onFirstGesture);
    window.removeEventListener('keydown', onFirstGesture);
    window.removeEventListener('click', onFirstGesture);
  };
  window.addEventListener('pointerdown', onFirstGesture, { passive: true });
  window.addEventListener('touchstart', onFirstGesture, { passive: true });
  window.addEventListener('keydown', onFirstGesture, { passive: true });
  window.addEventListener('click', onFirstGesture, { passive: true });
}

export function setMuted(m) {
  audioMuted = m;
  if (m) stopNarration();
}

export async function getAudioUrl(seg) {
  if (!seg) return null;

  // 1. Check static file directly attached to segment or AUDIO_MAP
  if (seg.file) return seg.file;

  const text = (seg.text || '').trim();
  if (!text) return null;

  // 2. Exact match in pre-generated audioMap dictionary
  if (audioMap && audioMap[text]) {
    return audioMap[text];
  }

  // 3. Check in-memory dynamic ElevenLabs Blob cache
  const style = seg.style || 'statement';
  const cacheKey = `${style}::${text}`;
  if (elevenLabsCache.has(cacheKey)) {
    return elevenLabsCache.get(cacheKey);
  }
  if (pendingFetches.has(cacheKey)) {
    return pendingFetches.get(cacheKey);
  }

  // 4. Dynamic ElevenLabs API request if key is configured
  const apiKey = typeof import.meta !== 'undefined' && import.meta.env
    ? import.meta.env.VITE_ELEVENLABS_API_KEY
    : null;

  if (!apiKey) {
    return null;
  }

  const voiceSettings = STYLE_SETTINGS[style] || STYLE_SETTINGS.statement;
  const fetchPromise = fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
    method: 'POST',
    headers: {
      'Accept': 'audio/mpeg',
      'Content-Type': 'application/json',
      'xi-api-key': apiKey
    },
    body: JSON.stringify({
      text,
      model_id: MODEL_ID,
      voice_settings: voiceSettings
    })
  })
    .then(async (res) => {
      if (!res.ok) return null;
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      elevenLabsCache.set(cacheKey, url);
      return url;
    })
    .catch(() => null)
    .finally(() => {
      pendingFetches.delete(cacheKey);
    });

  pendingFetches.set(cacheKey, fetchPromise);
  return fetchPromise;
}

export async function preloadNarration(segments) {
  if (!segments) return;
  const segList = Array.isArray(segments) ? segments : [segments];
  for (const rawSeg of segList) {
    const seg = typeof rawSeg === 'string' && AUDIO_MAP[rawSeg]
      ? AUDIO_MAP[rawSeg]
      : typeof rawSeg === 'string'
        ? { text: rawSeg, style: 'statement' }
        : rawSeg;
    const url = await getAudioUrl(seg);
    if (url && !preloadedAudio.has(url) && typeof Audio !== 'undefined') {
      const audio = new Audio();
      audio.preload = 'auto';
      audio.src = url;
      preloadedAudio.set(url, audio);
    }
  }
}

export function speakSegment(seg, queueToken = currentQueue) {
  return new Promise(async (resolve) => {
    if (audioMuted || !seg) return resolve();

    const resolvedSeg = typeof seg === 'string' && AUDIO_MAP[seg]
      ? AUDIO_MAP[seg]
      : typeof seg === 'string'
        ? { text: seg, style: 'statement' }
        : seg;

    const url = await getAudioUrl(resolvedSeg);
    if (!url || audioMuted || queueToken !== currentQueue) {
      return resolve();
    }

    try {
      if (currentAudioElement) {
        currentAudioElement.pause();
        currentAudioElement.onended = null;
        currentAudioElement.onerror = null;
        currentAudioElement = null;
      }

      const audio = new Audio(url);
      currentAudioElement = audio;

      const finish = () => {
        if (currentAudioElement === audio) {
          currentAudioElement = null;
        }
        resolve();
      };

      audio.onended = finish;
      audio.onerror = finish;

      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(finish);
      }
    } catch {
      resolve();
    }
  });
}

export async function narrate(segmentsOrKey, autoplay = true) {
  if (!autoplay || audioMuted || !segmentsOrKey) return;
  unlockAudio();
  stopNarration();
  const myQueue = ++currentQueue;

  let resolved = segmentsOrKey;
  if (typeof segmentsOrKey === 'string' && AUDIO_MAP[segmentsOrKey]) {
    resolved = AUDIO_MAP[segmentsOrKey];
  } else if (typeof segmentsOrKey === 'string') {
    resolved = { text: segmentsOrKey, style: 'statement' };
  }

  const segList = Array.isArray(resolved) ? resolved : [resolved];

  for (let i = 0; i < segList.length; i++) {
    if (myQueue !== currentQueue || audioMuted) return;
    // Preemptively load next segment while current segment plays
    if (i + 1 < segList.length) {
      preloadNarration([segList[i + 1]]);
    }
    await speakSegment(segList[i], myQueue);
  }
}

export function stopNarration() {
  currentQueue++;
  if (currentAudioElement) {
    currentAudioElement.pause();
    currentAudioElement.onended = null;
    currentAudioElement.onerror = null;
    currentAudioElement = null;
  }
}

export const say = text => ({ text, style: 'statement' });
export const ask = text => ({ text, style: 'question' });
export const cheer = text => ({ text, style: 'celebration' });
export const emphasize = text => ({ text, style: 'emphasis' });
export const think = text => ({ text, style: 'thinking' });
export const celebrate = text => ({ text, style: 'celebration' });
export const instruct = text => ({ text, style: 'encouragement' });
