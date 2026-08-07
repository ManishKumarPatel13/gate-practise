import React, { useEffect } from 'react';
import { useRoute, useLocation } from 'wouter';
import { useExam } from '@/context/ExamContext';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { FormattedText } from '@/components/FormattedText';
import { 
  Trophy, 
  CheckCircle2, 
  XCircle, 
  MinusCircle, 
  ArrowLeft,
  Target,
  BarChart3
} from 'lucide-react';

function formatPenalty(value: number) {
  if (Math.abs(value - 1 / 3) < 0.0001) return '1/3';
  if (Math.abs(value - 2 / 3) < 0.0001) return '2/3';
  return value.toFixed(2);
}

export default function Result() {
  const [match, params] = useRoute('/result/:year');
  const [, setLocation] = useLocation();
  const year = params?.year ? parseInt(params.year, 10) : 0;
  const { paper, answers, isSubmitted, calculateScore, startExam } = useExam();

  useEffect(() => {
    if (match && !isSubmitted) {
      if (year) {
        setLocation(`/exam/${year}`);
      } else {
        setLocation('/');
      }
    }
  }, [match, isSubmitted, year, setLocation]);

  if (!paper || !isSubmitted) {
    return null;
  }

  const score = calculateScore();

  const handleRetake = () => {
    startExam(year || paper.year);
    setLocation(`/exam/${year || paper.year}`);
  };

  const totalMaxMarks = paper.questions.reduce((sum, q) => sum + q.marks, 0);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Top Bar */}
      <header className="border-b border-border bg-card/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => setLocation('/')} data-testid="btn-home">
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h1 className="font-bold text-lg md:text-xl tracking-tight">Exam Performance Summary</h1>
          </div>
          <Badge variant="outline" className="text-sm px-3 py-1">
            {paper.year >= 2027 ? paper.title : `GATE ${paper.year}`}
          </Badge>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto p-4 md:p-8 space-y-8">
        {/* Overall Score Header */}
        <div className="grid gap-6 md:grid-cols-3">
          <Card className="md:col-span-3 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground overflow-hidden relative border-none shadow-lg">
            <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 opacity-10 pointer-events-none">
              <Trophy className="w-96 h-96" />
            </div>
            <CardContent className="p-8 flex flex-col sm:flex-row items-center justify-between z-10 relative">
              <div className="space-y-1 text-center sm:text-left mb-6 sm:mb-0">
                <p className="text-primary-foreground/80 font-medium">Total Score</p>
                <div className="text-5xl font-bold font-mono tracking-tight">
                  {score.total} <span className="text-2xl text-primary-foreground/60 font-sans font-normal">/ {totalMaxMarks}</span>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-primary-foreground/10 p-4 rounded-xl text-center min-w-[100px]">
                  <div className="text-2xl font-bold text-green-400">+{score.positiveMarks}</div>
                  <div className="text-xs text-primary-foreground/70 uppercase tracking-wider mt-1">Positive</div>
                </div>
                <div className="bg-primary-foreground/10 p-4 rounded-xl text-center min-w-[100px]">
                  <div className="text-2xl font-bold text-red-400">-{score.negativeMarks}</div>
                  <div className="text-xs text-primary-foreground/70 uppercase tracking-wider mt-1">Negative</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover-elevate transition-all border-green-200 bg-green-50/50 dark:bg-green-950/20 dark:border-green-900">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="p-3 bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-300 rounded-full">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Correct</p>
                <p className="text-2xl font-bold text-green-700 dark:text-green-400">{score.correct}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="hover-elevate transition-all border-red-200 bg-red-50/50 dark:bg-red-950/20 dark:border-red-900">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="p-3 bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-300 rounded-full">
                <XCircle className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Incorrect</p>
                <p className="text-2xl font-bold text-red-700 dark:text-red-400">{score.incorrect}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="hover-elevate transition-all">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="p-3 bg-secondary text-secondary-foreground rounded-full">
                <MinusCircle className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Unanswered</p>
                <p className="text-2xl font-bold">{score.unanswered}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Analysis */}
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-primary" />
            <h3 className="text-xl font-bold tracking-tight">Question Analysis</h3>
          </div>
          
          <Card>
            <ScrollArea className="h-[600px] w-full rounded-md border">
              <div className="p-6 space-y-6">
                {paper.questions.map((q, idx) => {
                  const userAnswer = answers[q.id];
                  const hasAnswered = userAnswer !== undefined && userAnswer !== '';
                  
                  let isCorrect = false;
                  if (hasAnswered) {
                    if (q.type === 'MCQ') isCorrect = userAnswer === q.correctAnswer;
                    else if (q.type === 'MSQ') {
                      const correctArr = q.correctAnswer as string[];
                      const ansArr = userAnswer as string[];
                      isCorrect = ansArr.length === correctArr.length && correctArr.every(a => ansArr.includes(a));
                    } else if (q.type === 'NAT') {
                      const cr = q.correctAnswer as {min: number | null, max: number | null};
                      const numAns = parseFloat(userAnswer);
                      isCorrect = cr.min === null && cr.max === null
                        ? true
                        : cr.min !== null && cr.max !== null && !isNaN(numAns) && numAns >= cr.min && numAns <= cr.max;
                    }
                  }

                  let statusColor = 'text-muted-foreground';
                  let statusBg = 'bg-secondary';
                  let statusBorder = 'border-border';
                  let statusText = 'Not Answered';
                  
                  if (hasAnswered) {
                    if (isCorrect) {
                      statusColor = 'text-green-700 dark:text-green-400';
                      statusBg = 'bg-green-50 dark:bg-green-950/30';
                      statusBorder = 'border-green-200 dark:border-green-900';
                      statusText = 'Correct';
                    } else {
                      statusColor = 'text-red-700 dark:text-red-400';
                      statusBg = 'bg-red-50 dark:bg-red-950/30';
                      statusBorder = 'border-red-200 dark:border-red-900';
                      statusText = 'Incorrect';
                    }
                  }

                  return (
                    <div key={q.id} className={`p-4 rounded-xl border ${statusBorder} ${statusBg} transition-colors`}>
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-4">
                        <div className="flex gap-2 items-center">
                          <span className="font-bold text-lg">Q{q.questionNumber}.</span>
                          <Badge variant="outline" className="bg-background">{q.section}</Badge>
                          <Badge variant="outline" className="bg-background">{q.type}</Badge>
                        </div>
                        <div className="flex gap-2 items-center">
                          <span className={`font-semibold text-sm ${statusColor}`}>{statusText}</span>
                          <Badge variant="secondary" className="font-mono">
                            {hasAnswered ? (isCorrect ? `+${q.marks}` : `-${formatPenalty(q.negativeMarks)}`) : '0.00'}
                          </Badge>
                        </div>
                      </div>
                      
                      <div className="mb-4">
                        <FormattedText text={q.text} className="text-sm font-medium text-foreground/90" />
                      </div>
                      
                      <div className="grid sm:grid-cols-2 gap-4 text-sm bg-background p-3 rounded-md border border-border/50 shadow-inner">
                        <div>
                          <span className="text-muted-foreground block mb-1">Your Answer:</span>
                          <span className="font-mono font-medium">
                            {hasAnswered 
                              ? (Array.isArray(userAnswer) ? userAnswer.join(', ') : userAnswer) 
                              : '-'}
                          </span>
                        </div>
                        <div>
                          <span className="text-muted-foreground block mb-1">Correct Answer:</span>
                          <span className="font-mono font-medium text-primary">
                            {q.type === 'NAT' 
                               ? ((q.correctAnswer as { min: number | null; max: number | null; display: string }).display)
                              : (Array.isArray(q.correctAnswer) ? q.correctAnswer.join(', ') : q.correctAnswer as string)}
                          </span>
                        </div>
                      </div>

                      {q.explanation && (
                        <div className="mt-3 p-3 rounded-md bg-muted/60 border border-border/60 text-sm">
                          <span className="font-semibold text-foreground block mb-1">Explanation:</span>
                          <FormattedText text={q.explanation} className="text-xs md:text-sm text-muted-foreground" />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </ScrollArea>
          </Card>
        </div>

        <div className="flex justify-center pt-8 pb-12">
          <Button size="lg" onClick={handleRetake} className="min-w-[200px]" data-testid="btn-retake">
            Retake {paper.year} Exam
          </Button>
        </div>
      </main>
    </div>
  );
}
