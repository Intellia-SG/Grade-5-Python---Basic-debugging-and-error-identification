import React, { useState, useEffect } from 'react';
import { BgSymbols } from '../components/TopNav.jsx';
import { CodeBlock } from '../components/CodeBlock.jsx';
import { AUDIO_MAP } from '../audioMap.js';
import { narrate, cheer, instruct, stopNarration, unlockAudio } from '../audio.js';

// =========================================================================
// STATION 1: BUG DETECTIVE LAB (Guided Conceptual Understanding)
// =========================================================================
const STATION_1_ACTIVITIES = [
  {
    id: 1,
    title: 'Activity 1: Syntax Error Spotlight',
    icon: '🔍',
    desc: 'Tap the highlighted buggy lines below to see why Python got confused, then watch the animated fix!',
    code: 'name = "Maya"\nprint("Mission Start!)\nprint("Shields Ready"',
    fixedCode: 'name = "Maya"\nprint("Mission Start!")\nprint("Shields Ready")',
    output: 'Mission Start!\nShields Ready',
    bugs: {
      2: {
        errorType: 'SyntaxError',
        trace: 'SyntaxError: unterminated string literal (line 2)',
        why: 'Line 2 opened a double quote " before Mission Start!, but never closed it with " before the ).',
        fixNote: 'Add the closing " right after the exclamation mark!'
      },
      3: {
        errorType: 'SyntaxError',
        trace: 'SyntaxError: \'(\' was never closed (line 3)',
        why: 'Line 3 opened a parenthesis ( after print, but forgot the closing ) at the end.',
        fixNote: 'Add a closing ) at the very end of line 3!'
      }
    }
  },
  {
    id: 2,
    title: 'Activity 2: NameError & Case Radar',
    icon: '📡',
    desc: 'Python cares about every letter and capital letter! Tap the buggy lines to inspect Python\'s memory.',
    code: 'score = 50\nPrint("Player:", score)\nprint("Points:", scroe)',
    fixedCode: 'score = 50\nprint("Player:", score)\nprint("Points:", score)',
    output: 'Player: 50\nPoints: 50',
    memory: { score: '50' },
    bugs: {
      2: {
        errorType: 'NameError',
        trace: "NameError: name 'Print' is not defined (line 2)",
        why: 'Python is case-sensitive! Print with a capital P does not exist — Python only knows lowercase print.',
        fixNote: 'Change capital P to lowercase p: print("Player:", score)'
      },
      3: {
        errorType: 'NameError',
        trace: "NameError: name 'scroe' is not defined (line 3)",
        why: 'Python has a box labeled "score" in memory, not "scroe"! Two swapped letters broke the match.',
        fixNote: 'Spell the variable name identically: score'
      }
    }
  },
  {
    id: 3,
    title: 'Activity 3: TypeError & Logic Scanner',
    icon: '⚡',
    desc: 'Spot BOTH a silent Logic Error and a crashing TypeError! Tap each highlighted line to trace what happens.',
    code: 'coins = 5\nprice = 10\ntotal = coins + price\nprint("Total: " + total)',
    fixedCode: 'coins = 5\nprice = 10\ntotal = coins * price\nprint("Total: " + str(total))',
    output: 'Total: 50',
    bugs: {
      3: {
        errorType: 'Logic Error',
        trace: 'No crash — but wrong math! total becomes 15 instead of 50',
        why: '5 items at 10 coins each should multiply (5 * 10 = 50), not add (5 + 10 = 15)!',
        fixNote: 'Change + to * so total = coins * price'
      },
      4: {
        errorType: 'TypeError',
        trace: 'TypeError: can only concatenate str (not "int") to str (line 4)',
        why: 'You cannot glue a text string "Total: " directly to a number variable with +.',
        fixNote: 'Convert the number to text using str(total)!'
      }
    }
  }
];

// =========================================================================
// STATION 2: CODE-FIXER SANDBOX (Hands-On Independent Practice)
// =========================================================================
const STATION_2_ACTIVITIES = [
  {
    id: 1,
    title: 'Activity 1: Fix the Greeting Script',
    icon: '💬',
    desc: 'Tap the buggy line, choose or type the fix, then press Run Code to test it in the Python console!',
    lines: ['hero = "Maya"', 'print("Hello, " + hero)', 'print("Ready to launch!'],
    bugLine: 3,
    chips: [
      'print("Ready to launch!")',
      'print("Ready to launch!)',
      'Print("Ready to launch!")',
      'print("Ready to launch!"'
    ],
    validate: (lines) => {
      const l3 = (lines[2] || '').trim();
      if (/^Print\s*\(/.test(l3)) {
        return { ok: false, output: "NameError: name 'Print' is not defined (line 3)\nTip: Use lowercase print!" };
      }
      if (!l3.includes('")') && !l3.includes("')")) {
        if (!/"[^"]*"|'[^']*'/.test(l3)) {
          return { ok: false, output: 'SyntaxError: unterminated string literal (line 3)\nTip: Close the quote " before ).' };
        }
        if (!l3.endsWith(')')) {
          return { ok: false, output: "SyntaxError: '(' was never closed (line 3)\nTip: Add ) at the very end." };
        }
      }
      if (l3 === 'print("Ready to launch!")' || l3 === "print('Ready to launch!')") {
        return { ok: true, output: 'Hello, Maya\nReady to launch!' };
      }
      return { ok: false, output: 'SyntaxError: Check line 3 spelling, quotes, and parentheses!' };
    }
  },
  {
    id: 2,
    title: 'Activity 2: Fix the Level Scoreboard',
    icon: '⚡',
    desc: 'PyBot crashed with a TypeError! Fix line 2 so text and the integer level print together cleanly.',
    lines: ['level = 5', 'print("Reached Level: " + level)'],
    bugLine: 2,
    chips: [
      'print("Reached Level: " + str(level))',
      'print("Reached Level:", level)',
      'print("Reached Level: " + level)',
      'print("Reached Level: " + int(level))'
    ],
    validate: (lines) => {
      const l2 = (lines[1] || '').trim();
      if (l2 === 'print("Reached Level: " + level)') {
        return { ok: false, output: 'TypeError: can only concatenate str (not "int") to str (line 2)\nTip: Wrap level in str(level) or use a comma!' };
      }
      if (
        l2 === 'print("Reached Level: " + str(level))' ||
        l2 === "print('Reached Level: ' + str(level))" ||
        l2 === 'print("Reached Level:", level)' ||
        l2 === "print('Reached Level:', level)"
      ) {
        return { ok: true, output: 'Reached Level: 5' };
      }
      if (l2.includes('int(level)')) {
        return { ok: false, output: 'TypeError: level is already an integer! Use str(level) to make it text.' };
      }
      return { ok: false, output: 'Error on line 2: Try str(level) or separate with a comma!' };
    }
  },
  {
    id: 3,
    title: 'Activity 3: Fix the Portal Condition',
    icon: '🏜️',
    desc: 'This if-statement is missing a very important Python doorway symbol. Fix line 2 and Run Code!',
    lines: ['gems = 10', 'if gems >= 10', '    print("Portal Open!")'],
    bugLine: 2,
    chips: [
      'if gems >= 10:',
      'if gems >= 10;',
      'If gems >= 10:',
      'if gems >= 10'
    ],
    validate: (lines) => {
      const l2 = (lines[1] || '').trim();
      if (/^If\s/.test(l2)) {
        return { ok: false, output: 'SyntaxError: Python keywords like if must be lowercase! (line 2)' };
      }
      if (l2.endsWith(';')) {
        return { ok: false, output: 'SyntaxError: Use a colon : instead of a semicolon ; (line 2)' };
      }
      if (l2 === 'if gems >= 10:') {
        return { ok: true, output: 'Portal Open!' };
      }
      return { ok: false, output: "SyntaxError: expected ':' at the end of line 2!" };
    }
  }
];

// =========================================================================
// STATION 3: MULTI-BUG REPAIR CHALLENGE (2-3 Bugs per Mini-Program)
// =========================================================================
const STATION_3_ACTIVITIES = [
  {
    id: 1,
    title: 'Challenge 1: Rocket Countdown (2 Bugs)',
    icon: '🚀',
    desc: 'This mini-program has 2 bugs! Tap each buggy line to repair it, then hit Run Code to launch!',
    lines: ['fuel = 100', 'if fuel > 50', '    Print("3, 2, 1, Blast off!")'],
    bugLines: [2, 3],
    chipsByLine: {
      2: ['if fuel > 50:', 'if fuel > 50', 'if fuel > 50;'],
      3: ['    print("3, 2, 1, Blast off!")', '    Print("3, 2, 1, Blast off!")', 'print("3, 2, 1, Blast off!")']
    },
    checkLines: (lines) => {
      const l2Ok = (lines[1] || '').trim() === 'if fuel > 50:';
      const l3Raw = lines[2] || '';
      const l3Ok =
        /^\s{2,}/.test(l3Raw) &&
        (l3Raw.trim() === 'print("3, 2, 1, Blast off!")' || l3Raw.trim() === "print('3, 2, 1, Blast off!')");
      const fixed = [];
      if (l2Ok) fixed.push(2);
      if (l3Ok) fixed.push(3);

      let output = '';
      if (!l2Ok) {
        output = "SyntaxError: expected ':' on line 2 (if fuel > 50:)";
      } else if (!/^\s{2,}/.test(l3Raw)) {
        output = 'IndentationError: expected an indented block on line 3';
      } else if (!l3Ok) {
        output = "NameError: name 'Print' is not defined on line 3 (must be lowercase print)";
      } else {
        output = '3, 2, 1, Blast off!';
      }
      return { fixed, total: 2, ok: l2Ok && l3Ok, output };
    }
  },
  {
    id: 2,
    title: 'Challenge 2: Coin Multiplier Shop (2 Bugs)',
    icon: '🪙',
    desc: 'Maya bought 3 shields at 20 coins each, so total should be 60! Fix BOTH the Logic Error and TypeError.',
    lines: ['shields = 3', 'cost = 20', 'total = shields + cost', 'print("Total coins: " + total)'],
    bugLines: [3, 4],
    chipsByLine: {
      3: ['total = shields * cost', 'total = shields + cost', 'total = shields - cost'],
      4: ['print("Total coins: " + str(total))', 'print("Total coins:", total)', 'print("Total coins: " + total)']
    },
    checkLines: (lines) => {
      const l3Trim = (lines[2] || '').replace(/\s+/g, '');
      const l3Ok = l3Trim === 'total=shields*cost' || l3Trim === 'total=cost*shields';
      const l4Trim = (lines[3] || '').trim();
      const l4Ok =
        l4Trim === 'print("Total coins: " + str(total))' ||
        l4Trim === "print('Total coins: ' + str(total))" ||
        l4Trim === 'print("Total coins:", total)' ||
        l4Trim === "print('Total coins:', total)";

      const fixed = [];
      if (l3Ok) fixed.push(3);
      if (l4Ok) fixed.push(4);

      let output = '';
      if (!l4Ok) {
        output = 'TypeError: can only concatenate str (not "int") to str (line 4)\nTip: Use str(total) or a comma!';
      } else if (!l3Ok) {
        output = 'Total coins: 23\n⚠️ Logic Error! 3 shields × 20 coins should be 60, not 23! Check line 3.';
      } else {
        output = 'Total coins: 60';
      }
      return { fixed, total: 2, ok: l3Ok && l4Ok, output };
    }
  },
  {
    id: 3,
    title: 'Challenge 3: Shield Power-Up Loop (3 Bugs)',
    icon: '🛡️',
    desc: 'Rescue PyBot\'s shield booster! Find and repair all 3 bugs across lines 2, 3, and 4.',
    lines: ['shield = 5', 'for i in range(2)', 'print("Boosting...")', 'print("Shield:", sheild)'],
    bugLines: [2, 3, 4],
    chipsByLine: {
      2: ['for i in range(2):', 'for i in range(2)', 'For i in range(2):'],
      3: ['    print("Boosting...")', 'print("Boosting...")', '    Print("Boosting...")'],
      4: ['print("Shield:", shield)', 'print("Shield:", sheild)', 'print("Shield:", "shield")']
    },
    checkLines: (lines) => {
      const l2Ok = (lines[1] || '').trim() === 'for i in range(2):';
      const l3Raw = lines[2] || '';
      const l3Ok =
        /^\s{2,}/.test(l3Raw) &&
        (l3Raw.trim() === 'print("Boosting...")' || l3Raw.trim() === "print('Boosting...')");
      const l4Trim = (lines[3] || '').trim();
      const l4Ok = l4Trim === 'print("Shield:", shield)' || l4Trim === "print('Shield:', shield)";

      const fixed = [];
      if (l2Ok) fixed.push(2);
      if (l3Ok) fixed.push(3);
      if (l4Ok) fixed.push(4);

      let output = '';
      if (!l2Ok) {
        output = "SyntaxError: expected ':' on line 2 (for i in range(2):)";
      } else if (!l3Ok) {
        output = 'IndentationError: expected an indented block inside the for loop on line 3';
      } else if (!l4Ok) {
        output = "NameError: name 'sheild' is not defined on line 4 (check spelling of shield!)";
      } else {
        output = 'Boosting...\nBoosting...\nShield: 5';
      }
      return { fixed, total: 3, ok: l2Ok && l3Ok && l4Ok, output };
    }
  }
];

export function SimulatePhase({ muted, onNext }) {
  const [station, setStation] = useState(1);
  const [actIdx, setActIdx] = useState(0);

  // Station 1 State
  const [inspectedLine, setInspectedLine] = useState(null);
  const [animatedFix, setAnimatedFix] = useState(false);

  // Station 2 State
  const [s2Lines, setS2Lines] = useState(STATION_2_ACTIVITIES[0].lines);
  const [s2SelectedLine, setS2SelectedLine] = useState(STATION_2_ACTIVITIES[0].bugLine);
  const [s2Result, setS2Result] = useState(null);

  // Station 3 State
  const [s3Lines, setS3Lines] = useState(STATION_3_ACTIVITIES[0].lines);
  const [s3SelectedLine, setS3SelectedLine] = useState(STATION_3_ACTIVITIES[0].bugLines[0]);
  const [s3Result, setS3Result] = useState(null);

  useEffect(() => {
    setInspectedLine(null);
    setAnimatedFix(false);

    if (station === 2) {
      const act = STATION_2_ACTIVITIES[actIdx];
      setS2Lines([...act.lines]);
      setS2SelectedLine(act.bugLine);
      setS2Result(null);
    }
    if (station === 3) {
      const act = STATION_3_ACTIVITIES[actIdx];
      setS3Lines([...act.lines]);
      setS3SelectedLine(act.bugLines[0]);
      setS3Result(null);
    }

    const key = `sim_${station}`;
    if (AUDIO_MAP[key]) {
      narrate(AUDIO_MAP[key], !muted);
    }
    return () => stopNarration();
  }, [station, actIdx, muted]);

  const currentActivity =
    station === 1
      ? STATION_1_ACTIVITIES[actIdx]
      : station === 2
        ? STATION_2_ACTIVITIES[actIdx]
        : STATION_3_ACTIVITIES[actIdx];

  const handleAnimateFix = () => {
    unlockAudio();
    setAnimatedFix(true);
    narrate(cheer('Awesome! Bug fixed and the Python console runs cleanly!'), !muted);
  };

  const handleRunStation2 = () => {
    unlockAudio();
    const res = currentActivity.validate(s2Lines);
    setS2Result(res);
    if (res.ok) {
      narrate(cheer('Great job! Your Python code ran without any errors!'), !muted);
    } else {
      narrate(instruct('Almost there! Read the red clue in the console and try again.'), !muted);
    }
  };

  const handleRunStation3 = () => {
    unlockAudio();
    const res = currentActivity.checkLines(s3Lines);
    setS3Result(res);
    if (res.ok) {
      narrate(cheer('All bugs squashed! Mini-program repaired!'), !muted);
    } else {
      narrate(instruct('Keep going! Check the console clue for the next bug.'), !muted);
    }
  };

  const nextActivity = () => {
    unlockAudio();
    if (actIdx < 2) {
      setActIdx(i => i + 1);
    } else if (station < 3) {
      setStation(s => s + 1);
      setActIdx(0);
    } else {
      onNext();
    }
  };

  const prevActivity = () => {
    unlockAudio();
    if (actIdx > 0) {
      setActIdx(i => i - 1);
    } else if (station > 1) {
      setStation(s => s - 1);
      setActIdx(2);
    }
  };

  const s3Progress = station === 3 ? currentActivity.checkLines(s3Lines) : null;

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-3 sm:p-5 relative overflow-y-auto overflow-x-hidden select-none z-10">
      <BgSymbols />

      <div className="w-full max-w-6xl lg:max-h-[90dvh] bg-[#160b36]/95 border-2 border-purple-400/40 rounded-3xl p-4 sm:p-6 shadow-2xl backdrop-blur-md flex flex-col items-center fade-in-up z-20 my-auto">
        <div className="w-24 h-2 bg-cyan-400 rounded-full mb-2 shadow-[0_0_18px_rgba(56,189,248,0.85)] shrink-0" />

        <h2 className="font-display font-900 text-xl sm:text-3xl text-white flex items-center gap-2.5 mb-3 shrink-0">
          <span className="text-2xl sm:text-4xl">🧪</span>
          <span>Python Bug-Fixer Stations</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 w-full items-stretch flex-1 min-h-0">
          {/* Left Column: Station Tabs */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-2.5 shrink-0">
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2.5">
              {[
                { id: 1, icon: '🔍', name: 'Station A: Bug Detective', sub: 'Inspect & animate fixes' },
                { id: 2, icon: '🛠️', name: 'Station B: Code Sandbox', sub: 'Fix & run broken code' },
                { id: 3, icon: '🧩', name: 'Station C: Multi-Bug Lab', sub: 'Squash 2–3 bugs at once' }
              ].map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => {
                    unlockAudio();
                    setStation(st.id);
                    setActIdx(0);
                  }}
                  className={`min-h-[48px] p-3.5 sm:p-4 rounded-2xl border-2 flex items-center justify-between text-left transition-all duration-200 cursor-pointer ${
                    station === st.id
                      ? 'border-cyan-400 bg-[#1e2852] text-white shadow-[0_0_22px_rgba(56,189,248,0.4)]'
                      : 'border-purple-500/25 bg-[#13082b]/80 text-slate-300 hover:border-cyan-400/50'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center text-xl font-bold shrink-0 ${
                        station === st.id ? 'bg-cyan-500/30 text-cyan-300' : 'bg-white/10 text-white'
                      }`}
                    >
                      {st.icon}
                    </div>
                    <div className="min-w-0">
                      <p className="font-display font-900 text-sm sm:text-base leading-tight truncate">{st.name}</p>
                      <p className="text-xs font-extrabold text-slate-300 mt-0.5 truncate">{st.sub}</p>
                    </div>
                  </div>
                  <span className="text-sm shrink-0 ml-1">🔓</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                unlockAudio();
                onNext();
              }}
              className="hidden lg:flex btn-gold font-display font-900 text-base py-3.5 px-6 shadow-[0_0_25px_rgba(250,204,21,0.65)] hover:scale-105 transition w-full items-center justify-center gap-2 cursor-pointer shrink-0"
            >
              <span>Go to Practice Phase!</span>
              <span>→</span>
            </button>
          </div>

          {/* Right Column: Interactive Station Canvas */}
          <div className="lg:col-span-8 bg-[#13092e]/95 border-2 border-purple-400/35 rounded-3xl p-4 sm:p-5 flex flex-col justify-between shadow-inner flex-1 min-h-0 overflow-y-auto">
            <div className="flex flex-col flex-1 min-h-0 gap-3">
              {/* Header Row */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-2.5 shrink-0">
                <h3 className="font-display font-900 text-lg sm:text-2xl text-cyan-300 flex items-center gap-2.5">
                  <span className="text-2xl sm:text-3xl">{currentActivity.icon}</span>
                  <span>{currentActivity.title}</span>
                </h3>
                <span className="font-display font-900 text-xs sm:text-sm text-slate-200 bg-white/10 px-3.5 py-1 rounded-full border border-white/15">
                  Activity {actIdx + 1} of 3
                </span>
              </div>

              <p className="text-slate-100 text-sm sm:text-base leading-relaxed font-extrabold shrink-0">
                {currentActivity.desc}
              </p>

              {/* ================= STATION 1: BUG DETECTIVE LAB ================= */}
              {station === 1 && (
                <div className="flex flex-col gap-3 bg-[#1e1342]/95 border-2 border-cyan-400/40 rounded-2xl p-3.5 sm:p-4 shadow-xl flex-1">
                  <CodeBlock
                    code={animatedFix ? currentActivity.fixedCode : currentActivity.code}
                    interactive={!animatedFix}
                    selectedLine={inspectedLine}
                    buggyLines={animatedFix ? [] : Object.keys(currentActivity.bugs).map(Number)}
                    fixedLines={animatedFix ? Object.keys(currentActivity.bugs).map(Number) : []}
                    onLineClick={(lineNum) => {
                      unlockAudio();
                      setInspectedLine(lineNum);
                    }}
                    badge={animatedFix ? 'python · fixed!' : 'tap a buggy line'}
                  />

                  {/* Inspection / Explanation Box */}
                  {!animatedFix && inspectedLine && currentActivity.bugs[inspectedLine] ? (
                    <div className="bg-[#14082c] border-2 border-rose-400/60 rounded-2xl p-3.5 text-left fade-in-up">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                        <span className="font-code text-xs sm:text-sm font-bold text-rose-300 bg-rose-500/20 px-2.5 py-1 rounded-lg">
                          {currentActivity.bugs[inspectedLine].errorType} · Line {inspectedLine}
                        </span>
                      </div>
                      <p className="font-code text-xs sm:text-sm text-rose-200 mb-2 break-words">
                        {currentActivity.bugs[inspectedLine].trace}
                      </p>
                      <p className="text-slate-100 text-sm sm:text-base font-bold mb-1">
                        Why Python got confused: {currentActivity.bugs[inspectedLine].why}
                      </p>
                      <p className="text-amber-300 text-xs sm:text-sm font-extrabold">
                        💡 Fix Clue: {currentActivity.bugs[inspectedLine].fixNote}
                      </p>
                    </div>
                  ) : !animatedFix ? (
                    <div className="bg-[#14082c]/80 border border-purple-400/30 rounded-xl p-3 text-center text-slate-300 text-xs sm:text-sm font-bold">
                      👆 Tap any highlighted <span className="text-rose-300">🐛 Bug</span> line above to inspect Python&apos;s error clue!
                    </div>
                  ) : (
                    <div className="bg-[#061e16] border-2 border-emerald-400/60 rounded-2xl p-3.5 text-left fade-in-up">
                      <span className="font-code text-xs font-bold uppercase tracking-wider text-emerald-300 block mb-1">
                        ✓ Python Console Output
                      </span>
                      <pre className="font-code text-sm sm:text-base text-emerald-200 whitespace-pre-wrap m-0">
                        {currentActivity.output}
                      </pre>
                    </div>
                  )}

                  {/* Optional Memory Box on Activity 2 */}
                  {currentActivity.memory && (
                    <div className="flex flex-wrap items-center gap-2 bg-[#120728] border border-cyan-400/30 rounded-xl px-3.5 py-2 text-xs sm:text-sm">
                      <span className="text-cyan-300 font-display font-bold">📦 Memory Boxes:</span>
                      <span className="font-code bg-cyan-500/20 text-cyan-200 px-2.5 py-0.5 rounded-md border border-cyan-400/40">
                        score = 50
                      </span>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-center gap-3 mt-auto pt-1">
                    {!animatedFix ? (
                      <button
                        type="button"
                        onClick={handleAnimateFix}
                        className="btn-gold text-sm sm:text-base px-7 py-2.5"
                      >
                        ✨ Animate Fix &amp; Run
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setAnimatedFix(false);
                          setInspectedLine(null);
                        }}
                        className="btn-secondary text-sm sm:text-base px-6 py-2.5"
                      >
                        🔄 Reset Buggy Code
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* ================= STATION 2: CODE-FIXER SANDBOX ================= */}
              {station === 2 && (
                <div className="flex flex-col gap-3 bg-[#1e1342]/95 border-2 border-cyan-400/40 rounded-2xl p-3.5 sm:p-4 shadow-xl flex-1">
                  <CodeBlock
                    code={s2Lines.join('\n')}
                    interactive
                    selectedLine={s2SelectedLine}
                    buggyLines={s2Result?.ok ? [] : [currentActivity.bugLine]}
                    fixedLines={s2Result?.ok ? [currentActivity.bugLine] : []}
                    onLineClick={(lineNum) => {
                      unlockAudio();
                      setS2SelectedLine(lineNum);
                    }}
                    badge="sandbox · tap line to edit"
                  />

                  {/* Interactive Line Editor + One-Tap Fix Chips */}
                  <div className="bg-[#120728] border border-purple-400/35 rounded-2xl p-3 flex flex-col gap-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label htmlFor="s2-editor" className="font-display text-xs sm:text-sm text-amber-300 font-bold">
                        Editing Line {s2SelectedLine} (Tap a chip OR type below):
                      </label>
                    </div>

                    {s2SelectedLine === currentActivity.bugLine && (
                      <div className="flex flex-wrap gap-2">
                        {currentActivity.chips.map((chip, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => {
                              unlockAudio();
                              setS2Lines(prev => prev.map((l, i) => (i === s2SelectedLine - 1 ? chip : l)));
                              setS2Result(null);
                            }}
                            className={`min-h-[48px] px-3 py-2 rounded-xl font-code text-xs sm:text-sm border transition cursor-pointer text-left ${
                              s2Lines[s2SelectedLine - 1] === chip
                                ? 'bg-cyan-500/25 border-cyan-300 text-white font-bold'
                                : 'bg-[#1c103d] border-white/15 text-slate-200 hover:border-cyan-400/60'
                            }`}
                          >
                            {chip}
                          </button>
                        ))}
                      </div>
                    )}

                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        id="s2-editor"
                        type="text"
                        value={s2Lines[s2SelectedLine - 1] || ''}
                        onChange={(e) => {
                          const val = e.target.value;
                          setS2Lines(prev => prev.map((l, i) => (i === s2SelectedLine - 1 ? val : l)));
                          setS2Result(null);
                        }}
                        spellCheck={false}
                        autoCapitalize="none"
                        autoCorrect="off"
                        className="flex-1 min-h-[48px] bg-[#080416] border-2 border-cyan-400/50 focus:border-amber-400 rounded-xl px-3.5 py-2 font-code text-sm sm:text-base text-white outline-none"
                      />
                      <button
                        type="button"
                        onClick={handleRunStation2}
                        className="btn-gold text-sm sm:text-base px-6 py-2.5 shrink-0"
                      >
                        ▶ Run Code
                      </button>
                    </div>
                  </div>

                  {/* Simulated Python Console */}
                  {s2Result && (
                    <div
                      className={`rounded-2xl p-3.5 border-2 text-left fade-in-up ${
                        s2Result.ok
                          ? 'bg-[#061e16] border-emerald-400/70 text-emerald-200'
                          : 'bg-[#260918] border-rose-400/70 text-rose-200'
                      }`}
                    >
                      <span className="font-code text-xs font-bold uppercase tracking-wider block mb-1">
                        {s2Result.ok ? '✓ Console Output (Success!)' : '✕ Python Error Traceback'}
                      </span>
                      <pre className="font-code text-xs sm:text-sm whitespace-pre-wrap m-0">
                        {s2Result.output}
                      </pre>
                    </div>
                  )}
                </div>
              )}

              {/* ================= STATION 3: MULTI-BUG REPAIR CHALLENGE ================= */}
              {station === 3 && (
                <div className="flex flex-col gap-3 bg-[#1e1342]/95 border-2 border-cyan-400/40 rounded-2xl p-3.5 sm:p-4 shadow-xl flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs sm:text-sm font-display font-bold text-amber-300">
                      Bugs Squashed: {s3Progress.fixed.length} / {s3Progress.total}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setS3Lines([...currentActivity.lines]);
                        setS3SelectedLine(currentActivity.bugLines[0]);
                        setS3Result(null);
                      }}
                      className="min-h-[40px] px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-xs font-bold text-slate-200 cursor-pointer"
                    >
                      🔄 Reset Code
                    </button>
                  </div>

                  <CodeBlock
                    code={s3Lines.join('\n')}
                    interactive
                    selectedLine={s3SelectedLine}
                    buggyLines={currentActivity.bugLines.filter(b => !s3Progress.fixed.includes(b))}
                    fixedLines={s3Progress.fixed}
                    onLineClick={(lineNum) => {
                      unlockAudio();
                      setS3SelectedLine(lineNum);
                    }}
                    badge="tap each buggy line"
                  />

                  <div className="bg-[#120728] border border-purple-400/35 rounded-2xl p-3 flex flex-col gap-2.5">
                    <span className="font-display text-xs sm:text-sm text-amber-300 font-bold">
                      Repairing Line {s3SelectedLine}:
                    </span>

                    {currentActivity.chipsByLine[s3SelectedLine] ? (
                      <div className="flex flex-wrap gap-2">
                        {currentActivity.chipsByLine[s3SelectedLine].map((chip, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => {
                              unlockAudio();
                              setS3Lines(prev => prev.map((l, i) => (i === s3SelectedLine - 1 ? chip : l)));
                              setS3Result(null);
                            }}
                            className={`min-h-[48px] px-3 py-2 rounded-xl font-code text-xs sm:text-sm border transition cursor-pointer text-left ${
                              s3Lines[s3SelectedLine - 1] === chip
                                ? 'bg-cyan-500/25 border-cyan-300 text-white font-bold'
                                : 'bg-[#1c103d] border-white/15 text-slate-200 hover:border-cyan-400/60'
                            }`}
                          >
                            {chip}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs sm:text-sm text-slate-300 font-bold">
                        Line {s3SelectedLine} has no bugs! Tap one of the <span className="text-rose-300">🐛 Bug</span> lines above.
                      </p>
                    )}

                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="text"
                        aria-label={`Edit line ${s3SelectedLine}`}
                        value={s3Lines[s3SelectedLine - 1] || ''}
                        onChange={(e) => {
                          const val = e.target.value;
                          setS3Lines(prev => prev.map((l, i) => (i === s3SelectedLine - 1 ? val : l)));
                          setS3Result(null);
                        }}
                        spellCheck={false}
                        autoCapitalize="none"
                        autoCorrect="off"
                        className="flex-1 min-h-[48px] bg-[#080416] border-2 border-cyan-400/50 focus:border-amber-400 rounded-xl px-3.5 py-2 font-code text-sm sm:text-base text-white outline-none"
                      />
                      <button
                        type="button"
                        onClick={handleRunStation3}
                        className="btn-gold text-sm sm:text-base px-6 py-2.5 shrink-0"
                      >
                        ▶ Run Code
                      </button>
                    </div>
                  </div>

                  {s3Result && (
                    <div
                      className={`rounded-2xl p-3.5 border-2 text-left fade-in-up ${
                        s3Result.ok
                          ? 'bg-[#061e16] border-emerald-400/70 text-emerald-200'
                          : 'bg-[#260918] border-rose-400/70 text-rose-200'
                      }`}
                    >
                      <span className="font-code text-xs font-bold uppercase tracking-wider block mb-1">
                        {s3Result.ok ? '✓ Console Output (All Bugs Fixed!)' : '✕ Console Output'}
                      </span>
                      <pre className="font-code text-xs sm:text-sm whitespace-pre-wrap m-0">
                        {s3Result.output}
                      </pre>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Bottom Activity Step Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-3.5 mt-3 shrink-0">
              <button
                type="button"
                onClick={prevActivity}
                disabled={station === 1 && actIdx === 0}
                className="min-h-[48px] bg-[#1c0d3a]/90 hover:bg-[#2c1859] border-2 border-white/25 text-white font-display font-900 text-sm sm:text-base px-5 py-2 rounded-full cursor-pointer transition disabled:opacity-30 disabled:cursor-not-allowed shadow-md"
              >
                ← Previous
              </button>

              <button
                type="button"
                onClick={nextActivity}
                className="btn-gold text-sm sm:text-base font-900 px-6 sm:px-8 py-2.5 rounded-full flex items-center gap-2 shadow-lg hover:scale-105 transition cursor-pointer"
              >
                <span>{station === 3 && actIdx === 2 ? 'Go to Practice Phase' : 'Next Activity'}</span>
                <span>→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
