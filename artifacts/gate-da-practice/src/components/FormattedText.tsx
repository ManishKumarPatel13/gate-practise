import React from 'react';

interface FormattedTextProps {
  text: string;
  className?: string;
}

// Balanced brace parser for LaTeX macros like \frac{num}{den}, \binom{n}{k}, \sqrt{x}, \bar{x}
function parseBalancedBrace(text: string, startIdx: number): { content: string; nextIdx: number } | null {
  if (startIdx >= text.length || text[startIdx] !== '{') return null;
  let depth = 0;
  const contentStart = startIdx + 1;
  for (let i = startIdx; i < text.length; i++) {
    if (text[i] === '{') depth++;
    else if (text[i] === '}') {
      depth--;
      if (depth === 0) {
        return { content: text.slice(contentStart, i), nextIdx: i + 1 };
      }
    }
  }
  return null;
}

function replaceBalancedMacro(
  text: string, 
  macroName: string, 
  replacer: (arg1: string, arg2: string | null) => string
): string {
  let out = '';
  let i = 0;
  const macroStr = '\\' + macroName;
  const mLen = macroStr.length;
  while (i < text.length) {
    if (text.slice(i, i + mLen) === macroStr && (i + mLen >= text.length || !/[a-zA-Z]/.test(text[i + mLen]))) {
      const res1 = parseBalancedBrace(text, i + mLen);
      if (res1) {
        const res2 = parseBalancedBrace(text, res1.nextIdx);
        if (res2) {
          out += replacer(res1.content, res2.content);
          i = res2.nextIdx;
          continue;
        } else {
          out += replacer(res1.content, null);
          i = res1.nextIdx;
          continue;
        }
      }
    }
    out += text[i];
    i++;
  }
  return out;
}

// Convert math LaTeX tokens into clean HTML with <sub>, <sup>, and Unicode math symbols
export function cleanMathToHTML(raw: string): string {
  if (!raw) return '';
  let clean = raw;

  // 1. Clean LaTeX noise & sizing commands
  clean = clean.replace(/\\displaystyle/g, '');
  clean = clean.replace(/\\big|\\Big|\\left|\\right/g, '');
  clean = clean.replace(/\\\s+/g, ' ');
  clean = clean.replace(/\\,/g, ' ');

  // 2. Balanced brace macro replacements (\frac, \binom, \sqrt, \bar) BEFORE regexes
  clean = replaceBalancedMacro(clean, 'frac', (num, den) => 
    `<span class="inline-flex flex-col text-center align-middle mx-1 font-mono text-xs"><span class="border-b border-foreground/60 px-1 pb-0.5">${cleanMathToHTML(num)}</span><span class="px-1 pt-0.5">${cleanMathToHTML(den || '')}</span></span>`
  );
  clean = replaceBalancedMacro(clean, 'binom', (n, k) => `C(${cleanMathToHTML(n)}, ${cleanMathToHTML(k || '')})`);
  clean = replaceBalancedMacro(clean, 'sqrt', (x) => `√(${cleanMathToHTML(x)})`);
  clean = replaceBalancedMacro(clean, 'bar', (x) => `${cleanMathToHTML(x)}̄`);

  // Negative lookahead for letters so \Pi_{PRS} matches \Pi without matching \Piv
  const NO_LETTER = '(?![a-zA-Z])';

  // 3. Multi-character macro replacements (ALWAYS replace longer macros BEFORE shorter ones!)
  clean = clean.replace(new RegExp('\\\\infty' + NO_LETTER, 'g'), '∞');
  clean = clean.replace(new RegExp('\\\\in' + NO_LETTER, 'g'), '∈');
  clean = clean.replace(new RegExp('\\\\rightarrow' + NO_LETTER, 'g'), '→');
  clean = clean.replace(new RegExp('\\\\to' + NO_LETTER, 'g'), '→');
  clean = clean.replace(new RegExp('\\\\Rightarrow' + NO_LETTER, 'g'), '⇒');
  clean = clean.replace(new RegExp('\\\\Leftrightarrow' + NO_LETTER, 'g'), '⇔');
  clean = clean.replace(new RegExp('\\\\sim' + NO_LETTER, 'g'), '~');
  clean = clean.replace(new RegExp('\\\\times' + NO_LETTER, 'g'), '×');
  clean = clean.replace(new RegExp('\\\\cdot' + NO_LETTER, 'g'), '·');
  clean = clean.replace(new RegExp('\\\\cap' + NO_LETTER, 'g'), '∩');
  clean = clean.replace(new RegExp('\\\\mid' + NO_LETTER, 'g'), '|');
  clean = clean.replace(new RegExp('\\\\Join' + NO_LETTER, 'g'), '⋈');

  // Functions
  clean = clean.replace(new RegExp('\\\\cos' + NO_LETTER, 'g'), 'cos');
  clean = clean.replace(new RegExp('\\\\sin' + NO_LETTER, 'g'), 'sin');
  clean = clean.replace(new RegExp('\\\\tan' + NO_LETTER, 'g'), 'tan');
  clean = clean.replace(new RegExp('\\\\log' + NO_LETTER, 'g'), 'log');
  clean = clean.replace(new RegExp('\\\\ln' + NO_LETTER, 'g'), 'ln');
  clean = clean.replace(new RegExp('\\\\exp' + NO_LETTER, 'g'), 'exp');
  clean = clean.replace(new RegExp('\\\\det' + NO_LETTER, 'g'), 'det');
  clean = clean.replace(new RegExp('\\\\max' + NO_LETTER, 'g'), 'max');
  clean = clean.replace(new RegExp('\\\\min' + NO_LETTER, 'g'), 'min');
  clean = clean.replace(new RegExp('\\\\lim' + NO_LETTER, 'g'), 'lim');

  // Greek Letters
  clean = clean.replace(new RegExp('\\\\Pi' + NO_LETTER, 'g'), 'Π');
  clean = clean.replace(new RegExp('\\\\pi' + NO_LETTER, 'g'), 'π');
  clean = clean.replace(new RegExp('\\\\theta' + NO_LETTER, 'g'), 'θ');
  clean = clean.replace(new RegExp('\\\\alpha' + NO_LETTER, 'g'), 'α');
  clean = clean.replace(new RegExp('\\\\beta' + NO_LETTER, 'g'), 'β');
  clean = clean.replace(new RegExp('\\\\gamma' + NO_LETTER, 'g'), 'γ');
  clean = clean.replace(new RegExp('\\\\lambda' + NO_LETTER, 'g'), 'λ');
  clean = clean.replace(new RegExp('\\\\mu' + NO_LETTER, 'g'), 'μ');
  clean = clean.replace(new RegExp('\\\\sigma' + NO_LETTER, 'g'), 'σ');
  clean = clean.replace(new RegExp('\\\\phi' + NO_LETTER, 'g'), 'ϕ');
  clean = clean.replace(new RegExp('\\\\omega' + NO_LETTER, 'g'), 'ω');
  clean = clean.replace(new RegExp('\\\\Delta' + NO_LETTER, 'g'), 'Δ');
  clean = clean.replace(new RegExp('\\\\Sigma' + NO_LETTER, 'g'), 'Σ');

  // Mathbb / Mathbf
  clean = clean.replace(/\\mathbb\{R\}/g, 'ℝ');
  clean = clean.replace(/\\mathbb\{N\}/g, 'ℕ');
  clean = clean.replace(/\\mathbb\{Z\}/g, 'ℤ');
  clean = clean.replace(/\\mathbb\{Q\}/g, 'ℚ');
  clean = clean.replace(/\\mathbf\{([^}]+)\}/g, '$1');

  // Sums & Integrals
  clean = clean.replace(/\\sum_\{([^}]+)\}\^\{([^}]+)\}/g, '∑<sub>$1</sub><sup>$2</sup>');
  clean = clean.replace(/\\sum_\{([^}]+)\}\^(\S+)/g, '∑<sub>$1</sub><sup>$2</sup>');
  clean = clean.replace(/\\sum_\{([^}]+)\}/g, '∑<sub>$1</sub>');
  clean = clean.replace(new RegExp('\\\\sum' + NO_LETTER, 'g'), '∑');

  // Subscripts & Superscripts
  clean = clean.replace(/_\{([^}]+)\}/g, '<sub>$1</sub>');
  clean = clean.replace(/_([0-9a-zA-Z\-\+]+)/g, '<sub>$1</sub>');
  clean = clean.replace(/\^\{([^}]+)\}/g, '<sup>$1</sup>');
  clean = clean.replace(/\^([0-9a-zA-Z\-\+]+)/g, '<sup>$1</sup>');

  // Logic & Operators
  clean = clean.replace(new RegExp('\\\\forall' + NO_LETTER, 'g'), '∀');
  clean = clean.replace(new RegExp('\\\\exists' + NO_LETTER, 'g'), '∃');
  clean = clean.replace(new RegExp('\\\\neg' + NO_LETTER, 'g'), '¬');
  clean = clean.replace(new RegExp('\\\\land' + NO_LETTER, 'g'), '∧');
  clean = clean.replace(new RegExp('\\\\lor' + NO_LETTER, 'g'), '∨');
  clean = clean.replace(new RegExp('\\\\le' + NO_LETTER, 'g'), '≤');
  clean = clean.replace(new RegExp('\\\\ge' + NO_LETTER, 'g'), '≥');
  clean = clean.replace(new RegExp('\\\\neq' + NO_LETTER, 'g'), '≠');
  clean = clean.replace(new RegExp('\\\\dots' + NO_LETTER, 'g'), '...');
  clean = clean.replace(/\\\{/g, '{').replace(/\\\}/g, '}');

  // Strip math delimiters $ ... $
  clean = clean.replace(/\$\$([^\$]+)\$\$/g, '$1');
  clean = clean.replace(/\$([^\$]+)\$/g, '$1');

  return clean;
}

export function cleanLaTeXAndMath(raw: string): string {
  if (!raw) return '';
  let clean = raw;

  clean = clean.replace(/\\begin\{pmatrix\}([\s\S]*?)\\end\{pmatrix\}/g, (_, p1) => {
    const rawRows = p1.split(/\\\\|\n/);
    const rows: string[] = [];
    for (const r of rawRows) {
      const trimmed = r.trim();
      if (!trimmed) continue;
      const cells = trimmed.split('&').map((c: string) => cleanMathToHTML(c.trim()));
      rows.push(cells.join('  '));
    }
    return ` [ ${rows.join(' ; ')} ] `;
  });

  return cleanMathToHTML(clean);
}

// Matrix component for rich UI rendering
const MatrixView: React.FC<{ rawBody: string }> = ({ rawBody }) => {
  const rawRows = rawBody.split(/\\\\|\n/);
  const rows: string[][] = [];
  for (const r of rawRows) {
    const trimmed = r.trim();
    if (!trimmed) continue;
    const cells = trimmed.split('&').map((c: string) => cleanMathToHTML(c.trim()));
    rows.push(cells);
  }

  return (
    <span className="inline-inline-flex items-center px-2 py-1 mx-1.5 my-1 align-middle rounded-sm border-l-2 border-r-2 border-primary/80 bg-primary/5 font-mono text-xs md:text-sm shadow-2xs">
      <table className="border-collapse">
        <tbody>
          {rows.map((row, rIdx) => (
            <tr key={rIdx}>
              {row.map((cell, cIdx) => (
                <td 
                  key={cIdx} 
                  className="px-1.5 py-0.5 text-center font-semibold tracking-tight text-foreground"
                  dangerouslySetInnerHTML={{ __html: cell }}
                />
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </span>
  );
};

export const FormattedText: React.FC<FormattedTextProps> = ({ text, className = '' }) => {
  if (!text) return null;

  // Split text by Code blocks, Matrix blocks
  const codeParts = text.split(/(```[\s\S]*?```)/g);

  return (
    <div className={`space-y-3 text-foreground/90 leading-relaxed ${className}`}>
      {codeParts.map((part, idx) => {
        if (!part) return null;

        // Render code block
        if (part.startsWith('```') && part.endsWith('```')) {
          const lines = part.slice(3, -3).trim().split('\n');
          let lang = '';
          let codeContent = part.slice(3, -3).trim();
          if (lines.length > 0 && /^[a-zA-Z0-9_-]+$/.test(lines[0].trim())) {
            lang = lines[0].trim();
            codeContent = lines.slice(1).join('\n');
          }

          return (
            <div key={idx} className="my-3 rounded-lg border border-border bg-card p-3.5 font-mono text-xs md:text-sm shadow-xs overflow-x-auto">
              {lang && (
                <div className="text-[10px] font-bold text-muted-foreground uppercase mb-1.5 tracking-wider border-b border-border/40 pb-1">
                  {lang}
                </div>
              )}
              <pre className="whitespace-pre overflow-x-auto leading-relaxed text-foreground">{codeContent}</pre>
            </div>
          );
        }

        // Render text with potential matrix blocks
        const matrixParts = part.split(/(\\begin\{pmatrix\}[\s\S]*?\\end\{pmatrix\})/g);

        return (
          <span key={idx} className="whitespace-pre-line">
            {matrixParts.map((mPart, mIdx) => {
              if (mPart.startsWith('\\begin{pmatrix}') && mPart.endsWith('\\end{pmatrix}')) {
                const body = mPart.replace('\\begin{pmatrix}', '').replace('\\end{pmatrix}', '');
                return <MatrixView key={mIdx} rawBody={body} />;
              }

              const cleanedHTML = cleanMathToHTML(mPart);
              return <span key={mIdx} dangerouslySetInnerHTML={{ __html: cleanedHTML }} />;
            })}
          </span>
        );
      })}
    </div>
  );
};
