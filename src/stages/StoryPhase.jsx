import React, { useState, useEffect } from 'react';
import { BgSymbols } from '../components/TopNav.jsx';
import { AUDIO_MAP } from '../audioMap.js';
import { narrate, stopNarration, preloadNarration, unlockAudio } from '../audio.js';

export const STORY_SLIDES = [
  {
    id: 1,
    title: 'The Glitched Arcade Launch!',
    audioKey: 'story_1',
    image: '/assets/images/slide1.jpg',
    body: "Maya and her robot buddy PyBot built a space-dodge game in Python for the coding fair. Suddenly, when Maya presses Run, PyBot's screen flashes red and freezes! A software bug crept into the code.",
    quote: 'A bug is a mistake in code that stops a program from working right.',
    bubble: 'Beep-boop! Help, Maya! My Python code has glitches everywhere!'
  },
  {
    id: 2,
    title: 'Enter Debugging Mode!',
    audioKey: 'story_2',
    image: '/assets/images/slide2.jpg',
    body: 'Maya activates her Bug Detective visor! Finding and fixing mistakes in a program is called debugging. Even the word bug became famous in 1947 when engineers found a real moth inside a computer.',
    quote: 'Debugging = Reading code carefully, spotting the error, and fixing it!',
    bubble: 'No real moths inside me — just sneaky Python mistakes to squash!'
  },
  {
    id: 3,
    title: 'Clue #1: Missing Quotes & Brackets',
    audioKey: 'story_3',
    image: '/assets/images/slide3.jpg',
    body: 'First, PyBot tries print("Ready!) and Python stops with a SyntaxError! Syntax rules are like grammar for Python: every opening quote " or bracket ( needs a matching closing twin.',
    quote: 'SyntaxError = Python spotted broken punctuation or grammar rules!',
    bubble: 'Every opening quote or bracket needs its matching twin to close it!'
  },
  {
    id: 4,
    title: 'Clue #2: Spelling & Capital Letters!',
    audioKey: 'story_4',
    image: '/assets/images/slide4.jpg',
    body: 'Next, Maya spots Print("Go!") with a capital P and prnt("Hi!") missing an i. Python is super picky about spelling and uppercase versus lowercase letters! Commands like print() must be lowercase.',
    quote: 'Python is case-sensitive: print works, while Print causes an error!',
    bubble: 'One tiny typo or capital letter confuses Python completely!'
  },
  {
    id: 5,
    title: 'Clue #3: Mystery Missing Variables',
    audioKey: 'story_5',
    image: '/assets/images/slide5.jpg',
    body: 'PyBot tries print(scroe) even though Maya created score = 10 above it. Python shouts NameError! Variables must be created before you use them, and spelled identically every time.',
    quote: 'NameError = Python does not recognize that variable or command name.',
    bubble: 'Check every letter of your variable names — even one swapped letter breaks it!'
  },
  {
    id: 6,
    title: 'Clue #4: Colons & Indentation',
    audioKey: 'story_6',
    image: '/assets/images/slide6.jpg',
    body: 'Inside the jump code, Maya finds if score > 5 without a colon : at the end, and the next line is not pushed right with spaces! Lines inside if, else, and for blocks must be indented.',
    quote: 'Colon (:) starts the block, and Indentation (4 spaces) puts code inside it!',
    bubble: 'Think of the colon as a doorway and indentation as stepping inside!'
  },
  {
    id: 7,
    title: 'Clue #5: TypeError & Logic Bugs',
    audioKey: 'story_7',
    image: '/assets/images/slide7.jpg',
    body: 'PyBot tries "Level " + 5 and hits a TypeError because text strings and numbers do not mix without str(5). Then score = score - 10 subtracts instead of adding — that is a sneaky Logic Error!',
    quote: 'TypeError = Mismatched types. Logic Error = Runs, but gives the wrong answer!',
    bubble: 'Always check your output — no crash does not always mean no bug!'
  },
  {
    id: 8,
    title: 'Ready for the Bug Detective Lab!',
    audioKey: 'story_8',
    image: '/assets/images/slide8.jpg',
    body: "Maya fixes the final bug, and PyBot's arcade game bursts to life with glowing stars! Now it is your turn to enter the Simulation Stations, trace Python code, and squash bugs in the sandbox!",
    quote: 'Read the error clue, check the line number, and debug like a pro!',
    bubble: 'Step into the Bug Detective Lab and show off your debugging skills!'
  }
];

export function StoryPhase({ muted, onDone, onSlideChange }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const slide = STORY_SLIDES[slideIdx];

  useEffect(() => {
    if (onSlideChange) {
      onSlideChange(slideIdx + 1, STORY_SLIDES.length);
    }
    const audioData = AUDIO_MAP[slide.audioKey];
    if (audioData) {
      narrate(audioData, !muted);
    }
    // Preload next slide's audio for zero-latency turn
    const nextSlide = STORY_SLIDES[slideIdx + 1];
    if (nextSlide && AUDIO_MAP[nextSlide.audioKey]) {
      preloadNarration([AUDIO_MAP[nextSlide.audioKey]]);
    }
    return () => stopNarration();
  }, [slideIdx, muted, onSlideChange, slide.audioKey]);

  const goNext = () => {
    unlockAudio();
    if (slideIdx < STORY_SLIDES.length - 1) {
      setSlideIdx(i => i + 1);
    } else {
      onDone();
    }
  };

  const goPrev = () => {
    unlockAudio();
    if (slideIdx > 0) setSlideIdx(i => i - 1);
  };

  const replaySlide = () => {
    unlockAudio();
    const audioData = AUDIO_MAP[slide.audioKey];
    if (audioData) narrate(audioData, true);
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-3 sm:p-5 relative overflow-y-auto overflow-x-hidden select-none z-10">
      <BgSymbols />

      {/* Main Story Card */}
      <div className="w-full max-w-5xl lg:max-h-[82dvh] bg-[#160b36]/95 border-2 border-purple-400/40 rounded-3xl p-4 sm:p-7 shadow-2xl backdrop-blur-md grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8 items-center fade-in-up z-20 my-auto">
        {/* Left Column: Anime Illustration */}
        <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-white/20 aspect-square max-h-[340px] sm:max-h-[400px] md:max-h-[430px] w-full bg-black/40 flex items-center justify-center mx-auto">
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover rounded-3xl hover:scale-105 transition-transform duration-500"
          />
          {!muted && (
            <button
              type="button"
              onClick={replaySlide}
              aria-label="Replay slide narration"
              className="absolute bottom-3 right-3 min-w-[48px] min-h-[48px] px-3.5 py-2 rounded-full bg-[#14082c]/90 hover:bg-[#2a155a] border border-amber-400/60 text-amber-300 font-display text-xs sm:text-sm flex items-center gap-1.5 shadow-lg cursor-pointer"
            >
              <span>🔊</span>
              <span>Replay</span>
            </button>
          )}
        </div>

        {/* Right Column: Narrative Typography & Callout Pills */}
        <div className="flex flex-col items-start text-left justify-center gap-3.5 sm:gap-4 py-1 min-w-0">
          <h2 className="font-display font-900 text-2xl sm:text-3xl lg:text-4xl text-amber-400 leading-tight drop-shadow-md">
            {slide.title}
          </h2>

          <p className="text-slate-100 text-base sm:text-lg lg:text-xl leading-relaxed font-extrabold drop-shadow-sm">
            {slide.body}
          </p>

          {/* Pull-Quote Sparkle Pill */}
          <div className="w-full bg-[#1e0e45] border-2 border-amber-400/60 rounded-2xl px-4 sm:px-5 py-3 text-center text-amber-300 font-display font-900 text-sm sm:text-base lg:text-lg flex items-center justify-center gap-2.5 shadow-lg">
            <span className="shrink-0 text-xl">✨</span>
            <span className="leading-snug">&quot;{slide.quote}&quot;</span>
            <span className="shrink-0 text-xl">✨</span>
          </div>

          {/* Mascot Speech Bubble Pill */}
          <div className="flex items-center gap-3 w-full mt-0.5">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-amber-400 flex items-center justify-center text-2xl sm:text-3xl shadow-lg shrink-0">
              🤖
            </div>
            <div className="bg-white text-[#0c031d] rounded-2xl px-4 sm:px-6 py-3 font-display font-900 text-sm sm:text-base lg:text-lg shadow-xl flex-1 text-left leading-snug">
              {slide.bubble}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation Row: Back, Dots, Next */}
      <div className="w-full max-w-4xl flex items-center justify-between gap-2 mt-3 z-20 shrink-0">
        <button
          type="button"
          onClick={goPrev}
          disabled={slideIdx === 0}
          className="min-h-[48px] bg-[#1c0d3a]/90 hover:bg-[#2c1859] border-2 border-white/30 text-white font-display font-900 text-sm sm:text-lg px-5 sm:px-9 py-2.5 rounded-full cursor-pointer transition disabled:opacity-30 disabled:cursor-not-allowed shadow-xl hover:scale-105"
        >
          ← Back
        </button>

        {/* Dots Indicator */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 flex-wrap justify-center">
          {STORY_SLIDES.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => {
                unlockAudio();
                setSlideIdx(i);
              }}
              className={`min-w-[28px] min-h-[28px] flex items-center justify-center cursor-pointer`}
            >
              <span
                className={`block rounded-full transition-all ${
                  i === slideIdx
                    ? 'w-4 h-4 bg-amber-400 shadow-[0_0_16px_rgba(250,204,21,0.9)]'
                    : 'w-2.5 h-2.5 bg-white/35 hover:bg-white/70'
                }`}
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={goNext}
          className="btn-gold text-sm sm:text-lg px-5 sm:px-10 py-2.5 font-900 flex items-center gap-2 shadow-[0_0_35px_rgba(250,204,21,0.85)] hover:scale-105"
        >
          <span>{slideIdx === STORY_SLIDES.length - 1 ? 'Enter Lab 🧪' : 'Next'}</span>
          <span>→</span>
        </button>
      </div>
    </div>
  );
}
