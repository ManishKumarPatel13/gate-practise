import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

type AngleMode = 'Deg' | 'Rad';
type BinaryOperator = '+' | '-' | '*' | '/' | '^' | 'mod' | 'root' | 'logyx';

function formatNumber(value: number) {
  if (!Number.isFinite(value)) return 'Error';
  if (Math.abs(value) < 1e-12) return '0';
  return Number(value.toPrecision(12)).toString();
}

function factorial(value: number) {
  if (!Number.isFinite(value) || value < 0 || !Number.isInteger(value)) {
    return Number.NaN;
  }
  let result = 1;
  for (let i = 2; i <= value; i += 1) result *= i;
  return result;
}

function tokenize(expression: string) {
  return expression.match(/(?:\d+(?:\.\d*)?|\.\d+)|[()+\-*/^%]/g) ?? [];
}

function evaluateExpression(expression: string) {
  const tokens = tokenize(expression);
  let position = 0;

  const peek = () => tokens[position];
  const consume = () => tokens[position++];

  const parsePrimary = (): number => {
    const token = consume();
    if (token === '(') {
      const value = parseAdditive();
      if (consume() !== ')') throw new Error('Unmatched parenthesis');
      return value;
    }
    if (!token || Number.isNaN(Number(token))) throw new Error('Invalid expression');
    return Number(token);
  };

  const parseUnary = (): number => {
    if (peek() === '+') {
      consume();
      return parseUnary();
    }
    if (peek() === '-') {
      consume();
      return -parseUnary();
    }
    return parsePrimary();
  };

  const parsePower = (): number => {
    const left = parseUnary();
    if (peek() === '^') {
      consume();
      return left ** parsePower();
    }
    return left;
  };

  const parseMultiplicative = (): number => {
    let value = parsePower();
    while (peek() === '*' || peek() === '/' || peek() === '%') {
      const operator = consume();
      const right = parsePower();
      if (operator === '*') value *= right;
      if (operator === '/') value /= right;
      if (operator === '%') value %= right;
    }
    return value;
  };

  const parseAdditive = (): number => {
    let value = parseMultiplicative();
    while (peek() === '+' || peek() === '-') {
      const operator = consume();
      const right = parseMultiplicative();
      value = operator === '+' ? value + right : value - right;
    }
    return value;
  };

  const result = parseAdditive();
  if (position !== tokens.length) throw new Error('Invalid expression');
  return result;
}

export function VirtualCalculator() {
  const [display, setDisplay] = useState('0');
  const [expression, setExpression] = useState('');
  const [waitingForOperand, setWaitingForOperand] = useState(false);
  const [angleMode, setAngleMode] = useState<AngleMode>('Deg');
  const [memory, setMemory] = useState(0);
  const [pendingBinary, setPendingBinary] = useState<BinaryOperator | null>(null);
  const [helpOpen, setHelpOpen] = useState(false);

  const value = Number(display);
  const hasError = display === 'Error' || !Number.isFinite(value);

  const reset = () => {
    setDisplay('0');
    setExpression('');
    setWaitingForOperand(false);
    setPendingBinary(null);
  };

  const inputDigit = (digit: string) => {
    if (hasError || waitingForOperand) {
      setDisplay(digit);
      setWaitingForOperand(false);
      return;
    }
    setDisplay(display === '0' ? digit : display + digit);
  };

  const inputDecimal = () => {
    if (hasError || waitingForOperand) {
      setDisplay('0.');
      setWaitingForOperand(false);
      return;
    }
    if (!display.includes('.')) setDisplay(`${display}.`);
  };

  const commitEntry = () => {
    setExpression((current) => `${current}${display}`);
  };

  const calculatePending = (left: number, right: number, operator: BinaryOperator) => {
    if (operator === '+') return left + right;
    if (operator === '-') return left - right;
    if (operator === '*') return left * right;
    if (operator === '/') return left / right;
    if (operator === '^') return left ** right;
    if (operator === 'mod') return left % right;
    if (operator === 'root') return right ** (1 / left);
    return Math.log(right) / Math.log(left);
  };

  const pressOperator = (operator: BinaryOperator) => {
    if (hasError) return;
    if (pendingBinary && !waitingForOperand) {
      const result = calculatePending(Number(expression.split(/[+\-*/^%]/).pop()), value, pendingBinary);
      setDisplay(formatNumber(result));
      setExpression(`${formatNumber(result)}${operator === 'mod' ? '%' : operator === 'root' || operator === 'logyx' ? '' : operator}`);
    } else {
      commitEntry();
      setExpression((current) => `${current}${operator === 'mod' ? '%' : operator === 'root' || operator === 'logyx' ? '' : operator}`);
    }
    setPendingBinary(operator);
    setWaitingForOperand(true);
  };

  const pressEquals = () => {
    if (hasError) return;
    if (pendingBinary) {
      const leftExpression = expression.replace(/[+\-*/^%]$/, '');
      const left = evaluateExpression(leftExpression);
      const result = calculatePending(left, value, pendingBinary);
      setDisplay(formatNumber(result));
      setExpression('');
      setPendingBinary(null);
      setWaitingForOperand(true);
      return;
    }
    try {
      const result = evaluateExpression(`${expression}${display}`);
      setDisplay(formatNumber(result));
      setExpression('');
      setWaitingForOperand(true);
    } catch {
      setDisplay('Error');
    }
  };

  const applyUnary = (name: string, transform: (input: number) => number) => {
    if (hasError) return;
    const result = transform(value);
    setDisplay(formatNumber(result));
    setWaitingForOperand(true);
    setExpression('');
    setPendingBinary(null);
    void name;
  };

  const toRadians = (input: number) => (angleMode === 'Deg' ? (input * Math.PI) / 180 : input);
  const fromRadians = (input: number) => (angleMode === 'Deg' ? (input * 180) / Math.PI : input);

  const addParenthesis = (parenthesis: '(' | ')') => {
    if (hasError) return;
    if (parenthesis === '(') {
      const prefix = waitingForOperand || display === '0' ? expression : `${expression}${display}*`;
      setExpression(`${prefix}(`);
      setDisplay('0');
      setWaitingForOperand(true);
      return;
    }
    const prefix = waitingForOperand ? expression : `${expression}${display}`;
    setExpression(`${prefix})`);
    setDisplay('0');
    setWaitingForOperand(true);
  };

  const pressConstant = (constant: number) => {
    setDisplay(formatNumber(constant));
    setWaitingForOperand(true);
  };

  const backspace = () => {
    if (waitingForOperand || hasError) return;
    setDisplay(display.length > 1 ? display.slice(0, -1) : '0');
  };

  const memoryAction = (action: 'MC' | 'MR' | 'MS' | 'M+' | 'M-') => {
    if (action === 'MC') setMemory(0);
    if (action === 'MR') pressConstant(memory);
    if (action === 'MS') setMemory(value);
    if (action === 'M+') setMemory((current) => current + value);
    if (action === 'M-') setMemory((current) => current - value);
  };

  const unaryButtons = [
    ['sinh', (input: number) => Math.sinh(toRadians(input))],
    ['cosh', (input: number) => Math.cosh(toRadians(input))],
    ['tanh', (input: number) => Math.tanh(toRadians(input))],
    ['Exp', (input: number) => Math.exp(input)],
    ['sinh⁻¹', (input: number) => fromRadians(Math.asinh(input))],
    ['cosh⁻¹', (input: number) => fromRadians(Math.acosh(input))],
    ['tanh⁻¹', (input: number) => fromRadians(Math.atanh(input))],
    ['log₂x', (input: number) => Math.log2(input)],
    ['ln', (input: number) => Math.log(input)],
    ['log', (input: number) => Math.log10(input)],
    ['eˣ', (input: number) => Math.exp(input)],
    ['10ˣ', (input: number) => 10 ** input],
    ['sin', (input: number) => Math.sin(toRadians(input))],
    ['cos', (input: number) => Math.cos(toRadians(input))],
    ['tan', (input: number) => Math.tan(toRadians(input))],
    ['x³', (input: number) => input ** 3],
    ['x²', (input: number) => input ** 2],
    ['sin⁻¹', (input: number) => fromRadians(Math.asin(input))],
    ['cos⁻¹', (input: number) => fromRadians(Math.acos(input))],
    ['tan⁻¹', (input: number) => fromRadians(Math.atan(input))],
    ['∛', (input: number) => Math.cbrt(input)],
    ['|x|', (input: number) => Math.abs(input)],
  ] as const;

  return (
    <Card className="w-[min(94vw,430px)] overflow-hidden border-slate-300 bg-[#eef1f5] p-0 text-slate-900 shadow-2xl" data-testid="calculator-panel">
      <div className="flex items-center justify-between border-b border-slate-300 bg-[#dfe4ea] px-3 py-2">
        <div>
          <p className="text-sm font-semibold">Virtual Calculator for GATE</p>
          <p className="text-[10px] uppercase tracking-[0.16em] text-slate-500">Scientific calculator</p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="h-7 px-2 text-xs text-slate-600"
          onClick={() => setHelpOpen((open) => !open)}
          data-testid="calc-help"
        >
          Help
        </Button>
      </div>

      {helpOpen && (
        <div className="border-b border-slate-300 bg-white px-3 py-2 text-[11px] leading-relaxed text-slate-600" data-testid="calc-help-text">
          Use Deg for angles in degrees or Rad for radians. Memory keys store the current display value. The calculator does not affect your answer until you enter it in the NAT field.
        </div>
      )}

      <div className="space-y-2 p-3">
        <div className="rounded border border-slate-400 bg-white px-2 py-1 text-right shadow-inner">
          <div className="h-4 truncate text-[10px] text-slate-500" data-testid="calc-expression">{expression || '\u00a0'}</div>
          <div className="truncate font-mono text-xl font-semibold tracking-tight" data-testid="calc-display">{display}</div>
        </div>

        <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-slate-600">
          <span data-testid="calc-memory">M {formatNumber(memory)}</span>
          <div className="flex overflow-hidden rounded border border-slate-300 bg-white">
            {(['Deg', 'Rad'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                className={`px-2 py-1 ${angleMode === mode ? 'bg-slate-700 text-white' : 'text-slate-600'}`}
                onClick={() => setAngleMode(mode)}
                data-testid={`calc-angle-${mode.toLowerCase()}`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-8 gap-1">
          {['π', 'e', 'π', 'e', 'MC', 'MR', 'MS', 'M+', 'M-'].map((label, index) => (
            <Button
              key={`${label}-${index}`}
              variant="outline"
              size="sm"
              className="h-7 border-slate-300 bg-white px-1 text-[10px] font-semibold text-slate-700 hover:bg-slate-200"
              onClick={() => {
                if (label === 'π') pressConstant(Math.PI);
                else if (label === 'e') pressConstant(Math.E);
                else memoryAction(label as 'MC' | 'MR' | 'MS' | 'M+' | 'M-');
              }}
              data-testid={`calc-btn-${label.replace('+', 'plus').replace('-', 'minus')}-${index}`}
            >
              {label}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-10 gap-1">
          {([
            ['sinh', () => applyUnary('sinh', unaryButtons[0][1])],
            ['cosh', () => applyUnary('cosh', unaryButtons[1][1])],
            ['tanh', () => applyUnary('tanh', unaryButtons[2][1])],
            ['Exp', () => applyUnary('Exp', unaryButtons[3][1])],
            ['(', () => addParenthesis('(')],
            [')', () => addParenthesis(')')],
            ['←', backspace],
            ['C', reset],
            ['+/-', () => applyUnary('+/-', (input) => -input)],
            ['√', () => applyUnary('sqrt', Math.sqrt)],
            ['sinh⁻¹', () => applyUnary('sinh-inverse', unaryButtons[4][1])],
            ['cosh⁻¹', () => applyUnary('cosh-inverse', unaryButtons[5][1])],
            ['tanh⁻¹', () => applyUnary('tanh-inverse', unaryButtons[6][1])],
            ['log₂x', () => applyUnary('log2', unaryButtons[7][1])],
            ['ln', () => applyUnary('ln', unaryButtons[8][1])],
            ['log', () => applyUnary('log', unaryButtons[9][1])],
            ['7', () => inputDigit('7')],
            ['8', () => inputDigit('8')],
            ['9', () => inputDigit('9')],
            ['/', () => pressOperator('/')],
            ['%', () => applyUnary('percent', (input) => input / 100)],
            ['n!', () => applyUnary('factorial', factorial)],
            ['logyx', () => pressOperator('logyx')],
            ['eˣ', () => applyUnary('ex', unaryButtons[10][1])],
            ['10ˣ', () => applyUnary('10x', unaryButtons[11][1])],
            ['4', () => inputDigit('4')],
            ['5', () => inputDigit('5')],
            ['6', () => inputDigit('6')],
            ['*', () => pressOperator('*')],
            ['1/x', () => applyUnary('reciprocal', (input) => 1 / input)],
            ['sin', () => applyUnary('sin', unaryButtons[12][1])],
            ['cos', () => applyUnary('cos', unaryButtons[13][1])],
            ['tan', () => applyUnary('tan', unaryButtons[14][1])],
            ['xʸ', () => pressOperator('^')],
            ['x³', () => applyUnary('cube', unaryButtons[15][1])],
            ['x²', () => applyUnary('square', unaryButtons[16][1])],
            ['1', () => inputDigit('1')],
            ['2', () => inputDigit('2')],
            ['3', () => inputDigit('3')],
            ['-', () => pressOperator('-')],
            ['sin⁻¹', () => applyUnary('sin-inverse', unaryButtons[17][1])],
            ['cos⁻¹', () => applyUnary('cos-inverse', unaryButtons[18][1])],
            ['tan⁻¹', () => applyUnary('tan-inverse', unaryButtons[19][1])],
            ['y√x', () => pressOperator('root')],
            ['∛', () => applyUnary('cube-root', unaryButtons[20][1])],
            ['|x|', () => applyUnary('absolute', unaryButtons[21][1])],
            ['0', () => inputDigit('0')],
            ['.', inputDecimal],
            ['+', () => pressOperator('+')],
            ['=', pressEquals],
          ] as Array<[string, () => void]>).map(([label, action], index) => (
            <Button
              key={`${label}-${index}`}
              variant={['/', '*', '-', '+', '='].includes(label) ? 'secondary' : label === 'C' ? 'destructive' : 'outline'}
              size="sm"
              className={`h-7 border-slate-300 px-0 text-[10px] font-semibold ${label === '=' ? 'bg-slate-700 text-white hover:bg-slate-800' : 'bg-white text-slate-700 hover:bg-slate-200'}`}
              onClick={action}
              data-testid={`calc-key-${label.replace(/[^a-zA-Z0-9]/g, 'x')}-${index}`}
            >
              {label}
            </Button>
          ))}
        </div>
      </div>
    </Card>
  );
}