/* =========================================================================
   OFFLINE AUDIO GENERATOR (scripts/generate_audio.js)
   Uses ElevenLabs API exclusively (Alice — Xb7hH8MSUJpSbSDYk0k2, eleven_multilingual_v2)
   Generates .mp3 files into public/assets/audio/ and writes src/audioMap.js
   ========================================================================= */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { ALL_QUESTIONS } from '../src/pythonData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const envPath = path.join(rootDir, '.env.local');
const audioDir = path.join(rootDir, 'public', 'assets', 'audio');
const audioMapOutPath = path.join(rootDir, 'src', 'audioMap.js');

const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';
const MODEL_ID = 'eleven_multilingual_v2';

const STYLE_SETTINGS = {
  celebration: { stability: 0.25, similarity_boost: 0.75, style: 0.65, use_speaker_boost: true },
  encouragement: { stability: 0.35, similarity_boost: 0.75, style: 0.55, use_speaker_boost: true },
  question: { stability: 0.40, similarity_boost: 0.75, style: 0.45, use_speaker_boost: true },
  emphasis: { stability: 0.45, similarity_boost: 0.80, style: 0.50, use_speaker_boost: true },
  thinking: { stability: 0.45, similarity_boost: 0.75, style: 0.35, use_speaker_boost: true },
  statement: { stability: 0.40, similarity_boost: 0.75, style: 0.40, use_speaker_boost: true }
};

function loadApiKey() {
  if (process.env.VITE_ELEVENLABS_API_KEY) {
    return process.env.VITE_ELEVENLABS_API_KEY.trim();
  }
  if (fs.existsSync(envPath)) {
    const raw = fs.readFileSync(envPath, 'utf8');
    const match = raw.match(/VITE_ELEVENLABS_API_KEY\s*=\s*(.+)/);
    if (match) return match[1].trim().replace(/^["']|["']$/g, '');
  }
  return '';
}

const API_KEY = loadApiKey();
if (!API_KEY) {
  console.error('Missing VITE_ELEVENLABS_API_KEY in .env.local or environment.');
  process.exit(1);
}

fs.mkdirSync(audioDir, { recursive: true });

// Core Phase & UI Feedback Scripts
const CORE_PHRASES = [
  {
    key: 'wonder_1',
    text: "In 1947, computer pioneer Grace Hopper's team found a real moth stuck inside a giant computer! How can we read Python's error clues and squash bugs before our games crash?",
    style: 'question'
  },
  {
    key: 'story_1',
    text: "Maya and her robot buddy PyBot built a space-dodge game in Python for the coding fair. Suddenly, when Maya presses Run, PyBot's screen flashes red and freezes! A software bug crept into the code.",
    style: 'statement'
  },
  {
    key: 'story_2',
    text: 'Maya activates her Bug Detective visor! Finding and fixing mistakes in a program is called debugging. Even the word bug became famous in 1947 when engineers found a real moth inside a computer.',
    style: 'emphasis'
  },
  {
    key: 'story_3',
    text: 'First, PyBot tries print Ready without a closing quote and Python stops with a SyntaxError! Syntax rules are like grammar for Python: every opening quote or bracket needs a matching closing twin.',
    style: 'statement'
  },
  {
    key: 'story_4',
    text: 'Next, Maya spots Print with a capital P and prnt missing an i. Python is super picky about spelling and uppercase versus lowercase letters! Commands like print must be lowercase.',
    style: 'emphasis'
  },
  {
    key: 'story_5',
    text: 'PyBot tries print scroe even though Maya created score equals 10 above it. Python shouts NameError! Variables must be created before you use them, and spelled identically every time.',
    style: 'statement'
  },
  {
    key: 'story_6',
    text: 'Inside the jump code, Maya finds if score greater than 5 without a colon at the end, and the next line is not pushed right with spaces! Lines inside if, else, and for blocks must be indented.',
    style: 'emphasis'
  },
  {
    key: 'story_7',
    text: 'PyBot tries Level plus 5 and hits a TypeError because text strings and numbers do not mix without str 5. Then score equals score minus 10 subtracts instead of adding — that is a sneaky Logic Error!',
    style: 'encouragement'
  },
  {
    key: 'story_8',
    text: "Maya fixes the final bug, and PyBot's arcade game bursts to life with glowing stars! Now it is your turn to enter the Simulation Stations, trace Python code, and squash bugs in the sandbox!",
    style: 'celebration'
  },
  {
    key: 'sim_1',
    text: 'Welcome to the Bug Detective Lab! Tap the highlighted buggy lines to inspect why Python got confused, then click Animate Fix and Run!',
    style: 'encouragement'
  },
  {
    key: 'sim_2',
    text: 'Welcome to the Code-Fixer Sandbox! Tap the buggy line, pick or type your fix, and hit Run Code to test it in the Python console!',
    style: 'statement'
  },
  {
    key: 'sim_3',
    text: 'Welcome to the Multi-Bug Challenge! Each mini-program has two or three bugs. Repair every buggy line and run the code!',
    style: 'encouragement'
  },
  {
    key: 'reflect_1',
    text: 'Great work completing the module! What Python debugging rules did you learn today? Explain them to PyBot with an example!',
    style: 'thinking'
  },

  // UI Feedback cues
  { text: 'Awesome! Bug fixed and the Python console runs cleanly!', style: 'celebration' },
  { text: 'Great job! Your Python code ran without any errors!', style: 'celebration' },
  { text: 'Almost there! Read the red clue in the console and try again.', style: 'encouragement' },
  { text: 'All bugs squashed! Mini-program repaired!', style: 'celebration' },
  { text: 'Keep going! Check the console clue for the next bug.', style: 'encouragement' },
  { text: 'Correct! Bug squashed!', style: 'celebration' },
  { text: 'Not quite! Check the explanation.', style: 'encouragement' },
  { text: 'Outstanding reflection! You are officially a Python Bug Detective!', style: 'celebration' }
];

// Build full phrases list (Core + 100 Practice Questions + 100 Hints)
const phrases = [...CORE_PHRASES];
for (const q of ALL_QUESTIONS) {
  if (q.spokenText) {
    phrases.push({ text: q.spokenText, style: 'question', tag: `${q.id}_q` });
  }
  if (q.hint) {
    phrases.push({ text: q.hint, style: 'thinking', tag: `${q.id}_h` });
  }
}

function makeFilename(phrase, idx) {
  const hash = crypto.createHash('md5').update(`${phrase.style}::${phrase.text}`).digest('hex').slice(0, 8);
  const base = (phrase.key || phrase.tag || 'ui')
    .toLowerCase()
    .replace(/[^a-z0-9_]+/g, '_')
    .slice(0, 24);
  return `audio_${base}_${hash}_${idx}.mp3`;
}

// Keep deterministic mapping across identical text
const uniquePhrases = [];
const seenText = new Set();
for (const p of phrases) {
  const clean = p.text.trim();
  if (!clean) continue;
  if (!seenText.has(clean)) {
    seenText.add(clean);
    uniquePhrases.push({ ...p, text: clean });
  }
}

async function generateOne(phrase, idx) {
  const filename = makeFilename(phrase, idx);
  const outFile = path.join(audioDir, filename);
  const publicUrl = `/assets/audio/${filename}`;

  // Reuse existing file with same hash if already generated
  const hash = crypto.createHash('md5').update(`${phrase.style}::${phrase.text}`).digest('hex').slice(0, 8);
  const existingMatch = fs.readdirSync(audioDir).find(f => f.includes(`_${hash}_`) && f.endsWith('.mp3'));
  if (existingMatch && fs.statSync(path.join(audioDir, existingMatch)).size > 500) {
    return { ...phrase, file: `/assets/audio/${existingMatch}`, status: 'cached' };
  }

  const voiceSettings = STYLE_SETTINGS[phrase.style] || STYLE_SETTINGS.statement;

  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
        method: 'POST',
        headers: {
          'Accept': 'audio/mpeg',
          'Content-Type': 'application/json',
          'xi-api-key': API_KEY
        },
        body: JSON.stringify({
          text: phrase.text,
          model_id: MODEL_ID,
          voice_settings: voiceSettings
        })
      });

      if (res.ok) {
        const buffer = Buffer.from(await res.arrayBuffer());
        fs.writeFileSync(outFile, buffer);
        return { ...phrase, file: publicUrl, status: 'generated' };
      }

      const errText = await res.text();
      if (res.status === 429 || res.status >= 500) {
        await new Promise(r => setTimeout(r, 1200 * attempt));
        continue;
      }
      throw new Error(`HTTP ${res.status}: ${errText}`);
    } catch (err) {
      if (attempt === 4) {
        console.error(`Failed [${phrase.key || phrase.tag || idx}]:`, err.message);
        return { ...phrase, file: null, status: 'failed' };
      }
      await new Promise(r => setTimeout(r, 1000 * attempt));
    }
  }
}

async function main() {
  console.log(`Preparing ${uniquePhrases.length} audio assets via ElevenLabs (Alice / ${MODEL_ID})...`);
  const results = new Array(uniquePhrases.length);
  const concurrency = 3;
  let cursor = 0;
  let generatedCount = 0;
  let cachedCount = 0;
  let failedCount = 0;

  async function worker() {
    while (cursor < uniquePhrases.length) {
      const myIdx = cursor++;
      const res = await generateOne(uniquePhrases[myIdx], myIdx);
      results[myIdx] = res;
      if (res.status === 'generated') generatedCount++;
      else if (res.status === 'cached') cachedCount++;
      else failedCount++;

      const done = generatedCount + cachedCount + failedCount;
      if (done % 25 === 0 || done === uniquePhrases.length) {
        console.log(`Progress: ${done}/${uniquePhrases.length} (generated: ${generatedCount}, cached: ${cachedCount}, failed: ${failedCount})`);
      }
    }
  }

  await Promise.all(Array.from({ length: concurrency }, () => worker()));

  const audioMapObj = {};
  const namedAudioMapObj = {};

  for (const r of results) {
    if (!r || !r.file) continue;
    audioMapObj[r.text] = r.file;
    if (r.key) {
      namedAudioMapObj[r.key] = {
        text: r.text,
        style: r.style,
        file: r.file
      };
    }
  }

  const fileContent = `/* =========================================================================
   AUTO-GENERATED AUDIO MAP — DO NOT EDIT BY HAND
   Generated by scripts/generate_audio.js (ElevenLabs Alice / ${MODEL_ID})
   ========================================================================= */
export const audioMap = ${JSON.stringify(audioMapObj, null, 2)};

export const AUDIO_MAP = ${JSON.stringify(namedAudioMapObj, null, 2)};
`;

  fs.writeFileSync(audioMapOutPath, fileContent, 'utf8');
  console.log(`Wrote src/audioMap.js with ${Object.keys(audioMapObj).length} entries.`);

  if (failedCount > 0) {
    console.warn(`Warning: ${failedCount} audio files failed to generate.`);
    process.exitCode = 1;
  }
}

main();
