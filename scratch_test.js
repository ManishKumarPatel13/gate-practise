
function formatMathAndMarkdown(text) {
  if (!text) return '';

  // 1. Handle code blocks ```sql ... ``` or ``` ... ```
  if (text.startsWith('```') && text.endsWith('```')) {
    const lines = text.split('\n');
    const code = lines.slice(1, -1).join('\n');
    return { type: 'code', lang: lines[0].replace('```', ''), content: code };
  }

  // 2. Clean LaTeX math formatting
  let clean = text;

  // inom{n}{k} -> C(n, k) or (n k)
  clean = clean.replace(/\\binom\{(\w+)\}\{(\w+)\}/g, 'C($1, $2)');
  clean = clean.replace(/\\binom\{(\d+)\}\{(\d+)\}/g, 'C($1, $2)');

  // rac{a}{b} -> a/b
  clean = clean.replace(/\\frac\{([^\}]+)\}\{([^\}]+)\}/g, '$1/$2');

  // ar{X} -> X̄
  clean = clean.replace(/\\bar\{([^\}]+)\}/g, '$1̄');

  // \sqrt{n} -> √n
  clean = clean.replace(/\\sqrt\{([^\}]+)\}/g, '√($1)');

  // \sum_{i=1}^n -> ∑(i=1..n)
  clean = clean.replace(/\\sum_\{([^\}]+)\}\^(\w+)/g, '∑_($1)^$2');
  clean = clean.replace(/\\sum_\{([^\}]+)\}/g, '∑_($1)');

  // Symbols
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

  // Superscripts & Subscripts in Math
  clean = clean.replace(/\^(\d+)/g, (m, p1) => {
    const sups = { '0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹' };
    return p1.split('').map(c => sups[c] || c).join('');
  });
  clean = clean.replace(/\^(-1)/g, '⁻¹');
  clean = clean.replace(/\^T/g, 'ᵀ');

  clean = clean.replace(/_(\d+)/g, (m, p1) => {
    const subs = { '0':'₀','1':'₁','2':'₂','3':'₃','4':'₄','5':'₅','6':'₆','7':'₇','8':'₈','9':'₉' };
    return p1.split('').map(c => subs[c] || c).join('');
  });

  // Strip math delimiters $ ... $
  clean = clean.replace(/\$([^\$]+)\$/g, '$1');

  return { type: 'text', content: clean.trim() };
}

const testCases = [
  "$\\binom{12}{2}/\\binom{17}{2}$",
  "$\\binom{14}{3}/\\binom{17}{3}$",
  "$\\forall x \\forall y\\ Sibling(x,y) \\Rightarrow Sibling(y,x)$",
  "$\\exists x\\ Likes(x, Chocolate) \\Rightarrow \\neg \\forall x\\ \\neg Likes(x, Chocolate)$",
  "$T(n) = T(n/3) + T(2n/3) + O(n)$",
  "$2^{25}(2^{25}-1)/(2^{50}-1)$",
  "$25\\pi$",
  "$\\frac{4}{3}\\pi \\cdot 25$",
  "$\\sum_{i=1}^n (X_i/2)^2$ follows Chi-square with $n$ degrees of freedom.",
  "$\\sum_{i=1}^n (X_i-\\bar{X})^2/4$ follows Chi-square with $(n-1)$ degrees of freedom.",
  "$M^T = M$",
  "$M^{-1}$",
  "$I_2$"
];

testCases.forEach(tc => {
  console.log(tc, "===>", formatMathAndMarkdown(tc).content);
});
