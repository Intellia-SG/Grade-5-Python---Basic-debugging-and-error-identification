/* =========================================================================
   CLEAN ORPHANED AUDIO ASSETS (scripts/clean_audio.js)
   Scans public/assets/audio/ and removes .mp3 files no longer in audioMap.js
   ========================================================================= */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { audioMap, AUDIO_MAP } from '../src/audioMap.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const audioDir = path.join(rootDir, 'public', 'assets', 'audio');

if (!fs.existsSync(audioDir)) {
  console.log('No public/assets/audio directory found. Nothing to clean.');
  process.exit(0);
}

const referencedFiles = new Set();
for (const filePath of Object.values(audioMap || {})) {
  referencedFiles.add(path.basename(filePath));
}
for (const entry of Object.values(AUDIO_MAP || {})) {
  if (entry?.file) referencedFiles.add(path.basename(entry.file));
}

const existingFiles = fs.readdirSync(audioDir).filter(f => f.endsWith('.mp3'));
let deleted = 0;

for (const file of existingFiles) {
  if (!referencedFiles.has(file)) {
    fs.unlinkSync(path.join(audioDir, file));
    deleted++;
    console.log(`Deleted orphaned audio: ${file}`);
  }
}

console.log(`Cleanup complete. Kept ${existingFiles.length - deleted} active files, deleted ${deleted} orphaned files.`);
