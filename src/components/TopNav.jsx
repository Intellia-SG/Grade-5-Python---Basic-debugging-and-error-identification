import React from 'react';
import { unlockAudio } from '../audio.js';

export function BgSymbols() {
  const symbols = [
    { text: 'print()', top: '12%', left: '6%', size: '30px' },
    { text: 'SyntaxError', top: '24%', left: '78%', size: '24px' },
    { text: 'if True:', top: '72%', left: '10%', size: '26px' },
    { text: '🐛', top: '80%', left: '78%', size: '38px' },
    { text: 'NameError', top: '46%', left: '84%', size: '22px' },
    { text: '( )', top: '18%', left: '46%', size: '32px' },
    { text: '""', top: '62%', left: '52%', size: '32px' },
    { text: '#debug', top: '88%', left: '36%', size: '26px' }
  ];

  return (
    <div className="floating-bg-container" aria-hidden="true">
      {symbols.map((s, idx) => (
        <span
          key={idx}
          className="floating-bg-item"
          style={{
            top: s.top,
            left: s.left,
            fontSize: s.size,
            animationDelay: `${idx * 2.2}s`
          }}
        >
          {s.text}
        </span>
      ))}
    </div>
  );
}

export function TopNav({ phase, muted, onToggleMute, onHome, onGoPhase, slideInfo }) {
  const phases = [
    { num: '01', key: 'wonder', label: 'Wonder', icon: '🔍' },
    { num: '02', key: 'story', label: 'Story', icon: '📖' },
    { num: '03', key: 'simulate', label: 'Simulate', icon: '🧪' },
    { num: '04', key: 'practice', label: 'Practice', icon: '🎮' },
    { num: '05', key: 'reflect', label: 'Reflect', icon: '📝' }
  ];

  const handleAction = (fn) => {
    unlockAudio();
    fn();
  };

  return (
    <header className="w-full sticky lg:fixed top-0 left-0 right-0 px-2.5 sm:px-5 py-2 sm:py-3 flex flex-col items-center z-50 pointer-events-none bg-gradient-to-b from-[#0c0424]/95 via-[#0c0424]/75 to-transparent lg:bg-none">
      {/* Row 1: Home | Desktop Phase Bar | Mute + Close */}
      <div className="w-full max-w-7xl flex items-center justify-between gap-2 pointer-events-none">
        {/* Top Left: Home Button Pill */}
        <button
          type="button"
          onClick={() => handleAction(onHome)}
          aria-label="Go to Home screen"
          className="pointer-events-auto min-w-[48px] min-h-[48px] bg-[#180c3c]/90 hover:bg-[#25145b] border border-white/25 text-white font-display font-800 text-xs sm:text-sm px-3.5 sm:px-4 py-2 rounded-full shadow-lg backdrop-blur-md flex items-center justify-center gap-2 cursor-pointer transition-all duration-200 hover:scale-105 shrink-0"
        >
          <span className="text-base">🏠</span>
          <span className="hidden sm:inline">Home</span>
        </button>

        {/* Desktop Center: Capsule Progress Bar */}
        <nav
          aria-label="Lesson Phases"
          className="hidden lg:flex pointer-events-auto bg-[#160a36]/90 border border-white/20 rounded-full px-3 py-1.5 shadow-2xl backdrop-blur-md items-center gap-1.5"
        >
          {phases.map((p, idx) => {
            const isActive = phase === p.key;
            return (
              <React.Fragment key={p.key}>
                {idx > 0 && <span className="w-3 h-[1.5px] bg-white/25 shrink-0" />}
                <button
                  type="button"
                  onClick={() => handleAction(() => onGoPhase(p.key))}
                  aria-current={isActive ? 'step' : undefined}
                  className={`min-h-[48px] px-3 py-1.5 rounded-full font-display font-800 text-sm flex items-center gap-2 transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[#3b1c8c] text-white border-2 border-white shadow-[0_0_16px_rgba(255,255,255,0.45)] scale-105'
                      : 'bg-transparent text-slate-300 hover:text-white border border-transparent hover:border-white/10'
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-full text-xs font-black flex items-center justify-center shrink-0 ${
                      isActive ? 'bg-amber-400 text-slate-950 shadow-sm' : 'bg-white/15 text-slate-200'
                    }`}
                  >
                    {p.num}
                  </span>
                  <span className="text-sm">{p.icon}</span>
                  <span className="tracking-tight">{p.label}</span>
                </button>
              </React.Fragment>
            );
          })}

          <span className="w-3 h-[1.5px] bg-white/25 shrink-0" />

          <button
            type="button"
            onClick={() => handleAction(onToggleMute)}
            aria-label={muted ? 'Unmute audio narration' : 'Mute audio narration'}
            className={`min-h-[48px] px-3.5 py-1.5 rounded-full font-display font-800 text-sm flex items-center gap-2 transition-all duration-200 cursor-pointer border ${
              muted
                ? 'bg-rose-950/80 border-rose-400/50 text-rose-300'
                : 'bg-emerald-950/80 border-emerald-400/50 text-emerald-300'
            }`}
          >
            <span className="text-sm">{muted ? '🔇' : '🔊'}</span>
            <span>{muted ? 'Muted' : 'Unmuted'}</span>
          </button>
        </nav>

        {/* Mobile/Tablet Quick Mute + Close */}
        <div className="flex items-center gap-2 pointer-events-auto shrink-0">
          <button
            type="button"
            onClick={() => handleAction(onToggleMute)}
            aria-label={muted ? 'Unmute audio narration' : 'Mute audio narration'}
            className={`lg:hidden min-w-[48px] min-h-[48px] px-3 rounded-full font-display font-800 text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-all duration-200 cursor-pointer border shadow-lg backdrop-blur-md ${
              muted
                ? 'bg-rose-950/90 border-rose-400/50 text-rose-300'
                : 'bg-emerald-950/90 border-emerald-400/50 text-emerald-300'
            }`}
          >
            <span className="text-base">{muted ? '🔇' : '🔊'}</span>
            <span className="hidden sm:inline">{muted ? 'Muted' : 'Sound On'}</span>
          </button>

          <button
            type="button"
            onClick={() => handleAction(onHome)}
            title="Return Home"
            aria-label="Close and return Home"
            className="min-w-[48px] min-h-[48px] rounded-xl bg-[#3b82f6] hover:bg-blue-600 text-white font-bold text-base flex items-center justify-center shadow-lg transition-all duration-200 cursor-pointer hover:scale-105"
          >
            ✕
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Compact Phase Stepper Row (fits 360px cleanly with >=48px touch targets) */}
      <nav
        aria-label="Lesson Phases Mobile"
        className="lg:hidden pointer-events-auto mt-1.5 w-full max-w-xl bg-[#160a36]/95 border border-white/20 rounded-2xl p-1 shadow-xl backdrop-blur-md grid grid-cols-5 gap-1"
      >
        {phases.map((p) => {
          const isActive = phase === p.key;
          return (
            <button
              key={p.key}
              type="button"
              onClick={() => handleAction(() => onGoPhase(p.key))}
              aria-current={isActive ? 'step' : undefined}
              className={`min-h-[48px] px-1 py-1 rounded-xl font-display font-800 text-[11px] sm:text-xs flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1.5 transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#3b1c8c] text-white border-2 border-amber-300 shadow-[0_0_12px_rgba(250,204,21,0.4)]'
                  : 'bg-transparent text-slate-300 hover:text-white border border-transparent'
              }`}
            >
              <span className="text-sm leading-none">{p.icon}</span>
              <span className="leading-none truncate max-w-full">{p.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Story Slide Progress Track Bar */}
      {slideInfo && (
        <div className="pointer-events-auto mt-2 w-full max-w-xl flex items-center gap-3 fade-in-up px-2">
          <div className="flex-1 bg-white/15 h-2.5 rounded-full overflow-hidden shadow-inner border border-white/10">
            <div
              className="bg-amber-400 h-full rounded-full transition-all duration-300 shadow-[0_0_12px_rgba(250,204,21,0.8)]"
              style={{ width: `${(slideInfo.current / slideInfo.total) * 100}%` }}
            />
          </div>
          <span className="font-display font-900 text-xs sm:text-sm text-white shrink-0">
            {slideInfo.current} / {slideInfo.total}
          </span>
        </div>
      )}
    </header>
  );
}
