import React from 'react';

const KEYWORDS = new Set(['if', 'else', 'elif', 'for', 'in', 'while', 'def', 'return', 'and', 'or', 'not']);
const BUILTINS = new Set(['print', 'range', 'len', 'str', 'int', 'float']);
const BOOLEANS = new Set(['True', 'False', 'None']);

/**
 * Tokenizes a single line of Python code for safe, clear beginner-friendly syntax highlighting.
 */
function highlightPythonLine(line) {
  if (!line) return <span>&nbsp;</span>;
  const commentIdx = line.indexOf('#');
  const codePart = commentIdx >= 0 ? line.slice(0, commentIdx) : line;
  const commentPart = commentIdx >= 0 ? line.slice(commentIdx) : '';

  const tokens = [];
  const regex = /("[^"]*"|'[^']*'|\b\d+\b|\b[A-Za-z_][A-Za-z0-9_]*\b|[()[\]:.,=+\-*/<>!]+)/g;
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(codePart)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ type: 'plain', val: codePart.slice(lastIndex, match.index) });
    }
    const val = match[0];
    if (val.startsWith('"') || val.startsWith("'")) {
      tokens.push({ type: 'string', val });
    } else if (/^\d+$/.test(val)) {
      tokens.push({ type: 'number', val });
    } else if (KEYWORDS.has(val)) {
      tokens.push({ type: 'keyword', val });
    } else if (BUILTINS.has(val)) {
      tokens.push({ type: 'builtin', val });
    } else if (BOOLEANS.has(val)) {
      tokens.push({ type: 'boolean', val });
    } else if (/^[()[\]:.,=+\-*/<>!]+$/.test(val)) {
      tokens.push({ type: 'punct', val });
    } else {
      tokens.push({ type: 'ident', val });
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < codePart.length) {
    tokens.push({ type: 'plain', val: codePart.slice(lastIndex) });
  }

  const colorMap = {
    string: 'text-emerald-300',
    number: 'text-amber-300',
    keyword: 'text-pink-400 font-bold',
    builtin: 'text-cyan-300 font-bold',
    boolean: 'text-purple-300 font-bold',
    punct: 'text-yellow-200',
    ident: 'text-slate-100',
    plain: 'text-slate-100'
  };

  return (
    <>
      {tokens.map((tok, i) => (
        <span key={i} className={colorMap[tok.type] || 'text-slate-100'}>
          {tok.val}
        </span>
      ))}
      {commentPart && <span className="text-slate-400 italic">{commentPart}</span>}
    </>
  );
}

/**
 * Responsive Python Code Block with line numbers and optional tap-to-select line support.
 * Ensures zero page-level horizontal overflow by containing scroll internally.
 */
export function CodeBlock({
  code = '',
  interactive = false,
  selectedLine = null,
  buggyLines = [],
  fixedLines = [],
  highlightLine = null,
  onLineClick,
  disabled = false,
  badge = 'python'
}) {
  const lines = code.split('\n');

  return (
    <div className="w-full max-w-full rounded-2xl bg-[#090418] border-2 border-purple-400/35 shadow-xl overflow-hidden text-left">
      {/* Mini IDE Top Bar */}
      <div className="flex items-center justify-between px-3.5 py-2 bg-[#140a2e] border-b border-white/10">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
        </div>
        <span className="font-code text-[11px] sm:text-xs font-bold text-cyan-300 tracking-wide uppercase">
          {badge}
        </span>
      </div>

      {/* Scroll-contained code area */}
      <div className="w-full overflow-x-auto p-2 sm:p-3">
        <div className="flex flex-col gap-1 min-w-0">
          {lines.map((lineText, idx) => {
            const lineNum = idx + 1;
            const isSelected = selectedLine === lineNum;
            const isBuggy = buggyLines.includes(lineNum);
            const isFixed = fixedLines.includes(lineNum);
            const isHighlighted = highlightLine === lineNum;

            let rowStyle = 'border-transparent bg-transparent';
            if (isFixed) {
              rowStyle = 'border-emerald-400/70 bg-emerald-500/15';
            } else if (isBuggy && isSelected) {
              rowStyle = 'border-rose-400 bg-rose-500/20 shadow-[0_0_12px_rgba(244,63,94,0.35)]';
            } else if (isBuggy) {
              rowStyle = 'border-rose-400/50 bg-rose-500/10 hover:bg-rose-500/20';
            } else if (isSelected) {
              rowStyle = 'border-cyan-400 bg-cyan-500/20 shadow-[0_0_12px_rgba(56,189,248,0.35)]';
            } else if (isHighlighted) {
              rowStyle = 'border-amber-400/70 bg-amber-500/15';
            } else if (interactive && !disabled) {
              rowStyle = 'border-white/5 hover:border-cyan-400/50 hover:bg-white/5';
            }

            if (interactive) {
              return (
                <button
                  key={lineNum}
                  type="button"
                  disabled={disabled}
                  onClick={() => onLineClick && onLineClick(lineNum, lineText)}
                  className={`w-full min-h-[48px] px-2.5 py-2 rounded-xl border-2 flex items-center gap-3 text-left transition-all cursor-pointer disabled:cursor-default ${rowStyle}`}
                >
                  <span className="font-code text-xs sm:text-sm font-bold text-slate-400 w-6 text-right shrink-0 select-none">
                    {lineNum}
                  </span>
                  <code className="font-code text-sm sm:text-base whitespace-pre-wrap break-all sm:whitespace-pre sm:break-normal flex-1 leading-snug">
                    {highlightPythonLine(lineText)}
                  </code>
                  {isBuggy && !isFixed && (
                    <span className="text-xs font-display font-bold bg-rose-500/30 text-rose-200 px-2 py-0.5 rounded-full shrink-0">
                      🐛 Bug
                    </span>
                  )}
                  {isFixed && (
                    <span className="text-xs font-display font-bold bg-emerald-500/30 text-emerald-200 px-2 py-0.5 rounded-full shrink-0">
                      ✓ Fixed
                    </span>
                  )}
                </button>
              );
            }

            return (
              <div
                key={lineNum}
                className={`w-full px-2.5 py-1.5 rounded-lg border flex items-center gap-3 ${rowStyle}`}
              >
                <span className="font-code text-xs sm:text-sm font-bold text-slate-500 w-5 text-right shrink-0 select-none">
                  {lineNum}
                </span>
                <code className="font-code text-sm sm:text-base whitespace-pre-wrap break-words flex-1 leading-relaxed">
                  {highlightPythonLine(lineText)}
                </code>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
