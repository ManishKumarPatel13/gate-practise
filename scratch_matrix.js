
function cleanMatrixAndMath(text) {
  let clean = text;

  // 1. Matrix replacement
  clean = clean.replace(/\\begin\{pmatrix\}([\s\S]*?)\\end\{pmatrix\}/g, (m, p1) => {
    const rows = p1.split('\\').map(r => r.split('&').map(c => c.trim()));
    const formattedRows = rows.map(r => '[ ' + r.join('   ') + ' ]').join('\n');
    return '\n' + formattedRows + '\n';
  });

  // 2. Trigonometric & Functions
  clean = clean.replace(/\\cos\b/g, 'cos ');
  clean = clean.replace(/\\sin\b/g, 'sin ');
  clean = clean.replace(/\\tan\b/g, 'tan ');
  clean = clean.replace(/\\log\b/g, 'log ');
  clean = clean.replace(/\\ln\b/g, 'ln ');

  // 3. Greek Letters
  clean = clean.replace(/\\theta/g, 'θ');
  clean = clean.replace(/\\alpha/g, 'α');
  clean = clean.replace(/\\beta/g, 'β');
  clean = clean.replace(/\\gamma/g, 'γ');
  clean = clean.replace(/\\lambda/g, 'λ');
  clean = clean.replace(/\\mu/g, 'μ');
  clean = clean.replace(/\\sigma/g, 'σ');
  clean = clean.replace(/\\pi/g, 'π');
  clean = clean.replace(/\\phi/g, 'ϕ');
  clean = clean.replace(/\\omega/g, 'ω');

  // 4. Fractions & Combinations
  clean = clean.replace(/\\binom\{([^\}]+)\}\{([^\}]+)\}/g, 'C($1, $2)');
  clean = clean.replace(/\\frac\{([^\}]+)\}\{([^\}]+)\}/g, '($1/$2)');
  clean = clean.replace(/\\sqrt\{([^\}]+)\}/g, '√($1)');

  // 5. Exponents
  const sups = { '0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','-':'⁻','T':'ᵀ','i':'ⁱ','n':'ⁿ' };
  clean = clean.replace(/\^\{([^\}]+)\}/g, (_, p1) => {
    return p1.split('').map(c => sups[c] || c).join('');
  });
  clean = clean.replace(/\^([0-9T])/g, (m, p1) => sups[p1] || m);

  // 6. Subscripts
  const subs = { '0':'₀','1':'₁','2':'₂','3':'₃','4':'₄','5':'₅','6':'₆','7':'₇','8':'₈','9':'₉','i':'ᵢ','n':'ₙ' };
  clean = clean.replace(/_\{([^\}]+)\}/g, (_, p1) => {
    return p1.split('').map(c => subs[c] || c).join('');
  });
  clean = clean.replace(/_([0-9in])/g, (m, p1) => subs[p1] || m);

  // 7. Strip math delimiters $
  clean = clean.replace(/\$([^\$]+)\$/g, '$1');

  return clean;
}

const text21 = "Let $M = \\begin{pmatrix}\\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta\\end{pmatrix}$ where $\\theta = \\frac{2\\pi}{7}$. Which of the following equals $M^{2023}$?";
console.log("Q21 RAW:", text21);
console.log("Q21 CLEAN:\n", cleanMatrixAndMath(text21));
