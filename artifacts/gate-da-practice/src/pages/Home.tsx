import { useLocation } from 'wouter';
import { papers } from '@/data/gateQuestions';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useExam } from '@/context/ExamContext';
import { Clock, BookOpen, GraduationCap, CheckCircle2 } from 'lucide-react';

export default function Home() {
  const [, setLocation] = useLocation();
  const { startExam } = useExam();

  const handleStart = (year: number) => {
    startExam(year);
    setLocation(`/exam/${year}`);
  };

  return (
    <div className="min-h-[100dvh] w-full bg-background selection:bg-primary selection:text-primary-foreground">
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 h-16 flex items-center gap-2">
          <div className="bg-primary text-primary-foreground p-1.5 rounded-md">
            <GraduationCap className="w-5 h-5" />
          </div>
          <h1 className="font-bold text-lg tracking-tight">GATE DA Practice</h1>
        </div>
      </header>
      
      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="space-y-4 mb-12">
          <h2 className="text-4xl font-bold tracking-tight text-foreground">
            Data Science & AI <span className="text-muted-foreground font-medium">Practice Papers</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Simulate the exact GATE interface and question format. Practice with official-style questions, a built-in virtual calculator, and accurate marking schemes.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Object.values(papers).map((paper) => {
            const isMock = paper.year >= 2027;
            const totalMarks = paper.questions.reduce((sum, q) => sum + q.marks, 0);
            const gaQuestions = paper.questions.filter(q => q.section === 'GA');
            const daQuestions = paper.questions.filter(q => q.section === 'DA');
            const gaMarks = gaQuestions.reduce((sum, q) => sum + q.marks, 0);
            const daMarks = daQuestions.reduce((sum, q) => sum + q.marks, 0);

            let badgeText = 'Mock Test';
            if (paper.year === 2028) badgeText = 'Topic Test';

            return (
              <Card 
                key={paper.year} 
                className={`group hover-elevate transition-all border-border overflow-hidden flex flex-col relative ${
                  isMock ? 'border-emerald-500/30 shadow-md ring-1 ring-emerald-500/20' : ''
                }`}
              >
                <div className={`h-2 w-full ${isMock ? 'bg-gradient-to-r from-emerald-500 to-teal-600' : 'bg-primary'}`} />
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <CardTitle className="text-2xl font-bold tracking-tight" data-testid={`text-paper-title-${paper.year}`}>
                      {isMock ? paper.title : `GATE ${paper.year}`}
                    </CardTitle>
                    {isMock && (
                      <Badge className="bg-emerald-500 hover:bg-emerald-600 text-white border-none font-semibold text-[10px] tracking-wider uppercase px-2 py-0.5">
                        {badgeText}
                      </Badge>
                    )}
                  </div>
                  <CardDescription className="text-sm font-medium text-muted-foreground">
                    {paper.description || (isMock ? "Full-length Practice Exam" : paper.title)}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1 space-y-4 pt-0">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4 text-emerald-500/80" />
                    <span>{paper.durationMinutes} minutes</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <BookOpen className="w-4 h-4 text-emerald-500/80" />
                    <span>{paper.questions.length} Questions ({totalMarks} Marks)</span>
                  </div>
                  
                  <div className="space-y-2 mt-4 pt-4 border-t border-border">
                    {gaQuestions.length > 0 && (
                      <div className="flex items-center gap-2 text-xs">
                        <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                        <span>General Aptitude ({gaMarks} Marks)</span>
                      </div>
                    )}
                    {daQuestions.length > 0 && (
                      <div className="flex items-center gap-2 text-xs">
                        <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                        <span>{paper.year === 2028 ? 'Machine Learning' : 'Core DA Subject'} ({daMarks} Marks)</span>
                      </div>
                    )}
                  </div>
                </CardContent>
                <CardFooter className="pt-2 pb-6">
                  <Button 
                    className={`w-full font-medium ${isMock ? 'bg-emerald-600 hover:bg-emerald-700 text-white' : ''}`} 
                    size="lg"
                    onClick={() => handleStart(paper.year)}
                    data-testid={`button-start-${paper.year}`}
                  >
                    Start Exam
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
        
        <div className="mt-16 bg-secondary/50 rounded-xl p-8 border border-border">
          <h3 className="text-xl font-bold mb-4">Exam Instructions</h3>
          <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
            <li>The exam duration is <strong>180 minutes</strong>.</li>
            <li>Multiple Choice Questions (MCQ) carry <strong>negative marks</strong> (1/3 for 1-mark, 2/3 for 2-mark).</li>
            <li>Multiple Select Questions (MSQ) and Numerical Answer Type (NAT) have <strong>no negative marking</strong>.</li>
            <li>For NAT, use the virtual calculator to compute answers to two decimal places.</li>
            <li>You can "Mark for Review" to easily revisit a question later.</li>
          </ul>
        </div>
      </main>
    </div>
  );
}
