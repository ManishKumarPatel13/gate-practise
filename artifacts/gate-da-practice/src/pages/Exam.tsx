import React, { useEffect, useState, useRef, useCallback } from 'react';
import { useRoute, useLocation } from 'wouter';
import { useExam } from '@/context/ExamContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { VirtualCalculator } from '@/components/VirtualCalculator';
import { QuestionImageViewer } from '@/components/QuestionImageViewer';
import { FormattedOption } from '@/components/FormattedOption';
import { FormattedText } from '@/components/FormattedText';
import { 
  Calculator, 
  Menu, 
  ChevronRight, 
  ChevronLeft, 
  AlertTriangle,
  Info,
  X
} from 'lucide-react';
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle 
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

function formatTime(seconds: number) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

function formatPenalty(value: number) {
  if (Math.abs(value - 1 / 3) < 0.0001) return '1/3';
  if (Math.abs(value - 2 / 3) < 0.0001) return '2/3';
  return value.toFixed(2);
}

/* ---------- Draggable Calculator Panel ---------- */
function DraggableCalculator({ onClose }: { onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ x: number; y: number }>(() => {
    // Centre the calculator initially
    const w = typeof window !== 'undefined' ? window.innerWidth : 1024;
    const h = typeof window !== 'undefined' ? window.innerHeight : 768;
    return { x: Math.max(0, (w - 440) / 2), y: Math.max(60, (h - 500) / 2) };
  });
  const dragging = useRef(false);
  const offset = useRef({ x: 0, y: 0 });

  const clamp = useCallback((x: number, y: number) => {
    const panelW = panelRef.current?.offsetWidth ?? 440;
    const panelH = panelRef.current?.offsetHeight ?? 500;
    const maxX = window.innerWidth - panelW;
    const maxY = window.innerHeight - panelH;
    return {
      x: Math.max(0, Math.min(x, maxX)),
      y: Math.max(0, Math.min(y, maxY)),
    };
  }, []);

  const onPointerDown = useCallback(
    (e: React.PointerEvent) => {
      // Only drag from the title-bar handle area
      dragging.current = true;
      offset.current = {
        x: e.clientX - pos.x,
        y: e.clientY - pos.y,
      };
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
    },
    [pos],
  );

  const onPointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!dragging.current) return;
      const newPos = clamp(e.clientX - offset.current.x, e.clientY - offset.current.y);
      setPos(newPos);
    },
    [clamp],
  );

  const onPointerUp = useCallback(() => {
    dragging.current = false;
  }, []);

  return (
    <div
      ref={panelRef}
      className="fixed z-50 select-none rounded-xl shadow-2xl"
      style={{ left: pos.x, top: pos.y }}
      data-testid="calculator-panel-wrapper"
    >
      {/* Drag handle title bar */}
      <div
        className="flex cursor-move items-center justify-between rounded-t-xl border border-b-0 border-slate-300 bg-[#c8cdd4] px-3 py-1.5"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        data-testid="calculator-drag-handle"
      >
        <span className="text-[11px] font-medium text-slate-600 select-none">
          ⠿ Drag to move
        </span>
        <button
          type="button"
          className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-500/80 text-white hover:bg-slate-700 transition-colors"
          onClick={onClose}
          aria-label="Close calculator"
          data-testid="close-calculator"
        >
          <X className="h-3 w-3" />
        </button>
      </div>
      <VirtualCalculator />
    </div>
  );
}

export default function Exam() {
  const [match, params] = useRoute('/exam/:year');
  const [, setLocation] = useLocation();
  const year = params?.year ? parseInt(params.year, 10) : 0;
  
  const { 
    paper, 
    timeRemaining, 
    isSubmitted, 
    currentQuestionIndex,
    answers,
    statuses,
    startExam,
    setAnswer,
    clearAnswer,
    setStatus,
    goToQuestion,
    nextQuestion,
    prevQuestion,
    submitExam
  } = useExam();

  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);
  const [showCalculator, setShowCalculator] = useState(false);
  // Default sidebar to false on mobile (window.innerWidth < 768)
  const [isSidebarOpen, setIsSidebarOpen] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.innerWidth >= 768;
    }
    return true;
  });
  const [localNatAnswer, setLocalNatAnswer] = useState('');
  const [showOriginalPdfCrop, setShowOriginalPdfCrop] = useState(false);

  // Initial setup if not already started
  useEffect(() => {
    if (match && year && (!paper || paper.year !== year)) {
      startExam(year);
    }
  }, [match, year, paper, startExam]);

  // Handle auto-submit when timer ends
  useEffect(() => {
    if (isSubmitted) {
      setLocation(`/result/${year}`);
    }
  }, [isSubmitted, setLocation, year]);

  // Sync local NAT input with state when changing questions
  const currentQuestion = paper?.questions[currentQuestionIndex];
  useEffect(() => {
    if (currentQuestion?.type === 'NAT') {
      setLocalNatAnswer(answers[currentQuestion.id]?.toString() || '');
    }
  }, [currentQuestionIndex, answers, currentQuestion]);

  if (!paper || !currentQuestion) {
    return <div className="min-h-screen flex items-center justify-center">Loading exam environment...</div>;
  }

  const handleOptionSelect = (optionLabel: string) => {
    if (currentQuestion.type === 'MCQ') {
      setAnswer(currentQuestion.id, optionLabel);
    } else if (currentQuestion.type === 'MSQ') {
      const currentAns = (answers[currentQuestion.id] as string[]) || [];
      if (currentAns.includes(optionLabel)) {
        setAnswer(currentQuestion.id, currentAns.filter(a => a !== optionLabel));
      } else {
        setAnswer(currentQuestion.id, [...currentAns, optionLabel].sort());
      }
    }
  };

  const handleNatChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLocalNatAnswer(e.target.value);
    setAnswer(currentQuestion.id, e.target.value);
  };

  const handleSaveAndNext = () => {
    const hasAnswer = answers[currentQuestion.id] !== undefined && 
                     (Array.isArray(answers[currentQuestion.id]) ? answers[currentQuestion.id].length > 0 : answers[currentQuestion.id] !== '');
    
    if (hasAnswer) {
      setStatus(currentQuestion.id, 'answered');
    } else {
      setStatus(currentQuestion.id, 'not_answered');
    }
    nextQuestion();
  };

  const handleMarkReviewAndNext = () => {
    const hasAnswer = answers[currentQuestion.id] !== undefined && 
                     (Array.isArray(answers[currentQuestion.id]) ? answers[currentQuestion.id].length > 0 : answers[currentQuestion.id] !== '');
    
    if (hasAnswer) {
      setStatus(currentQuestion.id, 'answered_and_marked_for_review');
    } else {
      setStatus(currentQuestion.id, 'marked_for_review');
    }
    nextQuestion();
  };

  const handleClearResponse = () => {
    clearAnswer(currentQuestion.id);
    if (currentQuestion.type === 'NAT') setLocalNatAnswer('');
  };

  const getStatusCounts = () => {
    return Object.values(statuses).reduce((acc, status) => {
      acc[status] = (acc[status] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
  };

  const statusCounts = getStatusCounts();

  return (
    <div className="flex flex-col h-[100dvh] bg-background font-sans overflow-hidden">
      {/* HEADER */}
      <header className="flex-none h-11 md:h-14 bg-primary text-primary-foreground flex items-center justify-between px-3 md:px-4 shadow-sm z-20">
        <div className="flex items-center gap-4">
          <h1 className="font-bold hidden md:block tracking-tight">{paper.title}</h1>
          <h1 className="font-bold md:hidden tracking-tight">{paper.year >= 2027 ? paper.title : `GATE ${paper.year}`}</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-primary-foreground/10 px-3 py-1.5 rounded-md font-mono text-lg font-medium tracking-wider">
            {formatTime(timeRemaining)}
          </div>
          <Button 
            variant="secondary" 
            size="sm" 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="md:hidden"
          >
            <Menu className="w-4 h-4" />
          </Button>
        </div>
      </header>

      {/* MAIN LAYOUT */}
      <div className="flex-1 flex overflow-hidden relative">
        
        {/* LEFT COLUMN: QUESTION AREA */}
        <div className="flex-1 flex flex-col bg-background relative z-0">
          
          {/* Section & Question Header */}
          <div className="flex-none border-b border-border bg-card/50 px-2 py-1.5 md:p-4 flex flex-col gap-1 md:gap-2">
            <div className="flex items-center justify-between">
              <div className="flex gap-1 md:gap-2">
                <Badge variant="outline" className="bg-primary/5 font-semibold text-primary rounded-sm uppercase tracking-widest text-[10px] md:text-xs px-1.5 md:px-2.5">
                  {currentQuestion.section === 'GA' ? 'General Aptitude' : (paper.year === 2028 ? 'Machine Learning' : 'Data Science & AI')}
                </Badge>
                <Badge variant="outline" className="rounded-sm text-[10px] md:text-xs px-1.5 md:px-2.5">
                  {currentQuestion.type}
                </Badge>
              </div>
              <div className="flex items-center gap-1 md:gap-2">
                <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50 rounded-sm text-[10px] md:text-xs px-1.5 md:px-2.5">
                  +{currentQuestion.marks}
                </Badge>
                {currentQuestion.negativeMarks > 0 && (
                  <Badge variant="outline" className="text-red-600 border-red-200 bg-red-50 rounded-sm text-[10px] md:text-xs px-1.5 md:px-2.5">
                    -{formatPenalty(currentQuestion.negativeMarks)}
                  </Badge>
                )}
              </div>
            </div>
            
            <div className="flex items-center justify-between mt-1 md:mt-2">
              <h2 className="text-base md:text-xl font-bold">Q. {currentQuestion.questionNumber}</h2>
              <Button 
                variant="outline" 
                size="sm" 
                className="gap-2 h-7 md:h-9 text-xs md:text-sm"
                onClick={() => setShowCalculator(!showCalculator)}
                data-testid="toggle-calculator"
              >
                <Calculator className="w-3.5 h-3.5 md:w-4 md:h-4" />
                <span className="hidden sm:inline">Calculator</span>
              </Button>
            </div>
          </div>

          {/* Question Content */}
          <ScrollArea className="flex-1 p-2 md:p-6">
            <div className="max-w-4xl mx-auto">
              
              <div className="mb-4 md:mb-6 space-y-2 md:space-y-3">
                <div className="hidden md:flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {paper.year >= 2027 ? "Mock Test Paper View" : "Official paper view"}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {paper.year >= 2027 ? paper.title : `GATE ${paper.year}`} · Page {currentQuestion.sourcePage}
                    </p>
                  </div>
                  <Badge variant="secondary" className="font-mono text-xs font-semibold px-2.5 py-1">
                    Question {currentQuestion.questionNumber} of {paper.questions.length}
                  </Badge>
                </div>

                {currentQuestion.text && !currentQuestion.text.startsWith('Question ') && (
                  <div className="p-4 md:p-6 rounded-xl border border-border bg-card shadow-xs space-y-3 mb-4">
                    <div className="flex items-center justify-between">
                      <div className="text-xs font-bold uppercase tracking-wider text-primary">
                        Question {currentQuestion.questionNumber} Statement
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-xs text-muted-foreground hover:text-foreground h-7 px-2"
                        onClick={() => setShowOriginalPdfCrop(!showOriginalPdfCrop)}
                      >
                        {showOriginalPdfCrop ? "Hide PDF Crop" : "View Original PDF Crop"}
                      </Button>
                    </div>
                    <FormattedText text={currentQuestion.text} className="text-base md:text-lg font-medium" />
                  </div>
                )}

                {(!currentQuestion.text || currentQuestion.text.startsWith('Question ') || showOriginalPdfCrop || paper.year < 2027) && (
                  <QuestionImageViewer
                    imageUrl={currentQuestion.imageUrl}
                    altText={`${paper.year >= 2027 ? paper.title : `GATE ${paper.year}`} question ${currentQuestion.questionNumber}, page ${currentQuestion.sourcePage}`}
                    questionNumber={currentQuestion.questionNumber}
                    sourcePage={currentQuestion.sourcePage}
                    year={paper.year}
                  />
                )}
              </div>

              <Separator className="my-6" />

              {/* Answer Input Area */}
              <div className="space-y-4 pb-20">
                {currentQuestion.type === 'MCQ' && currentQuestion.options?.map((opt, idx) => {
                  const label = String.fromCharCode(65 + idx); // A, B, C, D
                  const isChecked = answers[currentQuestion.id] === label;
                  return (
                    <div 
                      key={label}
                      className={`flex items-start space-x-3 p-3 rounded-lg border transition-colors cursor-pointer hover:bg-muted ${isChecked ? 'border-primary bg-primary/5' : 'border-border'}`}
                      onClick={() => handleOptionSelect(label)}
                      data-testid={`option-${label}`}
                    >
                      <div className="flex items-center h-6">
                        <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${isChecked ? 'border-primary bg-primary' : 'border-muted-foreground'}`}>
                          {isChecked && <div className="w-2 h-2 rounded-full bg-primary-foreground" />}
                        </div>
                      </div>
                      <div className="flex-1">
                        <span className="font-semibold mr-2">{label}.</span>
                        <FormattedOption text={opt} />
                      </div>
                    </div>
                  );
                })}

                {currentQuestion.type === 'MSQ' && currentQuestion.options?.map((opt, idx) => {
                  const label = String.fromCharCode(65 + idx);
                  const currentAns = (answers[currentQuestion.id] as string[]) || [];
                  const isChecked = currentAns.includes(label);
                  return (
                    <div 
                      key={label}
                      className={`flex items-start space-x-3 p-3 rounded-lg border transition-colors cursor-pointer hover:bg-muted ${isChecked ? 'border-primary bg-primary/5' : 'border-border'}`}
                      onClick={() => handleOptionSelect(label)}
                      data-testid={`option-${label}`}
                    >
                      <div className="flex items-center h-6">
                        <Checkbox checked={isChecked} onCheckedChange={() => handleOptionSelect(label)} />
                      </div>
                      <div className="flex-1">
                        <span className="font-semibold mr-2">{label}.</span>
                        <FormattedOption text={opt} />
                      </div>
                    </div>
                  );
                })}

                {currentQuestion.type === 'NAT' && (
                  <div className="max-w-sm space-y-3">
                    <Label htmlFor="nat-input" className="text-base font-medium">Enter your answer:</Label>
                    <Input 
                      id="nat-input"
                      type="number" 
                      step="any"
                      placeholder="e.g. 42.50" 
                      value={localNatAnswer}
                      onChange={handleNatChange}
                      className="text-lg font-mono"
                      data-testid="input-nat"
                    />
                    <p className="text-sm text-muted-foreground">Compute carefully and use the virtual calculator if needed.</p>
                  </div>
                )}
              </div>

            </div>
          </ScrollArea>

          {/* Draggable floating calculator panel */}
          {showCalculator && (
            <DraggableCalculator onClose={() => setShowCalculator(false)} />
          )}

          {/* Bottom Action Bar */}
          <div className="flex-none border-t border-border bg-card px-2 py-1.5 md:p-3 flex flex-wrap gap-1 md:gap-2 justify-between items-center shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
            <div className="flex gap-1 md:gap-2 w-full sm:w-auto mb-1 sm:mb-0">
              <Button 
                variant="outline" 
                size="sm"
                onClick={handleMarkReviewAndNext}
                className="flex-1 sm:flex-none border-purple-200 hover:bg-purple-50 hover:text-purple-700 dark:hover:bg-purple-950/30 h-8 md:h-9 text-xs md:text-sm"
                data-testid="btn-mark-review"
              >
                Mark for Review & Next
              </Button>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={handleClearResponse}
                className="flex-1 sm:flex-none text-muted-foreground hover:text-destructive h-8 md:h-9 text-xs md:text-sm"
                data-testid="btn-clear"
              >
                Clear Response
              </Button>
            </div>
            
            <div className="flex gap-1 md:gap-2 w-full sm:w-auto">
              <Button 
                variant="outline" 
                size="sm"
                onClick={prevQuestion}
                disabled={currentQuestionIndex === 0}
                className="flex-1 sm:flex-none h-8 md:h-9 text-xs md:text-sm"
              >
                <ChevronLeft className="w-3.5 h-3.5 md:w-4 md:h-4 mr-0.5 md:mr-1" /> Prev
              </Button>
              <Button 
                variant="default" 
                size="sm"
                onClick={handleSaveAndNext}
                className="flex-1 sm:flex-none bg-blue-600 hover:bg-blue-700 text-white shadow-sm h-8 md:h-9 text-xs md:text-sm"
                data-testid="btn-save-next"
              >
                Save & Next <ChevronRight className="w-3.5 h-3.5 md:w-4 md:h-4 ml-0.5 md:ml-1" />
              </Button>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: PALETTE */}
        <div className={`
          flex-none w-[320px] bg-secondary/30 border-l border-border flex flex-col 
          absolute md:relative right-0 top-0 bottom-0 z-20 transition-transform duration-300 bg-background md:bg-secondary/30
          ${isSidebarOpen ? 'translate-x-0 shadow-[0_0_20px_rgba(0,0,0,0.1)] md:shadow-none' : 'translate-x-full md:translate-x-0'}
        `}>
          {/* Profile & Timer */}
          <div className="p-4 border-b border-border bg-card">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded bg-muted flex items-center justify-center border">
                <span className="text-xl font-bold text-muted-foreground">C</span>
              </div>
              <div>
                <div className="font-semibold text-sm">Candidate Name</div>
                <div className="text-xs text-muted-foreground">{paper.title}</div>
              </div>
            </div>
          </div>

          {/* Palette Legend */}
          <div className="p-3 border-b border-border text-xs bg-card/50 grid grid-cols-2 gap-2">
            <div className="flex items-center gap-2" title="Answered">
              <span className="w-6 h-5 status-badge-answered flex items-center justify-center text-[10px]">{statusCounts['answered'] || 0}</span> Answered
            </div>
            <div className="flex items-center gap-2" title="Not Answered">
              <span className="w-6 h-5 status-badge-not-answered flex items-center justify-center text-[10px]">{statusCounts['not_answered'] || 0}</span> Not Answered
            </div>
            <div className="flex items-center gap-2" title="Not Visited">
              <span className="w-6 h-5 status-badge-not-visited flex items-center justify-center text-[10px]">{statusCounts['not_visited'] || 0}</span> Not Visited
            </div>
            <div className="flex items-center gap-2" title="Marked for Review">
              <span className="w-6 h-6 status-badge-review flex items-center justify-center text-[10px]">{statusCounts['marked_for_review'] || 0}</span> Marked
            </div>
            <div className="flex items-center gap-2 col-span-2" title="Answered & Marked for Review (will be considered for evaluation)">
              <span className="w-6 h-6 status-badge-answered-review flex items-center justify-center text-[10px]">{statusCounts['answered_and_marked_for_review'] || 0}</span> Answered & Marked
            </div>
          </div>

          {/* Question Buttons Grid */}
          <ScrollArea className="flex-1 p-2">
            {paper.questions.some(q => q.section === 'GA') && (
              <div className="mb-4">
                <div className="text-sm font-semibold mb-2 px-1 text-muted-foreground flex justify-between">
                  <span>General Aptitude</span>
                </div>
                <div className="grid grid-cols-5 gap-1.5 p-1">
                  {paper.questions.filter(q => q.section === 'GA').map((q, idx) => {
                    const stat = statuses[q.id] || 'not_visited';
                    let className = 'w-10 h-9 text-sm font-medium border border-border flex items-center justify-center cursor-pointer transition-transform hover:scale-105';
                    
                    if (stat === 'answered') className += ' status-badge-answered';
                    else if (stat === 'not_answered') className += ' status-badge-not-answered';
                    else if (stat === 'marked_for_review') className += ' status-badge-review';
                    else if (stat === 'answered_and_marked_for_review') className += ' status-badge-answered-review';
                    else className += ' status-badge-not-visited';

                    if (currentQuestion.id === q.id) {
                      className += ' ring-2 ring-primary ring-offset-1 ring-offset-background z-10';
                    }

                    return (
                      <div 
                        key={q.id} 
                        className={className}
                        onClick={() => goToQuestion(idx)}
                        data-testid={`palette-btn-${q.id}`}
                      >
                        {q.questionNumber}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {paper.questions.some(q => q.section === 'DA') && (
              <div>
                <div className="text-sm font-semibold mb-2 px-1 text-muted-foreground flex justify-between">
                  <span>{paper.year === 2028 ? 'Machine Learning' : 'Data Science & AI'}</span>
                </div>
                <div className="grid grid-cols-5 gap-1.5 p-1">
                  {paper.questions.filter(q => q.section === 'DA').map((q) => {
                    const idx = paper.questions.findIndex(x => x.id === q.id);
                    const stat = statuses[q.id] || 'not_visited';
                    let className = 'w-10 h-9 text-sm font-medium border border-border flex items-center justify-center cursor-pointer transition-transform hover:scale-105';
                    
                    if (stat === 'answered') className += ' status-badge-answered';
                    else if (stat === 'not_answered') className += ' status-badge-not-answered';
                    else if (stat === 'marked_for_review') className += ' status-badge-review';
                    else if (stat === 'answered_and_marked_for_review') className += ' status-badge-answered-review';
                    else className += ' status-badge-not-visited';

                    if (currentQuestion.id === q.id) {
                      className += ' ring-2 ring-primary ring-offset-1 ring-offset-background z-10';
                    }

                    return (
                      <div 
                        key={q.id} 
                        className={className}
                        onClick={() => goToQuestion(idx)}
                        data-testid={`palette-btn-${q.id}`}
                      >
                        {q.questionNumber}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </ScrollArea>

          {/* Submit Button */}
          <div className="p-4 border-t border-border bg-card">
            <Button 
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold text-lg" 
              size="lg"
              onClick={() => setShowSubmitConfirm(true)}
              data-testid="btn-submit-exam"
            >
              Submit Exam
            </Button>
          </div>
        </div>
      </div>

      {/* Submit Confirmation Dialog */}
      <Dialog open={showSubmitConfirm} onOpenChange={setShowSubmitConfirm}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertTriangle className="text-amber-500 w-5 h-5" /> 
              Confirm Submission
            </DialogTitle>
            <DialogDescription>
              Are you sure you want to submit the exam? Once submitted, you cannot change your answers.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4 text-sm space-y-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Answered:</span>
              <span className="font-semibold text-green-600">{statusCounts['answered'] || 0}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Not Answered:</span>
              <span className="font-semibold text-red-500">{statusCounts['not_answered'] || 0}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Marked for Review:</span>
              <span className="font-semibold text-purple-600">{(statusCounts['marked_for_review'] || 0) + (statusCounts['answered_and_marked_for_review'] || 0)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Not Visited:</span>
              <span className="font-semibold">{statusCounts['not_visited'] || 0}</span>
            </div>
            <div className="mt-4 p-3 bg-amber-50 dark:bg-amber-950/30 text-amber-800 dark:text-amber-200 rounded-md border border-amber-200 dark:border-amber-800 text-xs">
              <Info className="w-4 h-4 inline mr-1 mb-0.5" />
              Note: Answers marked for review with an answer will be considered for evaluation.
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowSubmitConfirm(false)}>Cancel</Button>
            <Button variant="default" className="bg-green-600 hover:bg-green-700" onClick={submitExam}>Yes, Submit Exam</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

    </div>
  );
}
