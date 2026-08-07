import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Paper, Question, papers } from '../data/gateQuestions';

export type QuestionStatus =
  | 'not_visited'
  | 'not_answered'
  | 'answered'
  | 'marked_for_review'
  | 'answered_and_marked_for_review';

interface ExamState {
  paper: Paper | null;
  answers: Record<string, any>;
  statuses: Record<string, QuestionStatus>;
  timeRemaining: number;
  isSubmitted: boolean;
  currentQuestionIndex: number;
}

interface ExamContextType extends ExamState {
  startExam: (year: number) => void;
  setAnswer: (questionId: string, answer: any) => void;
  clearAnswer: (questionId: string) => void;
  setStatus: (questionId: string, status: QuestionStatus) => void;
  goToQuestion: (index: number) => void;
  nextQuestion: () => void;
  prevQuestion: () => void;
  submitExam: () => void;
  calculateScore: () => { total: number; correct: number; incorrect: number; unanswered: number; positiveMarks: number; negativeMarks: number };
}

const ExamContext = createContext<ExamContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'gate_da_practice_state';

export function ExamProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ExamState>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.paper && papers[parsed.paper.year]) {
          parsed.paper = papers[parsed.paper.year];
        }
        return parsed;
      } catch (e) {
        console.error('Failed to parse saved exam state', e);
      }
    }
    return {
      paper: null,
      answers: {},
      statuses: {},
      timeRemaining: 0,
      isSubmitted: false,
      currentQuestionIndex: 0,
    };
  });

  // Save to local storage on change
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (state.paper && !state.isSubmitted && state.timeRemaining > 0) {
      interval = setInterval(() => {
        setState((prev) => {
          const newTime = prev.timeRemaining - 1;
          if (newTime <= 0) {
            clearInterval(interval);
            return { ...prev, timeRemaining: 0, isSubmitted: true };
          }
          return { ...prev, timeRemaining: newTime };
        });
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [state.paper, state.isSubmitted, state.timeRemaining]);

  const startExam = (year: number) => {
    const paper = papers[year];
    if (!paper) return;

    const initialStatuses: Record<string, QuestionStatus> = {};
    paper.questions.forEach((q, idx) => {
      initialStatuses[q.id] = idx === 0 ? 'not_answered' : 'not_visited';
    });

    setState({
      paper,
      answers: {},
      statuses: initialStatuses,
      timeRemaining: paper.durationMinutes * 60,
      isSubmitted: false,
      currentQuestionIndex: 0,
    });
  };

  const setAnswer = (questionId: string, answer: any) => {
    setState((prev) => ({
      ...prev,
      answers: { ...prev.answers, [questionId]: answer },
    }));
  };

  const clearAnswer = (questionId: string) => {
    setState((prev) => {
      const newAnswers = { ...prev.answers };
      delete newAnswers[questionId];
      return { ...prev, answers: newAnswers };
    });
  };

  const setStatus = (questionId: string, status: QuestionStatus) => {
    setState((prev) => ({
      ...prev,
      statuses: { ...prev.statuses, [questionId]: status },
    }));
  };

  const goToQuestion = (index: number) => {
    setState((prev) => {
      if (!prev.paper) return prev;
      const targetQuestion = prev.paper.questions[index];
      const newStatuses = { ...prev.statuses };
      
      // If target question is not visited, mark it as not answered now that we are visiting it
      if (newStatuses[targetQuestion.id] === 'not_visited') {
        newStatuses[targetQuestion.id] = 'not_answered';
      }

      return {
        ...prev,
        currentQuestionIndex: index,
        statuses: newStatuses,
      };
    });
  };

  const nextQuestion = () => {
    if (state.paper && state.currentQuestionIndex < state.paper.questions.length - 1) {
      goToQuestion(state.currentQuestionIndex + 1);
    }
  };

  const prevQuestion = () => {
    if (state.paper && state.currentQuestionIndex > 0) {
      goToQuestion(state.currentQuestionIndex - 1);
    }
  };

  const submitExam = () => {
    setState((prev) => ({ ...prev, isSubmitted: true }));
  };

  const calculateScore = () => {
    if (!state.paper) return { total: 0, correct: 0, incorrect: 0, unanswered: 0, positiveMarks: 0, negativeMarks: 0 };
    
    let correct = 0;
    let incorrect = 0;
    let unanswered = 0;
    let positiveMarks = 0;
    let negativeMarks = 0;

    state.paper.questions.forEach((q) => {
      const answer = state.answers[q.id];
      if (answer === undefined || answer === null || answer === '') {
        unanswered++;
        return;
      }

      let isCorrect = false;
      if (q.type === 'MCQ') {
        isCorrect = answer === q.correctAnswer;
      } else if (q.type === 'MSQ') {
        const correctArr = q.correctAnswer as string[];
        const ansArr = answer as string[];
        if (ansArr.length === correctArr.length && correctArr.every((a) => ansArr.includes(a))) {
          isCorrect = true;
        }
      } else if (q.type === 'NAT') {
        const numAnswer = parseFloat(answer);
        const correctRange = q.correctAnswer as { min: number; max: number };
        // MTA (Marks To All) in an official answer key awards marks for any
        // attempted response, regardless of its numeric value.
        if (correctRange.min === null && correctRange.max === null) {
          isCorrect = true;
        } else if (!isNaN(numAnswer) && correctRange.min !== null && correctRange.max !== null && numAnswer >= correctRange.min && numAnswer <= correctRange.max) {
          isCorrect = true;
        }
      }

      if (isCorrect) {
        correct++;
        positiveMarks += q.marks;
      } else {
        incorrect++;
        negativeMarks += q.negativeMarks;
      }
    });

    return {
      total: Number((positiveMarks - negativeMarks).toFixed(2)),
      correct,
      incorrect,
      unanswered,
      positiveMarks,
      negativeMarks: Number(negativeMarks.toFixed(2)),
    };
  };

  return (
    <ExamContext.Provider
      value={{
        ...state,
        startExam,
        setAnswer,
        clearAnswer,
        setStatus,
        goToQuestion,
        nextQuestion,
        prevQuestion,
        submitExam,
        calculateScore,
      }}
    >
      {children}
    </ExamContext.Provider>
  );
}

export function useExam() {
  const context = useContext(ExamContext);
  if (context === undefined) {
    throw new Error('useExam must be used within an ExamProvider');
  }
  return context;
}
