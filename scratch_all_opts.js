
const fs = require('fs');
const content = fs.readFileSync('artifacts/gate-da-practice/src/data/gateQuestions.ts', 'utf8');
const jsonMatch = content.match(/export const papers: Record<number, Paper> = ({[\s\S]*});/);

function cleanMath(text) {
  if (!text) return '';
  let clean = text;

  // Clean backslashes before spaces like \ 
  clean = clean.replace(/\\\s+/g, ' ');

  // Combinations: \binom{12}{2} -> C(12, 2)
  clean = clean.replace(/\\binom\{([^\}]+)\}\{([^\}]+)\}/g, 'C($1, $2)');

  // Fractions: \frac{4}{3} -> (4/3)
  clean = clean.replace(/\\frac\{([^\}]+)\}\{([^\}]+)\}/g, '($1/$2)');

  // Bar: \bar{X} -> X̄
  clean = clean.replace(/\\bar\{([^\}]+)\}/g, '$1̄');

  // Sqrt: \sqrt{n} -> √n
  clean = clean.replace(/\\sqrt\{([^\}]+)\}/g, '√($1)');

  // Sums: \sum_{i=1}^n -> ∑ᵢ₌₁ⁿ
  clean = clean.replace(/\\sum_\{i=1\}\^n/g, '∑ᵢ₌₁ⁿ');
  clean = clean.replace(/\\sum_\{([^\}]+)\}\^(\w+)/g, '∑_($1)^$2');

  // Logic & Symbols
  clean = clean.replace(/\\forall/g, '∀');
  clean = clean.replace(/\\exists/g, '∃');
  clean = clean.replace(/\\Rightarrow/g, '⇒');
  clean = clean.replace(/\\Leftrightarrow/g, '⇔');
  clean = clean.replace(/\\neg/g, '¬');
  clean = clean.replace(/\\land/g, '∧');
  clean = clean.replace(/\\lor/g, '∨');
  clean = clean.replace(/\\pi/g, 'π');
  clean = clean.replace(/\\cdot/g, '·');
  clean = clean.replace(/\\le/g, '≤');
  clean = clean.replace(/\\ge/g, '≥');
  clean = clean.replace(/\\neq/g, '≠');
  clean = clean.replace(/\\in/g, '∈');
  clean = clean.replace(/\\infty/g, '∞');
  clean = clean.replace(/\\\{/g, '{').replace(/\\\}/g, '}');

  // Exponents with braces: e^{-1} -> e⁻¹, 2^{25} -> 2²⁵
  const sups = { '0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','-':'⁻','T':'ᵀ','i':'ⁱ','n':'ⁿ' };
  clean = clean.replace(/\^\{([^\}]+)\}/g, (m, p1) => {
    return p1.split('').map(c => sups[c] || c).join('');
  });
  clean = clean.replace(/\^([0-9T])/g, (m, p1) => sups[p1] || m);

  // Subscripts: X_i -> Xᵢ, n_1 -> n₁
  const subs = { '0':'₀','1':'₁','2':'₂','3':'₃','4':'₄','5':'₅','6':'₆','7':'₇','8':'₈','9':'₉','i':'ᵢ','n':'ₙ' };
  clean = clean.replace(/_\{([^\}]+)\}/g, (m, p1) => {
    return p1.split('').map(c => subs[c] || c).join('');
  });
  clean = clean.replace(/_([0-9i])/g, (m, p1) => subs[p1] || m);

  // Strip math delimiters $ ... $
  clean = clean.replace(/\$([^\$]+)\$/g, '$1');

  return clean.trim();
}

if (jsonMatch) {
  const papers = eval('(' + jsonMatch[1] + ')');
  const mock1 = papers['2027'];
  mock1.questions.forEach(q => {
    if (q.options) {
      q.options.forEach((opt, i) => {
        if (opt.includes('$') || opt.includes('\\') || opt.includes('`')) {
          console.log(`Q${q.questionNumber} [${String.fromCharCode(65+i)}]:`);
          console.log(`  RAW: ${JSON.stringify(opt)}`);
          console.log(`  CLEAN: ${cleanMath(opt)}\n`);
        }
      });
    }
  });
}
