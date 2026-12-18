/* =========================================================================
   PYTHON DEBUGGING DATA — 10 WORLDS × 10 QUESTIONS (100 UNIQUE QUESTIONS)
   Grade 5 Computer Science: Basic Debugging & Error Identification
   ========================================================================= */
import { WORLDS_1_TO_5 } from './data/worlds1to5.js';
import { WORLDS_6_TO_10 } from './data/worlds6to10.js';

export const PRACTICE_WORLDS = [
  { id: 0, name: 'What is a Bug?', icon: '🐛', range: 'Q1–10', difficulty: 1, subtitle: 'Spot bugs vs. working code' },
  { id: 1, name: 'Quote Quest', icon: '💬', range: 'Q11–20', difficulty: 1, subtitle: 'Fix missing & mismatched quotes' },
  { id: 2, name: 'Bracket Bay', icon: '🔗', range: 'Q21–30', difficulty: 2, subtitle: 'Balance ( ) parentheses' },
  { id: 3, name: 'Spelling & Case Castle', icon: '🏰', range: 'Q31–40', difficulty: 2, subtitle: 'Catch print typos & capital letters' },
  { id: 4, name: 'Variable Valley', icon: '📦', range: 'Q41–50', difficulty: 3, subtitle: 'Solve NameErrors & typos' },
  { id: 5, name: 'Indentation Island', icon: '🏝️', range: 'Q51–60', difficulty: 3, subtitle: 'Align spaces in if & for blocks' },
  { id: 6, name: 'Colon Canyon', icon: '🏜️', range: 'Q61–70', difficulty: 3, subtitle: 'Add missing : colons' },
  { id: 7, name: 'Type Trouble', icon: '⚡', range: 'Q71–80', difficulty: 4, subtitle: 'Fix string + number TypeErrors' },
  { id: 8, name: 'Logic Labyrinth', icon: '🧭', range: 'Q81–90', difficulty: 4, subtitle: 'Catch wrong math & logic bugs' },
  { id: 9, name: 'Grand Debugger Arena', icon: '🏆', range: 'Q91–100', difficulty: 5, subtitle: 'Mixed mini-program challenges' }
];

export const ALL_QUESTIONS = [...WORLDS_1_TO_5, ...WORLDS_6_TO_10];

export function getQuestionsForWorld(worldIndex = 0) {
  return ALL_QUESTIONS.filter(q => q.world === worldIndex);
}
