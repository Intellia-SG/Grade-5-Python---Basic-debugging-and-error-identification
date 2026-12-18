import React, { useState, useEffect, useRef, useMemo } from 'react';
import { BgSymbols } from '../components/TopNav.jsx';
import { CodeBlock } from '../components/CodeBlock.jsx';
import { PRACTICE_WORLDS, getQuestionsForWorld } from '../pythonData.js';
import { narrate, stopNarration, preloadNarration, say, think, cheer, instruct, unlockAudio } from '../audio.js';

function shuffleMcqOptions(options, correctIdx) {
  const indexed = options.map((text, idx) => ({ text, isCorrect: idx === correctIdx }));
  for (let i = indexed.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
  }
  return {
    options: indexed.map(item => item.text),
    correctIndex: indexed.findIndex(item => item.isCorrect)
  };
}

function shuffleList(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/* =========================================================================
   PRACTICE WORLD SELECT GRID (10 WORLDS × 10 QUESTIONS)
   ========================================================================= */
export function PracticeWorldSelect({ worldResults, onPlay, onGoReflect }) {
  const totalStars = worldResults.reduce((a, b) => a + (b || 0), 0);
  const allWorldsCompleted = worldResults.length === 10 && worldResults.every(r => r != null && r > 0);

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-3 sm:p-5 relative overflow-y-auto overflow-x-hidden select-none z-10">
      <BgSymbols />

      <div className="w-full max-w-5xl lg:max-h-[90dvh] glass-card flex flex-col items-center text-center fade-in-up z-20 my-auto py-4 sm:py-5 px-4 sm:px-6 overflow-hidden">
        <div className="phase-band phase-band--play mb-2 shrink-0" />

        {/* Top Title & Stars Summary */}
        <div className="w-full flex flex-wrap items-center justify-between gap-3 mb-3.5 shrink-0">
          <div className="flex items-center gap-3">
            <span className="text-3xl sm:text-4xl">🎮</span>
            <div className="text-left">
              <h2 className="text-section-heading text-emerald-200 text-xl sm:text-3xl font-900">
                Python Debugging Worlds
              </h2>
              <span className="text-xs sm:text-sm font-extrabold text-emerald-300 block">
                10 Themed Worlds · Need 4/10 Correct to Unlock Next World
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="bg-[#14082c]/90 border-2 border-emerald-400/40 rounded-full px-4 py-2 flex items-center gap-2 shadow-lg min-h-[48px]">
              <span className="text-amber-400 text-lg">⭐</span>
              <span className="font-display font-900 text-white text-sm sm:text-lg">
                {totalStars} / 30
              </span>
            </div>

            {allWorldsCompleted && (
              <button
                type="button"
                onClick={() => {
                  unlockAudio();
                  onGoReflect();
                }}
                className="btn-gold text-sm sm:text-base font-900 px-5 py-2.5 shadow-lg cursor-pointer animate-bounce"
              >
                Go to Reflect 📝
              </button>
            )}
          </div>
        </div>

        {/* 10 Worlds Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4 w-full flex-1 min-h-0 overflow-y-auto p-1">
          {PRACTICE_WORLDS.map((w, idx) => {
            const isUnlocked = idx === 0 || (worldResults[idx - 1] != null && worldResults[idx - 1] > 0);
            const stars = worldResults[idx];

            return (
              <button
                key={w.id}
                type="button"
                disabled={!isUnlocked}
                onClick={() => {
                  if (isUnlocked) {
                    unlockAudio();
                    onPlay(idx);
                  }
                }}
                className={`min-h-[144px] sm:min-h-[168px] p-3 sm:p-4 rounded-2xl border-2 flex flex-col items-center justify-between text-center transition-all duration-300 ${
                  isUnlocked
                    ? 'bg-[#14082c]/95 border-emerald-400/50 hover:border-emerald-300 hover:scale-[1.03] cursor-pointer shadow-xl'
                    : 'bg-[#100724]/40 border-white/10 opacity-50 cursor-not-allowed'
                }`}
              >
                <div className="w-full flex items-center justify-between text-[11px] sm:text-xs font-black text-slate-300">
                  <span className="bg-white/10 px-2 py-0.5 rounded-md">W{idx + 1}</span>
                  <span className="text-emerald-300 font-code font-bold">{w.range}</span>
                </div>

                <span className="text-3xl sm:text-5xl my-1 drop-shadow-md">
                  {isUnlocked ? w.icon : '🔒'}
                </span>

                <span className="font-display font-900 text-white text-sm sm:text-base leading-tight line-clamp-2">
                  {w.name}
                </span>

                <div className="mt-1">
                  {isUnlocked ? (
                    stars != null && stars > 0 ? (
                      <span className="text-amber-400 text-sm sm:text-base tracking-widest font-black">
                        {'★'.repeat(stars)}{'☆'.repeat(3 - stars)}
                      </span>
                    ) : (
                      <span className="text-emerald-400 text-xs sm:text-sm font-900">Play →</span>
                    )
                  ) : (
                    <span className="text-slate-400 text-[11px] font-extrabold">Need 4/10 in W{idx}</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   PRACTICE QUIZ COMPONENT (MCQ, Tap-the-Buggy-Line, Fix-the-Code + Hints)
   ========================================================================= */
export function PracticeQuiz({ worldIndex, muted, addXp, onFinish }) {
  const world = PRACTICE_WORLDS[worldIndex];
  const worldQuestions = useMemo(() => getQuestionsForWorld(worldIndex), [worldIndex]);

  const [qIndex, setQIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState(null);
  const [codeInput, setCodeInput] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [lives, setLives] = useState(3);
  const [streak, setStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [popupState, setPopupState] = useState(null);

  const timerRef = useRef(null);
  const qData = worldQuestions[qIndex] || worldQuestions[0];

  // Shuffle MCQ options or Fix-Code quickChoices when question changes
  const shuffledMcq = useMemo(() => {
    if (qData.type !== 'mcq') return null;
    return shuffleMcqOptions(qData.options, qData.correctAnswer);
  }, [qData]);

  const shuffledQuickChoices = useMemo(() => {
    if (qData.type !== 'fix-code' || !qData.quickChoices) return [];
    return shuffleList(qData.quickChoices);
  }, [qData]);

  useEffect(() => {
    setSelectedChoice(null);
    setShowHint(false);
    setPopupState(null);
    if (qData.type === 'fix-code') {
      const buggyLine = (qData.codeSnippet.split('\n')[qData.buggyLineIndex - 1] || '');
      setCodeInput(buggyLine);
    } else {
      setCodeInput('');
    }

    if (qData.spokenText) {
      narrate(say(qData.spokenText), !muted);
    }
    const nextQ = worldQuestions[qIndex + 1];
    if (nextQ?.spokenText) {
      preloadNarration([say(nextQ.spokenText), think(qData.hint)]);
    } else {
      preloadNarration([think(qData.hint)]);
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      stopNarration();
    };
  }, [qIndex, worldIndex, qData, worldQuestions, muted]);

  const restartQuiz = () => {
    unlockAudio();
    setQIndex(0);
    setLives(3);
    setStreak(0);
    setCorrectCount(0);
    setSelectedChoice(null);
    setShowHint(false);
    setPopupState(null);
  };

  const recordOutcome = (isCorrect, choiceMarker) => {
    if (selectedChoice != null || lives <= 0 || popupState != null) return;
    unlockAudio();
    setSelectedChoice(choiceMarker);

    let updatedLives = lives;
    let updatedCorrectCount = correctCount;

    if (isCorrect) {
      updatedCorrectCount = correctCount + 1;
      setCorrectCount(updatedCorrectCount);
      setStreak(s => s + 1);
      addXp(10);
      narrate(cheer('Correct! Bug squashed!'), !muted);
      setPopupState({
        type: 'correct',
        title: 'Bug Squashed! 🎉',
        text: qData.explanation
      });
    } else {
      updatedLives = lives - 1;
      setLives(updatedLives);
      setStreak(0);
      narrate(instruct('Not quite! Check the explanation.'), !muted);
      setPopupState({
        type: 'incorrect',
        title: 'Not quite!',
        text: qData.explanation
      });
    }

    timerRef.current = setTimeout(() => {
      setPopupState(null);
      if (updatedLives > 0) {
        if (qIndex < worldQuestions.length - 1) {
          setQIndex(i => i + 1);
        } else {
          let stars = 0;
          if (updatedCorrectCount >= 8) stars = 3;
          else if (updatedCorrectCount >= 6) stars = 2;
          else if (updatedCorrectCount >= 4) stars = 1;
          onFinish(worldIndex, stars);
        }
      }
    }, 1300);
  };

  const handleMcqClick = (idx) => {
    const isCorrect = idx === shuffledMcq.correctIndex;
    recordOutcome(isCorrect, idx);
  };

  const handleTapLine = (lineNum) => {
    const isCorrect = lineNum === qData.correctAnswer;
    recordOutcome(isCorrect, lineNum);
  };

  const handleFixSubmit = (submittedText) => {
    const candidate = (submittedText ?? codeInput);
    const trimmedCandidate = candidate.trim();
    const accepted = qData.acceptedAnswers || [qData.correctAnswer];
    // For indentation questions, preserve leading whitespace check if correctAnswer starts with spaces
    const requiresLeadingIndent = /^\s+/.test(qData.correctAnswer);
    const isCorrect = requiresLeadingIndent
      ? accepted.some(ans => candidate === ans || candidate.replace(/\t/g, '    ') === ans)
      : accepted.some(ans => trimmedCandidate === ans.trim());

    recordOutcome(isCorrect, candidate);
  };

  const handleToggleHint = () => {
    unlockAudio();
    const nextShow = !showHint;
    setShowHint(nextShow);
    if (nextShow && qData.hint) {
      narrate(think(qData.hint), !muted);
    }
  };

  const isGameOver = lives <= 0;
  const progressPercent = Math.round(((qIndex + 1) / worldQuestions.length) * 100);

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-3 sm:p-5 relative overflow-y-auto overflow-x-hidden select-none z-10">
      <BgSymbols />

      {/* Center Animated Feedback Popup */}
      {popupState && !isGameOver && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-center justify-center p-4 fade-in-up">
          <div
            className={`w-full max-w-[420px] rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col items-center text-center border-4 border-white/20 transition-all duration-300 ${
              popupState.type === 'correct'
                ? 'bg-gradient-to-b from-emerald-500 via-green-600 to-emerald-700 text-white shadow-[0_0_50px_rgba(52,211,153,0.7)]'
                : 'bg-gradient-to-b from-rose-500 via-red-600 to-rose-700 text-white shadow-[0_0_50px_rgba(244,63,94,0.7)]'
            }`}
          >
            <span className="text-6xl sm:text-7xl mb-3 drop-shadow-lg animate-bounce">
              {popupState.type === 'correct' ? '🎉' : '🐛'}
            </span>
            <h3 className="font-display font-900 text-2xl sm:text-4xl text-white mb-2 leading-tight">
              {popupState.title}
            </h3>
            <p className="font-extrabold text-sm sm:text-lg text-slate-100 leading-relaxed max-w-sm">
              {popupState.text}
            </p>
          </div>
        </div>
      )}

      <div className="w-full max-w-4xl flex flex-col items-center text-center fade-in-up z-20 my-auto">
        {/* Back to Worlds Row */}
        <div className="w-full flex items-center justify-between mb-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              unlockAudio();
              onFinish(worldIndex, null);
            }}
            className="min-h-[48px] bg-[#1c0e3a]/90 hover:bg-[#2e175c] border border-purple-400/40 text-slate-200 font-display font-900 text-sm sm:text-base px-5 py-2 rounded-full flex items-center gap-1.5 cursor-pointer shadow-md transition"
          >
            <span>← Worlds</span>
          </button>

          {!isGameOver && !muted && (
            <button
              type="button"
              onClick={() => {
                unlockAudio();
                narrate(say(qData.spokenText), true);
              }}
              className="min-h-[48px] bg-[#1c0e3a]/90 hover:bg-[#2e175c] border border-cyan-400/40 text-cyan-200 font-display font-900 text-xs sm:text-sm px-4 py-2 rounded-full flex items-center gap-1.5 cursor-pointer shadow-md transition"
            >
              <span>🔊</span>
              <span>Read Question</span>
            </button>
          )}
        </div>

        {/* Outer Main Quiz Card */}
        <div className="w-full bg-[#150a36]/95 border-2 border-purple-400/40 rounded-3xl p-4 sm:p-6 shadow-2xl backdrop-blur-md flex flex-col items-center relative">
          {/* Top World Header Pill */}
          <div className="bg-gradient-to-r from-rose-500 via-pink-500 to-rose-500 text-white font-display font-900 text-base sm:text-xl px-6 py-2 rounded-full shadow-[0_0_25px_rgba(244,63,94,0.75)] mb-3 flex items-center gap-2 shrink-0">
            <span>{world.icon}</span>
            <span>W{worldIndex + 1}: {world.name}</span>
          </div>

          {/* Stats Bar */}
          <div className="w-full flex items-center justify-between px-2 sm:px-8 mb-2.5 shrink-0">
            <div className="bg-[#10072a] border border-purple-400/30 rounded-full px-4 py-1.5 flex items-center gap-2 shadow-inner">
              <span className="text-amber-400 text-base">⭐</span>
              <span className="font-display font-900 text-white text-sm sm:text-base">{correctCount * 10}</span>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2" aria-label={`${lives} hearts remaining`}>
              {[1, 2, 3].map(h => (
                <span key={h} className="text-xl sm:text-3xl drop-shadow-[0_0_12px_rgba(239,68,68,0.75)]">
                  {h <= lives ? '❤️' : '🖤'}
                </span>
              ))}
            </div>

            <div className="bg-[#10072a] border border-purple-400/30 rounded-full px-4 py-1.5 flex items-center gap-2 shadow-inner">
              <span className="text-amber-400 text-base">🔥</span>
              <span className="font-display font-900 text-amber-300 text-sm sm:text-base">{streak}x</span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full flex items-center justify-between text-xs sm:text-sm font-display font-900 text-slate-300 px-1 mb-1 shrink-0">
            <span>Question {qIndex + 1}/{worldQuestions.length}</span>
            <span>{progressPercent}%</span>
          </div>

          <div className="w-full h-2.5 bg-purple-950/80 rounded-full mb-4 overflow-hidden border border-purple-500/20 shrink-0">
            <div
              className="h-full bg-cyan-400 rounded-full transition-all duration-300 shadow-[0_0_14px_rgba(56,189,248,0.85)]"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Game Over Screen */}
          {isGameOver ? (
            <div className="w-full my-auto flex flex-col items-center justify-center gap-4 py-6 shrink-0 fade-in-up">
              <span className="text-6xl drop-shadow-lg">🥺</span>
              <h3 className="font-display font-900 text-rose-500 text-3xl sm:text-4xl">Out of Hearts!</h3>
              <p className="font-extrabold text-slate-200 text-sm sm:text-base max-w-lg text-center leading-relaxed">
                PyBot says: &quot;No worries! Even master programmers hit tough bugs. Retry this world to earn your stars!&quot;
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 mt-2">
                <button
                  type="button"
                  onClick={restartQuiz}
                  className="btn-gold font-display font-900 text-sm sm:text-base px-6 py-2.5 rounded-full flex items-center gap-2 shadow-lg cursor-pointer hover:scale-105 transition"
                >
                  <span>🔁</span>
                  <span>Retry World</span>
                </button>
                <button
                  type="button"
                  onClick={() => onFinish(worldIndex, 0)}
                  className="min-h-[48px] bg-[#1c0d3a] hover:bg-[#2e175c] border border-purple-400/40 text-slate-200 font-display font-900 text-sm sm:text-base px-6 py-2.5 rounded-full flex items-center gap-2 shadow-md cursor-pointer transition"
                >
                  <span>🚪</span>
                  <span>Quit World</span>
                </button>
              </div>
            </div>
          ) : (
            /* Active Question Container */
            <div className="w-full flex flex-col items-center gap-3.5">
              {/* Inner Dark Question Box */}
              <div className="w-full bg-[#0c0520] border-2 border-purple-400/30 rounded-3xl p-4 sm:p-5 pt-6 flex flex-col items-center relative shadow-inner">
                <div className="bg-gradient-to-r from-amber-400 to-yellow-300 text-slate-950 font-display font-900 text-xs sm:text-sm px-5 py-1 rounded-full shadow-[0_0_18px_rgba(250,204,21,0.7)] absolute -top-3.5 tracking-wider uppercase">
                  {qData.type === 'tap-line'
                    ? '✦ TAP THE BUGGY LINE'
                    : qData.type === 'fix-code'
                      ? '✦ FIX THE CODE LINE'
                      : '✦ PYTHON BUG CLUE'}
                </div>

                {/* Question Text */}
                <p className="font-display font-900 text-white text-lg sm:text-2xl max-w-3xl text-center leading-snug mb-3">
                  {qData.questionText}
                </p>

                {/* Code Snippet */}
                <div className="w-full max-w-2xl">
                  <CodeBlock
                    code={qData.codeSnippet}
                    interactive={qData.type === 'tap-line'}
                    disabled={selectedChoice != null}
                    selectedLine={qData.type === 'tap-line' ? selectedChoice : null}
                    highlightLine={qData.type === 'fix-code' ? qData.buggyLineIndex : null}
                    onLineClick={qData.type === 'tap-line' ? handleTapLine : undefined}
                    badge={qData.type === 'tap-line' ? 'tap the buggy line' : 'python'}
                  />
                </div>

                {/* Tailored Pedagogical Hint Button & Box */}
                <div className="w-full max-w-2xl flex flex-col items-center mt-3 gap-2">
                  <button
                    type="button"
                    onClick={handleToggleHint}
                    className="min-h-[48px] bg-purple-900/80 hover:bg-purple-800 border border-amber-400/50 text-amber-200 font-display font-900 text-xs sm:text-sm px-5 py-2 rounded-full transition cursor-pointer flex items-center gap-2"
                  >
                    <span>💡</span>
                    <span>{showHint ? 'Hide Hint' : 'Need a Hint?'}</span>
                  </button>

                  {showHint && (
                    <div className="w-full p-3 bg-amber-950/90 border border-amber-400/60 text-amber-200 rounded-2xl text-xs sm:text-sm font-bold text-center fade-in-up">
                      💡 {qData.hint}
                    </div>
                  )}
                </div>
              </div>

              {/* TYPE 1: MCQ Options */}
              {qData.type === 'mcq' && shuffledMcq && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
                  {shuffledMcq.options.map((opt, idx) => {
                    let btnStyle =
                      'bg-[#14082e]/95 border-2 border-purple-400/30 text-white hover:border-cyan-400 hover:bg-[#1f0f45]';
                    if (selectedChoice != null) {
                      if (idx === shuffledMcq.correctIndex) {
                        btnStyle =
                          'bg-emerald-600 text-white border-2 border-emerald-300 font-900 shadow-[0_0_20px_rgba(52,211,153,0.65)]';
                      } else if (idx === selectedChoice) {
                        btnStyle = 'bg-rose-600 text-white border-2 border-rose-300 font-900 animate-shake';
                      } else {
                        btnStyle = 'bg-[#100724]/40 border-2 border-white/10 text-slate-400 opacity-40';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={selectedChoice != null}
                        onClick={() => handleMcqClick(idx)}
                        className={`min-h-[54px] py-3.5 px-5 rounded-2xl font-display font-900 text-sm sm:text-lg transition-all duration-200 cursor-pointer text-center shadow-lg ${btnStyle}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* TYPE 2: Tap-the-Buggy-Line Hint Prompt */}
              {qData.type === 'tap-line' && (
                <p className="text-cyan-300 font-display text-sm sm:text-base font-bold">
                  👆 Tap directly on Line 1, Line 2, or Line 3 inside the code box above!
                </p>
              )}

              {/* TYPE 3: Fix-the-Code Input + Quick Tap Chips */}
              {qData.type === 'fix-code' && (
                <div className="w-full max-w-2xl flex flex-col gap-3 bg-[#120728] border-2 border-purple-400/35 rounded-2xl p-3.5">
                  {shuffledQuickChoices.length > 0 && (
                    <div className="flex flex-col gap-2">
                      <span className="text-xs sm:text-sm font-display text-cyan-300 font-bold text-left">
                        Quick Tap a Fix for Line {qData.buggyLineIndex} (or edit below):
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {shuffledQuickChoices.map((choice, i) => (
                          <button
                            key={i}
                            type="button"
                            disabled={selectedChoice != null}
                            onClick={() => {
                              setCodeInput(choice);
                              handleFixSubmit(choice);
                            }}
                            className="min-h-[48px] px-3.5 py-2.5 rounded-xl bg-[#1c103d] hover:bg-[#2a195a] border-2 border-purple-400/40 hover:border-cyan-400 font-code text-xs sm:text-sm text-white text-left transition cursor-pointer disabled:opacity-50"
                          >
                            {choice}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      aria-label={`Fix line ${qData.buggyLineIndex}`}
                      value={codeInput}
                      disabled={selectedChoice != null}
                      onChange={(e) => setCodeInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && selectedChoice == null) {
                          handleFixSubmit(codeInput);
                        }
                      }}
                      spellCheck={false}
                      autoCapitalize="none"
                      autoCorrect="off"
                      className="flex-1 min-h-[48px] bg-[#080416] border-2 border-cyan-400/60 focus:border-amber-400 rounded-xl px-4 py-2 font-code text-sm sm:text-base text-white outline-none"
                    />
                    <button
                      type="button"
                      disabled={selectedChoice != null}
                      onClick={() => handleFixSubmit(codeInput)}
                      className="btn-gold text-sm sm:text-base px-6 py-2.5 shrink-0"
                    >
                      Check Fix ✓
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
