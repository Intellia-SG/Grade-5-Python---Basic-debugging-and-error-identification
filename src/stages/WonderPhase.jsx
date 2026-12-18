import React, { useEffect } from 'react';
import { BgSymbols } from '../components/TopNav.jsx';
import { AUDIO_MAP } from '../audioMap.js';
import { narrate, stopNarration, unlockAudio } from '../audio.js';

export function WonderPhase({ muted, onNext }) {
  useEffect(() => {
    if (AUDIO_MAP.wonder_1) {
      narrate(AUDIO_MAP.wonder_1, !muted);
    }
    return () => stopNarration();
  }, [muted]);

  const handleReplay = () => {
    unlockAudio();
    if (AUDIO_MAP.wonder_1) {
      narrate(AUDIO_MAP.wonder_1, true);
    }
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-3 sm:p-5 relative overflow-y-auto overflow-x-hidden select-none z-10">
      <BgSymbols />

      <div className="w-full max-w-2xl glass-card flex flex-col items-center text-center fade-in-up z-20 my-auto">
        {/* Glowing Phase Band */}
        <div className="phase-band phase-band--wonder" />

        <div className="flex items-center gap-2 mb-2">
          <span className="text-3xl">🔍</span>
          <span className="text-purple-300 font-display font-800 text-xs sm:text-sm tracking-wider uppercase">
            Phase 1: Wonder & Curiosity
          </span>
        </div>

        <h2 className="text-main-heading text-purple-200 mb-3 max-w-xl">
          Why Did a Real Moth Stop a Giant Computer?
        </h2>

        {/* Feature Stat Box */}
        <div className="w-full bg-[#1e143c]/90 border border-purple-400/30 rounded-2xl p-4 sm:p-6 mb-4 flex flex-col items-center shadow-xl">
          <div className="text-number text-amber-300 text-3xl sm:text-5xl mb-2">
            September 9, 1947!
          </div>
          <p className="text-body text-slate-200 max-w-lg">
            In 1947, computer pioneer Grace Hopper&apos;s team found a real moth stuck inside a giant computer! Today, any mistake in Python code is still called a <span className="text-amber-300 font-bold">&quot;bug&quot;</span> — and fixing it is called <span className="text-cyan-300 font-bold">debugging</span>.
          </p>
        </div>

        {/* Mascot Thinking Bubble */}
        <div className="flex items-center gap-3 bg-[#14082c]/85 border border-purple-500/30 rounded-2xl sm:rounded-full px-4 sm:px-5 py-2.5 mb-5 max-w-xl">
          <div className="w-9 h-9 rounded-full bg-purple-500/30 text-purple-200 flex items-center justify-center font-bold text-lg shrink-0">
            🤖
          </div>
          <p className="text-slate-200 text-xs sm:text-sm font-semibold text-left sm:text-center">
            How can we read Python&apos;s error clues and squash bugs before our games crash?
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {!muted && (
            <button
              type="button"
              onClick={handleReplay}
              className="btn-secondary text-sm sm:text-base flex items-center gap-2"
            >
              <span>🔊</span>
              <span>Replay Audio</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              unlockAudio();
              onNext();
            }}
            className="btn-gold flex items-center gap-2"
          >
            <span>Explore the Story</span>
            <span>→</span>
          </button>
        </div>
      </div>
    </div>
  );
}
