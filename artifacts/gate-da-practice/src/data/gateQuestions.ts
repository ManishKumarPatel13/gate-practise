export type QuestionType = 'MCQ' | 'MSQ' | 'NAT';
export type Section = 'GA' | 'DA';

export interface NatAnswerRange {
  min: number | null;
  max: number | null;
  display: string;
}

export interface Question {
  id: string;
  questionNumber: number;
  section: Section;
  type: QuestionType;
  marks: number;
  negativeMarks: number;
  imageUrl: string;
  sourcePage: number;
  text: string;
  options: string[] | null;
  correctAnswer: string | string[] | NatAnswerRange;
  explanation?: string;
}

export interface Paper {
  year: number;
  title: string;
  description?: string;
  durationMinutes: number;
  questions: Question[];
}

export const papers: Record<number, Paper> = {
  "2024": {
    "year": 2024,
    "title": "GATE 2024 Data Science & Artificial Intelligence",
    "durationMinutes": 180,
    "questions": [
      {
        "id": "2024-q1",
        "questionNumber": 1,
        "section": "GA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2024/page-001.jpg",
        "sourcePage": 1,
        "text": "Question 1 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "D"
      },
      {
        "id": "2024-q2",
        "questionNumber": 2,
        "section": "GA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2024/page-002.jpg",
        "sourcePage": 2,
        "text": "Question 2 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "A"
      },
      {
        "id": "2024-q3",
        "questionNumber": 3,
        "section": "GA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2024/page-003.jpg",
        "sourcePage": 3,
        "text": "Question 3 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "B"
      },
      {
        "id": "2024-q4",
        "questionNumber": 4,
        "section": "GA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2024/page-003.jpg",
        "sourcePage": 3,
        "text": "Question 4 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "B"
      },
      {
        "id": "2024-q5",
        "questionNumber": 5,
        "section": "GA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2024/page-004.jpg",
        "sourcePage": 4,
        "text": "Question 5 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "B"
      },
      {
        "id": "2024-q6",
        "questionNumber": 6,
        "section": "GA",
        "type": "MCQ",
        "marks": 2,
        "negativeMarks": 0.6666666666666666,
        "imageUrl": "/question-pages/2024/page-005.jpg",
        "sourcePage": 5,
        "text": "Question 6 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "D"
      },
      {
        "id": "2024-q7",
        "questionNumber": 7,
        "section": "GA",
        "type": "MCQ",
        "marks": 2,
        "negativeMarks": 0.6666666666666666,
        "imageUrl": "/question-pages/2024/page-005.jpg",
        "sourcePage": 5,
        "text": "Question 7 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "A"
      },
      {
        "id": "2024-q8",
        "questionNumber": 8,
        "section": "GA",
        "type": "MCQ",
        "marks": 2,
        "negativeMarks": 0.6666666666666666,
        "imageUrl": "/question-pages/2024/page-006.jpg",
        "sourcePage": 6,
        "text": "Question 8 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "B"
      },
      {
        "id": "2024-q9",
        "questionNumber": 9,
        "section": "GA",
        "type": "MCQ",
        "marks": 2,
        "negativeMarks": 0.6666666666666666,
        "imageUrl": "/question-pages/2024/page-007.jpg",
        "sourcePage": 7,
        "text": "Question 9 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "A"
      },
      {
        "id": "2024-q10",
        "questionNumber": 10,
        "section": "GA",
        "type": "MCQ",
        "marks": 2,
        "negativeMarks": 0.6666666666666666,
        "imageUrl": "/question-pages/2024/page-008.jpg",
        "sourcePage": 8,
        "text": "Question 10 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "A"
      },
      {
        "id": "2024-q11",
        "questionNumber": 11,
        "section": "DA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2024/page-009.jpg",
        "sourcePage": 9,
        "text": "Question 11 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "A"
      },
      {
        "id": "2024-q12",
        "questionNumber": 12,
        "section": "DA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2024/page-009.jpg",
        "sourcePage": 9,
        "text": "Question 12 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "A"
      },
      {
        "id": "2024-q13",
        "questionNumber": 13,
        "section": "DA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2024/page-010.jpg",
        "sourcePage": 10,
        "text": "Question 13 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "B"
      },
      {
        "id": "2024-q14",
        "questionNumber": 14,
        "section": "DA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2024/page-010.jpg",
        "sourcePage": 10,
        "text": "Question 14 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "A"
      },
      {
        "id": "2024-q15",
        "questionNumber": 15,
        "section": "DA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2024/page-011.jpg",
        "sourcePage": 11,
        "text": "Question 15 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "A"
      },
      {
        "id": "2024-q16",
        "questionNumber": 16,
        "section": "DA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2024/page-011.jpg",
        "sourcePage": 11,
        "text": "Question 16 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "A"
      },
      {
        "id": "2024-q17",
        "questionNumber": 17,
        "section": "DA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2024/page-012.jpg",
        "sourcePage": 12,
        "text": "Question 17 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "D"
      },
      {
        "id": "2024-q18",
        "questionNumber": 18,
        "section": "DA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2024/page-012.jpg",
        "sourcePage": 12,
        "text": "Question 18 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "C"
      },
      {
        "id": "2024-q19",
        "questionNumber": 19,
        "section": "DA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2024/page-013.jpg",
        "sourcePage": 13,
        "text": "Question 19 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "D"
      },
      {
        "id": "2024-q20",
        "questionNumber": 20,
        "section": "DA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2024/page-013.jpg",
        "sourcePage": 13,
        "text": "Question 20 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "B"
      },
      {
        "id": "2024-q21",
        "questionNumber": 21,
        "section": "DA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2024/page-014.jpg",
        "sourcePage": 14,
        "text": "Question 21 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "B"
      },
      {
        "id": "2024-q22",
        "questionNumber": 22,
        "section": "DA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2024/page-014.jpg",
        "sourcePage": 14,
        "text": "Question 22 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "A"
      },
      {
        "id": "2024-q23",
        "questionNumber": 23,
        "section": "DA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2024/page-015.jpg",
        "sourcePage": 15,
        "text": "Question 23 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "D"
      },
      {
        "id": "2024-q24",
        "questionNumber": 24,
        "section": "DA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2024/page-015.jpg",
        "sourcePage": 15,
        "text": "Question 24 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "C"
      },
      {
        "id": "2024-q25",
        "questionNumber": 25,
        "section": "DA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2024/page-016.jpg",
        "sourcePage": 16,
        "text": "Question 25 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "C"
      },
      {
        "id": "2024-q26",
        "questionNumber": 26,
        "section": "DA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2024/page-016.jpg",
        "sourcePage": 16,
        "text": "Question 26 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "C"
      },
      {
        "id": "2024-q27",
        "questionNumber": 27,
        "section": "DA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2024/page-017.jpg",
        "sourcePage": 17,
        "text": "Question 27 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "B"
      },
      {
        "id": "2024-q28",
        "questionNumber": 28,
        "section": "DA",
        "type": "MSQ",
        "marks": 1,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2024/page-017.jpg",
        "sourcePage": 17,
        "text": "Question 28 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": [
          "A",
          "B",
          "C"
        ]
      },
      {
        "id": "2024-q29",
        "questionNumber": 29,
        "section": "DA",
        "type": "MSQ",
        "marks": 1,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2024/page-018.jpg",
        "sourcePage": 18,
        "text": "Question 29 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": [
          "B",
          "C",
          "D"
        ]
      },
      {
        "id": "2024-q30",
        "questionNumber": 30,
        "section": "DA",
        "type": "NAT",
        "marks": 1,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2024/page-018.jpg",
        "sourcePage": 18,
        "text": "Question 30 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": null,
        "correctAnswer": {
          "min": 0.0,
          "max": 0.0,
          "display": "0 to 0"
        }
      },
      {
        "id": "2024-q31",
        "questionNumber": 31,
        "section": "DA",
        "type": "NAT",
        "marks": 1,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2024/page-019.jpg",
        "sourcePage": 19,
        "text": "Question 31 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": null,
        "correctAnswer": {
          "min": 3.0,
          "max": 3.0,
          "display": "3 to 3"
        }
      },
      {
        "id": "2024-q32",
        "questionNumber": 32,
        "section": "DA",
        "type": "NAT",
        "marks": 1,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2024/page-020.jpg",
        "sourcePage": 20,
        "text": "Question 32 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": null,
        "correctAnswer": {
          "min": 17.0,
          "max": 17.0,
          "display": "17 to 17"
        }
      },
      {
        "id": "2024-q33",
        "questionNumber": 33,
        "section": "DA",
        "type": "NAT",
        "marks": 1,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2024/page-020.jpg",
        "sourcePage": 20,
        "text": "Question 33 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": null,
        "correctAnswer": {
          "min": 0.24,
          "max": 0.24,
          "display": "0.24 to 0.24"
        }
      },
      {
        "id": "2024-q34",
        "questionNumber": 34,
        "section": "DA",
        "type": "NAT",
        "marks": 1,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2024/page-021.jpg",
        "sourcePage": 21,
        "text": "Question 34 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": null,
        "correctAnswer": {
          "min": 42.0,
          "max": 42.0,
          "display": "42 to 42"
        }
      },
      {
        "id": "2024-q35",
        "questionNumber": 35,
        "section": "DA",
        "type": "NAT",
        "marks": 1,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2024/page-021.jpg",
        "sourcePage": 21,
        "text": "Question 35 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": null,
        "correctAnswer": {
          "min": 0.0,
          "max": 0.0,
          "display": "0 to 0"
        }
      },
      {
        "id": "2024-q36",
        "questionNumber": 36,
        "section": "DA",
        "type": "MCQ",
        "marks": 2,
        "negativeMarks": 0.6666666666666666,
        "imageUrl": "/question-pages/2024/page-021.jpg",
        "sourcePage": 21,
        "text": "Question 36 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "C"
      },
      {
        "id": "2024-q37",
        "questionNumber": 37,
        "section": "DA",
        "type": "MCQ",
        "marks": 2,
        "negativeMarks": 0.6666666666666666,
        "imageUrl": "/question-pages/2024/page-022.jpg",
        "sourcePage": 22,
        "text": "Question 37 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "A"
      },
      {
        "id": "2024-q38",
        "questionNumber": 38,
        "section": "DA",
        "type": "MCQ",
        "marks": 2,
        "negativeMarks": 0.6666666666666666,
        "imageUrl": "/question-pages/2024/page-023.jpg",
        "sourcePage": 23,
        "text": "Question 38 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "D"
      },
      {
        "id": "2024-q39",
        "questionNumber": 39,
        "section": "DA",
        "type": "MCQ",
        "marks": 2,
        "negativeMarks": 0.6666666666666666,
        "imageUrl": "/question-pages/2024/page-024.jpg",
        "sourcePage": 24,
        "text": "Question 39 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "C"
      },
      {
        "id": "2024-q40",
        "questionNumber": 40,
        "section": "DA",
        "type": "MCQ",
        "marks": 2,
        "negativeMarks": 0.6666666666666666,
        "imageUrl": "/question-pages/2024/page-025.jpg",
        "sourcePage": 25,
        "text": "Question 40 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "A"
      },
      {
        "id": "2024-q41",
        "questionNumber": 41,
        "section": "DA",
        "type": "MCQ",
        "marks": 2,
        "negativeMarks": 0.6666666666666666,
        "imageUrl": "/question-pages/2024/page-025.jpg",
        "sourcePage": 25,
        "text": "Question 41 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "C"
      },
      {
        "id": "2024-q42",
        "questionNumber": 42,
        "section": "DA",
        "type": "MCQ",
        "marks": 2,
        "negativeMarks": 0.6666666666666666,
        "imageUrl": "/question-pages/2024/page-026.jpg",
        "sourcePage": 26,
        "text": "Question 42 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "A"
      },
      {
        "id": "2024-q43",
        "questionNumber": 43,
        "section": "DA",
        "type": "MCQ",
        "marks": 2,
        "negativeMarks": 0.6666666666666666,
        "imageUrl": "/question-pages/2024/page-027.jpg",
        "sourcePage": 27,
        "text": "Question 43 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "A"
      },
      {
        "id": "2024-q44",
        "questionNumber": 44,
        "section": "DA",
        "type": "MCQ",
        "marks": 2,
        "negativeMarks": 0.6666666666666666,
        "imageUrl": "/question-pages/2024/page-028.jpg",
        "sourcePage": 28,
        "text": "Question 44 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "C"
      },
      {
        "id": "2024-q45",
        "questionNumber": 45,
        "section": "DA",
        "type": "MCQ",
        "marks": 2,
        "negativeMarks": 0.6666666666666666,
        "imageUrl": "/question-pages/2024/page-028.jpg",
        "sourcePage": 28,
        "text": "Question 45 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "C"
      },
      {
        "id": "2024-q46",
        "questionNumber": 46,
        "section": "DA",
        "type": "MSQ",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2024/page-029.jpg",
        "sourcePage": 29,
        "text": "Question 46 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": [
          "A",
          "B",
          "D"
        ]
      },
      {
        "id": "2024-q47",
        "questionNumber": 47,
        "section": "DA",
        "type": "MSQ",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2024/page-030.jpg",
        "sourcePage": 30,
        "text": "Question 47 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": [
          "A",
          "C"
        ]
      },
      {
        "id": "2024-q48",
        "questionNumber": 48,
        "section": "DA",
        "type": "MSQ",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2024/page-031.jpg",
        "sourcePage": 31,
        "text": "Question 48 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": [
          "B",
          "D"
        ]
      },
      {
        "id": "2024-q49",
        "questionNumber": 49,
        "section": "DA",
        "type": "MSQ",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2024/page-032.jpg",
        "sourcePage": 32,
        "text": "Question 49 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": [
          "B",
          "C",
          "D"
        ]
      },
      {
        "id": "2024-q50",
        "questionNumber": 50,
        "section": "DA",
        "type": "MSQ",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2024/page-032.jpg",
        "sourcePage": 32,
        "text": "Question 50 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": [
          "A",
          "B"
        ]
      },
      {
        "id": "2024-q51",
        "questionNumber": 51,
        "section": "DA",
        "type": "MSQ",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2024/page-033.jpg",
        "sourcePage": 33,
        "text": "Question 51 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": [
          "B",
          "D"
        ]
      },
      {
        "id": "2024-q52",
        "questionNumber": 52,
        "section": "DA",
        "type": "MSQ",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2024/page-034.jpg",
        "sourcePage": 34,
        "text": "Question 52 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": [
          "A",
          "B"
        ]
      },
      {
        "id": "2024-q53",
        "questionNumber": 53,
        "section": "DA",
        "type": "MSQ",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2024/page-035.jpg",
        "sourcePage": 35,
        "text": "Question 53 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": [
          "A",
          "D"
        ]
      },
      {
        "id": "2024-q54",
        "questionNumber": 54,
        "section": "DA",
        "type": "MSQ",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2024/page-036.jpg",
        "sourcePage": 36,
        "text": "Question 54 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": [
          "A",
          "C"
        ]
      },
      {
        "id": "2024-q55",
        "questionNumber": 55,
        "section": "DA",
        "type": "MSQ",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2024/page-037.jpg",
        "sourcePage": 37,
        "text": "Question 55 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": [
          "A",
          "B"
        ]
      },
      {
        "id": "2024-q56",
        "questionNumber": 56,
        "section": "DA",
        "type": "NAT",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2024/page-037.jpg",
        "sourcePage": 37,
        "text": "Question 56 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": null,
        "correctAnswer": {
          "min": 0.125,
          "max": 0.125,
          "display": "0.125 to 0.125"
        }
      },
      {
        "id": "2024-q57",
        "questionNumber": 57,
        "section": "DA",
        "type": "NAT",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2024/page-038.jpg",
        "sourcePage": 38,
        "text": "Question 57 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": null,
        "correctAnswer": {
          "min": 0.2,
          "max": 0.2,
          "display": "0.2 to 0.2"
        }
      },
      {
        "id": "2024-q58",
        "questionNumber": 58,
        "section": "DA",
        "type": "NAT",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2024/page-038.jpg",
        "sourcePage": 38,
        "text": "Question 58 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": null,
        "correctAnswer": {
          "min": 0.25,
          "max": 0.25,
          "display": "0.25 to 0.25"
        }
      },
      {
        "id": "2024-q59",
        "questionNumber": 59,
        "section": "DA",
        "type": "NAT",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2024/page-038.jpg",
        "sourcePage": 38,
        "text": "Question 59 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": null,
        "correctAnswer": {
          "min": null,
          "max": null,
          "display": "MTA"
        }
      },
      {
        "id": "2024-q60",
        "questionNumber": 60,
        "section": "DA",
        "type": "NAT",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2024/page-038.jpg",
        "sourcePage": 38,
        "text": "Question 60 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": null,
        "correctAnswer": {
          "min": 0.5,
          "max": 0.5,
          "display": "0.5 to 0.5"
        }
      },
      {
        "id": "2024-q61",
        "questionNumber": 61,
        "section": "DA",
        "type": "NAT",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2024/page-039.jpg",
        "sourcePage": 39,
        "text": "Question 61 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": null,
        "correctAnswer": {
          "min": 55.0,
          "max": 55.0,
          "display": "55 to 55"
        }
      },
      {
        "id": "2024-q62",
        "questionNumber": 62,
        "section": "DA",
        "type": "NAT",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2024/page-039.jpg",
        "sourcePage": 39,
        "text": "Question 62 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": null,
        "correctAnswer": {
          "min": 0.12,
          "max": 0.13,
          "display": "0.12 to 0.13"
        }
      },
      {
        "id": "2024-q63",
        "questionNumber": 63,
        "section": "DA",
        "type": "NAT",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2024/page-040.jpg",
        "sourcePage": 40,
        "text": "Question 63 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": null,
        "correctAnswer": {
          "min": 5.0,
          "max": 5.0,
          "display": "5 to 5"
        }
      },
      {
        "id": "2024-q64",
        "questionNumber": 64,
        "section": "DA",
        "type": "NAT",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2024/page-041.jpg",
        "sourcePage": 41,
        "text": "Question 64 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": null,
        "correctAnswer": {
          "min": 0.125,
          "max": 0.125,
          "display": "0.125 to 0.125"
        }
      },
      {
        "id": "2024-q65",
        "questionNumber": 65,
        "section": "DA",
        "type": "NAT",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2024/page-041.jpg",
        "sourcePage": 41,
        "text": "Question 65 from the official GATE 2024 Data Science & Artificial Intelligence paper.",
        "options": null,
        "correctAnswer": {
          "min": 0.062,
          "max": 0.063,
          "display": "0.062 to 0.063"
        }
      }
    ]
  },
  "2025": {
    "year": 2025,
    "title": "GATE 2025 Data Science & Artificial Intelligence",
    "durationMinutes": 180,
    "questions": [
      {
        "id": "2025-q1",
        "questionNumber": 1,
        "section": "GA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2025/page-001.jpg",
        "sourcePage": 1,
        "text": "Question 1 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "A"
      },
      {
        "id": "2025-q2",
        "questionNumber": 2,
        "section": "GA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2025/page-001.jpg",
        "sourcePage": 1,
        "text": "Question 2 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "B"
      },
      {
        "id": "2025-q3",
        "questionNumber": 3,
        "section": "GA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2025/page-002.jpg",
        "sourcePage": 2,
        "text": "Question 3 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "C"
      },
      {
        "id": "2025-q4",
        "questionNumber": 4,
        "section": "GA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2025/page-003.jpg",
        "sourcePage": 3,
        "text": "Question 4 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "A"
      },
      {
        "id": "2025-q5",
        "questionNumber": 5,
        "section": "GA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2025/page-004.jpg",
        "sourcePage": 4,
        "text": "Question 5 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "C"
      },
      {
        "id": "2025-q6",
        "questionNumber": 6,
        "section": "GA",
        "type": "MCQ",
        "marks": 2,
        "negativeMarks": 0.6666666666666666,
        "imageUrl": "/question-pages/2025/page-005.jpg",
        "sourcePage": 5,
        "text": "Question 6 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "B"
      },
      {
        "id": "2025-q7",
        "questionNumber": 7,
        "section": "GA",
        "type": "MCQ",
        "marks": 2,
        "negativeMarks": 0.6666666666666666,
        "imageUrl": "/question-pages/2025/page-006.jpg",
        "sourcePage": 6,
        "text": "Question 7 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "B"
      },
      {
        "id": "2025-q8",
        "questionNumber": 8,
        "section": "GA",
        "type": "MCQ",
        "marks": 2,
        "negativeMarks": 0.6666666666666666,
        "imageUrl": "/question-pages/2025/page-007.jpg",
        "sourcePage": 7,
        "text": "Question 8 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "A"
      },
      {
        "id": "2025-q9",
        "questionNumber": 9,
        "section": "GA",
        "type": "MCQ",
        "marks": 2,
        "negativeMarks": 0.6666666666666666,
        "imageUrl": "/question-pages/2025/page-008.jpg",
        "sourcePage": 8,
        "text": "Question 9 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "C"
      },
      {
        "id": "2025-q10",
        "questionNumber": 10,
        "section": "GA",
        "type": "MCQ",
        "marks": 2,
        "negativeMarks": 0.6666666666666666,
        "imageUrl": "/question-pages/2025/page-009.jpg",
        "sourcePage": 9,
        "text": "Question 10 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "A"
      },
      {
        "id": "2025-q11",
        "questionNumber": 11,
        "section": "DA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2025/page-010.jpg",
        "sourcePage": 10,
        "text": "Question 11 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "C"
      },
      {
        "id": "2025-q12",
        "questionNumber": 12,
        "section": "DA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2025/page-010.jpg",
        "sourcePage": 10,
        "text": "Question 12 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "B"
      },
      {
        "id": "2025-q13",
        "questionNumber": 13,
        "section": "DA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2025/page-010.jpg",
        "sourcePage": 10,
        "text": "Question 13 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "C"
      },
      {
        "id": "2025-q14",
        "questionNumber": 14,
        "section": "DA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2025/page-011.jpg",
        "sourcePage": 11,
        "text": "Question 14 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "A"
      },
      {
        "id": "2025-q15",
        "questionNumber": 15,
        "section": "DA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2025/page-011.jpg",
        "sourcePage": 11,
        "text": "Question 15 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "A"
      },
      {
        "id": "2025-q16",
        "questionNumber": 16,
        "section": "DA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2025/page-011.jpg",
        "sourcePage": 11,
        "text": "Question 16 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "C"
      },
      {
        "id": "2025-q17",
        "questionNumber": 17,
        "section": "DA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2025/page-012.jpg",
        "sourcePage": 12,
        "text": "Question 17 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "C"
      },
      {
        "id": "2025-q18",
        "questionNumber": 18,
        "section": "DA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2025/page-012.jpg",
        "sourcePage": 12,
        "text": "Question 18 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "D"
      },
      {
        "id": "2025-q19",
        "questionNumber": 19,
        "section": "DA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2025/page-013.jpg",
        "sourcePage": 13,
        "text": "Question 19 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "A"
      },
      {
        "id": "2025-q20",
        "questionNumber": 20,
        "section": "DA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2025/page-013.jpg",
        "sourcePage": 13,
        "text": "Question 20 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "A"
      },
      {
        "id": "2025-q21",
        "questionNumber": 21,
        "section": "DA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2025/page-014.jpg",
        "sourcePage": 14,
        "text": "Question 21 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "A"
      },
      {
        "id": "2025-q22",
        "questionNumber": 22,
        "section": "DA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2025/page-014.jpg",
        "sourcePage": 14,
        "text": "Question 22 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "A"
      },
      {
        "id": "2025-q23",
        "questionNumber": 23,
        "section": "DA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2025/page-015.jpg",
        "sourcePage": 15,
        "text": "Question 23 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "A"
      },
      {
        "id": "2025-q24",
        "questionNumber": 24,
        "section": "DA",
        "type": "MSQ",
        "marks": 1,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2025/page-015.jpg",
        "sourcePage": 15,
        "text": "Question 24 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": [
          "A",
          "B",
          "C"
        ]
      },
      {
        "id": "2025-q25",
        "questionNumber": 25,
        "section": "DA",
        "type": "MSQ",
        "marks": 1,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2025/page-015.jpg",
        "sourcePage": 15,
        "text": "Question 25 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": [
          "B",
          "D"
        ]
      },
      {
        "id": "2025-q26",
        "questionNumber": 26,
        "section": "DA",
        "type": "MSQ",
        "marks": 1,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2025/page-016.jpg",
        "sourcePage": 16,
        "text": "Question 26 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": [
          "C",
          "D"
        ]
      },
      {
        "id": "2025-q27",
        "questionNumber": 27,
        "section": "DA",
        "type": "MSQ",
        "marks": 1,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2025/page-016.jpg",
        "sourcePage": 16,
        "text": "Question 27 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": [
          "C"
        ]
      },
      {
        "id": "2025-q28",
        "questionNumber": 28,
        "section": "DA",
        "type": "MSQ",
        "marks": 1,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2025/page-016.jpg",
        "sourcePage": 16,
        "text": "Question 28 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": [
          "A",
          "B"
        ]
      },
      {
        "id": "2025-q29",
        "questionNumber": 29,
        "section": "DA",
        "type": "MSQ",
        "marks": 1,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2025/page-016.jpg",
        "sourcePage": 16,
        "text": "Question 29 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": [
          "A",
          "C"
        ]
      },
      {
        "id": "2025-q30",
        "questionNumber": 30,
        "section": "DA",
        "type": "MSQ",
        "marks": 1,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2025/page-017.jpg",
        "sourcePage": 17,
        "text": "Question 30 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": [
          "B",
          "D"
        ]
      },
      {
        "id": "2025-q31",
        "questionNumber": 31,
        "section": "DA",
        "type": "NAT",
        "marks": 1,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2025/page-017.jpg",
        "sourcePage": 17,
        "text": "Question 31 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": null,
        "correctAnswer": {
          "min": 0.25,
          "max": 0.25,
          "display": "0.25 to 0.25"
        }
      },
      {
        "id": "2025-q32",
        "questionNumber": 32,
        "section": "DA",
        "type": "NAT",
        "marks": 1,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2025/page-017.jpg",
        "sourcePage": 17,
        "text": "Question 32 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": null,
        "correctAnswer": {
          "min": 0.5,
          "max": 0.5,
          "display": "0.5 to 0.5"
        }
      },
      {
        "id": "2025-q33",
        "questionNumber": 33,
        "section": "DA",
        "type": "NAT",
        "marks": 1,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2025/page-018.jpg",
        "sourcePage": 18,
        "text": "Question 33 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": null,
        "correctAnswer": {
          "min": 3.0,
          "max": 3.0,
          "display": "3 to 3"
        }
      },
      {
        "id": "2025-q34",
        "questionNumber": 34,
        "section": "DA",
        "type": "NAT",
        "marks": 1,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2025/page-018.jpg",
        "sourcePage": 18,
        "text": "Question 34 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": null,
        "correctAnswer": {
          "min": 0.285,
          "max": 0.287,
          "display": "0.285 to 0.287"
        }
      },
      {
        "id": "2025-q35",
        "questionNumber": 35,
        "section": "DA",
        "type": "NAT",
        "marks": 1,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2025/page-018.jpg",
        "sourcePage": 18,
        "text": "Question 35 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": null,
        "correctAnswer": {
          "min": 0.39,
          "max": 0.41,
          "display": "0.39 to 0.41"
        }
      },
      {
        "id": "2025-q36",
        "questionNumber": 36,
        "section": "DA",
        "type": "MCQ",
        "marks": 2,
        "negativeMarks": 0.6666666666666666,
        "imageUrl": "/question-pages/2025/page-019.jpg",
        "sourcePage": 19,
        "text": "Question 36 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "B"
      },
      {
        "id": "2025-q37",
        "questionNumber": 37,
        "section": "DA",
        "type": "MCQ",
        "marks": 2,
        "negativeMarks": 0.6666666666666666,
        "imageUrl": "/question-pages/2025/page-019.jpg",
        "sourcePage": 19,
        "text": "Question 37 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "D"
      },
      {
        "id": "2025-q38",
        "questionNumber": 38,
        "section": "DA",
        "type": "MCQ",
        "marks": 2,
        "negativeMarks": 0.6666666666666666,
        "imageUrl": "/question-pages/2025/page-019.jpg",
        "sourcePage": 19,
        "text": "Question 38 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "A"
      },
      {
        "id": "2025-q39",
        "questionNumber": 39,
        "section": "DA",
        "type": "MCQ",
        "marks": 2,
        "negativeMarks": 0.6666666666666666,
        "imageUrl": "/question-pages/2025/page-020.jpg",
        "sourcePage": 20,
        "text": "Question 39 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "C"
      },
      {
        "id": "2025-q40",
        "questionNumber": 40,
        "section": "DA",
        "type": "MCQ",
        "marks": 2,
        "negativeMarks": 0.6666666666666666,
        "imageUrl": "/question-pages/2025/page-020.jpg",
        "sourcePage": 20,
        "text": "Question 40 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "A"
      },
      {
        "id": "2025-q41",
        "questionNumber": 41,
        "section": "DA",
        "type": "MCQ",
        "marks": 2,
        "negativeMarks": 0.6666666666666666,
        "imageUrl": "/question-pages/2025/page-021.jpg",
        "sourcePage": 21,
        "text": "Question 41 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "A"
      },
      {
        "id": "2025-q42",
        "questionNumber": 42,
        "section": "DA",
        "type": "MCQ",
        "marks": 2,
        "negativeMarks": 0.6666666666666666,
        "imageUrl": "/question-pages/2025/page-022.jpg",
        "sourcePage": 22,
        "text": "Question 42 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "A"
      },
      {
        "id": "2025-q43",
        "questionNumber": 43,
        "section": "DA",
        "type": "MCQ",
        "marks": 2,
        "negativeMarks": 0.6666666666666666,
        "imageUrl": "/question-pages/2025/page-023.jpg",
        "sourcePage": 23,
        "text": "Question 43 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "C"
      },
      {
        "id": "2025-q44",
        "questionNumber": 44,
        "section": "DA",
        "type": "MCQ",
        "marks": 2,
        "negativeMarks": 0.6666666666666666,
        "imageUrl": "/question-pages/2025/page-024.jpg",
        "sourcePage": 24,
        "text": "Question 44 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "C"
      },
      {
        "id": "2025-q45",
        "questionNumber": 45,
        "section": "DA",
        "type": "MCQ",
        "marks": 2,
        "negativeMarks": 0.6666666666666666,
        "imageUrl": "/question-pages/2025/page-024.jpg",
        "sourcePage": 24,
        "text": "Question 45 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "C"
      },
      {
        "id": "2025-q46",
        "questionNumber": 46,
        "section": "DA",
        "type": "MCQ",
        "marks": 2,
        "negativeMarks": 0.6666666666666666,
        "imageUrl": "/question-pages/2025/page-025.jpg",
        "sourcePage": 25,
        "text": "Question 46 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "D"
      },
      {
        "id": "2025-q47",
        "questionNumber": 47,
        "section": "DA",
        "type": "MCQ",
        "marks": 2,
        "negativeMarks": 0.6666666666666666,
        "imageUrl": "/question-pages/2025/page-026.jpg",
        "sourcePage": 26,
        "text": "Question 47 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "B"
      },
      {
        "id": "2025-q48",
        "questionNumber": 48,
        "section": "DA",
        "type": "MSQ",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2025/page-026.jpg",
        "sourcePage": 26,
        "text": "Question 48 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": [
          "A",
          "C"
        ]
      },
      {
        "id": "2025-q49",
        "questionNumber": 49,
        "section": "DA",
        "type": "MSQ",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2025/page-027.jpg",
        "sourcePage": 27,
        "text": "Question 49 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": [
          "C",
          "D"
        ]
      },
      {
        "id": "2025-q50",
        "questionNumber": 50,
        "section": "DA",
        "type": "MSQ",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2025/page-027.jpg",
        "sourcePage": 27,
        "text": "Question 50 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": [
          "A",
          "B"
        ]
      },
      {
        "id": "2025-q51",
        "questionNumber": 51,
        "section": "DA",
        "type": "MSQ",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2025/page-027.jpg",
        "sourcePage": 27,
        "text": "Question 51 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": [
          "B",
          "C",
          "D"
        ]
      },
      {
        "id": "2025-q52",
        "questionNumber": 52,
        "section": "DA",
        "type": "MSQ",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2025/page-028.jpg",
        "sourcePage": 28,
        "text": "Question 52 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": [
          "A",
          "D"
        ]
      },
      {
        "id": "2025-q53",
        "questionNumber": 53,
        "section": "DA",
        "type": "MSQ",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2025/page-028.jpg",
        "sourcePage": 28,
        "text": "Question 53 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": [
          "B",
          "C"
        ]
      },
      {
        "id": "2025-q54",
        "questionNumber": 54,
        "section": "DA",
        "type": "MSQ",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2025/page-029.jpg",
        "sourcePage": 29,
        "text": "Question 54 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": [
          "A",
          "C"
        ]
      },
      {
        "id": "2025-q55",
        "questionNumber": 55,
        "section": "DA",
        "type": "MSQ",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2025/page-029.jpg",
        "sourcePage": 29,
        "text": "Question 55 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": [
          "B",
          "C"
        ]
      },
      {
        "id": "2025-q56",
        "questionNumber": 56,
        "section": "DA",
        "type": "MSQ",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2025/page-030.jpg",
        "sourcePage": 30,
        "text": "Question 56 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": [
          "B",
          "C"
        ]
      },
      {
        "id": "2025-q57",
        "questionNumber": 57,
        "section": "DA",
        "type": "MSQ",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2025/page-031.jpg",
        "sourcePage": 31,
        "text": "Question 57 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": [
          "B",
          "D"
        ]
      },
      {
        "id": "2025-q58",
        "questionNumber": 58,
        "section": "DA",
        "type": "MSQ",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2025/page-031.jpg",
        "sourcePage": 31,
        "text": "Question 58 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": [
          "A",
          "C",
          "D"
        ]
      },
      {
        "id": "2025-q59",
        "questionNumber": 59,
        "section": "DA",
        "type": "NAT",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2025/page-031.jpg",
        "sourcePage": 31,
        "text": "Question 59 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": null,
        "correctAnswer": {
          "min": 0.0,
          "max": 0.0,
          "display": "0 to 0"
        }
      },
      {
        "id": "2025-q60",
        "questionNumber": 60,
        "section": "DA",
        "type": "NAT",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2025/page-032.jpg",
        "sourcePage": 32,
        "text": "Question 60 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": null,
        "correctAnswer": {
          "min": 100.0,
          "max": 100.0,
          "display": "100 to 100"
        }
      },
      {
        "id": "2025-q61",
        "questionNumber": 61,
        "section": "DA",
        "type": "NAT",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2025/page-032.jpg",
        "sourcePage": 32,
        "text": "Question 61 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": null,
        "correctAnswer": {
          "min": 66.6,
          "max": 66.7,
          "display": "66.6 to 66.7"
        }
      },
      {
        "id": "2025-q62",
        "questionNumber": 62,
        "section": "DA",
        "type": "NAT",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2025/page-032.jpg",
        "sourcePage": 32,
        "text": "Question 62 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": null,
        "correctAnswer": {
          "min": 1.0,
          "max": 1.0,
          "display": "1 to 1"
        }
      },
      {
        "id": "2025-q63",
        "questionNumber": 63,
        "section": "DA",
        "type": "NAT",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2025/page-033.jpg",
        "sourcePage": 33,
        "text": "Question 63 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": null,
        "correctAnswer": {
          "min": 160.0,
          "max": 160.0,
          "display": "160 to 160"
        }
      },
      {
        "id": "2025-q64",
        "questionNumber": 64,
        "section": "DA",
        "type": "NAT",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2025/page-034.jpg",
        "sourcePage": 34,
        "text": "Question 64 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": null,
        "correctAnswer": {
          "min": 24.0,
          "max": 24.0,
          "display": "24 to 24"
        }
      },
      {
        "id": "2025-q65",
        "questionNumber": 65,
        "section": "DA",
        "type": "NAT",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2025/page-034.jpg",
        "sourcePage": 34,
        "text": "Question 65 from the official GATE 2025 Data Science & Artificial Intelligence paper.",
        "options": null,
        "correctAnswer": {
          "min": 75.0,
          "max": 75.0,
          "display": "75 to 75"
        }
      }
    ]
  },
  "2026": {
    "year": 2026,
    "title": "GATE 2026 Data Science & Artificial Intelligence",
    "durationMinutes": 180,
    "questions": [
      {
        "id": "2026-q1",
        "questionNumber": 1,
        "section": "GA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2026/page-001.jpg",
        "sourcePage": 1,
        "text": "Question 1 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "B"
      },
      {
        "id": "2026-q2",
        "questionNumber": 2,
        "section": "GA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2026/page-001.jpg",
        "sourcePage": 1,
        "text": "Question 2 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "B"
      },
      {
        "id": "2026-q3",
        "questionNumber": 3,
        "section": "GA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2026/page-002.jpg",
        "sourcePage": 2,
        "text": "Question 3 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "A"
      },
      {
        "id": "2026-q4",
        "questionNumber": 4,
        "section": "GA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2026/page-003.jpg",
        "sourcePage": 3,
        "text": "Question 4 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "C"
      },
      {
        "id": "2026-q5",
        "questionNumber": 5,
        "section": "GA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2026/page-003.jpg",
        "sourcePage": 3,
        "text": "Question 5 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "D"
      },
      {
        "id": "2026-q6",
        "questionNumber": 6,
        "section": "GA",
        "type": "MCQ",
        "marks": 2,
        "negativeMarks": 0.6666666666666666,
        "imageUrl": "/question-pages/2026/page-004.jpg",
        "sourcePage": 4,
        "text": "Question 6 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "A"
      },
      {
        "id": "2026-q7",
        "questionNumber": 7,
        "section": "GA",
        "type": "MCQ",
        "marks": 2,
        "negativeMarks": 0.6666666666666666,
        "imageUrl": "/question-pages/2026/page-004.jpg",
        "sourcePage": 4,
        "text": "Question 7 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "B"
      },
      {
        "id": "2026-q8",
        "questionNumber": 8,
        "section": "GA",
        "type": "MCQ",
        "marks": 2,
        "negativeMarks": 0.6666666666666666,
        "imageUrl": "/question-pages/2026/page-005.jpg",
        "sourcePage": 5,
        "text": "Question 8 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "D"
      },
      {
        "id": "2026-q9",
        "questionNumber": 9,
        "section": "GA",
        "type": "MCQ",
        "marks": 2,
        "negativeMarks": 0.6666666666666666,
        "imageUrl": "/question-pages/2026/page-006.jpg",
        "sourcePage": 6,
        "text": "Question 9 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "C"
      },
      {
        "id": "2026-q10",
        "questionNumber": 10,
        "section": "GA",
        "type": "MCQ",
        "marks": 2,
        "negativeMarks": 0.6666666666666666,
        "imageUrl": "/question-pages/2026/page-007.jpg",
        "sourcePage": 7,
        "text": "Question 10 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "C"
      },
      {
        "id": "2026-q11",
        "questionNumber": 11,
        "section": "DA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2026/page-008.jpg",
        "sourcePage": 8,
        "text": "Question 11 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "B"
      },
      {
        "id": "2026-q12",
        "questionNumber": 12,
        "section": "DA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2026/page-008.jpg",
        "sourcePage": 8,
        "text": "Question 12 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "C"
      },
      {
        "id": "2026-q13",
        "questionNumber": 13,
        "section": "DA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2026/page-009.jpg",
        "sourcePage": 9,
        "text": "Question 13 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "C"
      },
      {
        "id": "2026-q14",
        "questionNumber": 14,
        "section": "DA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2026/page-009.jpg",
        "sourcePage": 9,
        "text": "Question 14 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "C"
      },
      {
        "id": "2026-q15",
        "questionNumber": 15,
        "section": "DA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2026/page-010.jpg",
        "sourcePage": 10,
        "text": "Question 15 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "D"
      },
      {
        "id": "2026-q16",
        "questionNumber": 16,
        "section": "DA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2026/page-011.jpg",
        "sourcePage": 11,
        "text": "Question 16 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "B"
      },
      {
        "id": "2026-q17",
        "questionNumber": 17,
        "section": "DA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2026/page-012.jpg",
        "sourcePage": 12,
        "text": "Question 17 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "A"
      },
      {
        "id": "2026-q18",
        "questionNumber": 18,
        "section": "DA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2026/page-012.jpg",
        "sourcePage": 12,
        "text": "Question 18 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "D"
      },
      {
        "id": "2026-q19",
        "questionNumber": 19,
        "section": "DA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2026/page-013.jpg",
        "sourcePage": 13,
        "text": "Question 19 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "C"
      },
      {
        "id": "2026-q20",
        "questionNumber": 20,
        "section": "DA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2026/page-013.jpg",
        "sourcePage": 13,
        "text": "Question 20 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "A"
      },
      {
        "id": "2026-q21",
        "questionNumber": 21,
        "section": "DA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2026/page-014.jpg",
        "sourcePage": 14,
        "text": "Question 21 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "B"
      },
      {
        "id": "2026-q22",
        "questionNumber": 22,
        "section": "DA",
        "type": "MCQ",
        "marks": 1,
        "negativeMarks": 0.3333333333333333,
        "imageUrl": "/question-pages/2026/page-014.jpg",
        "sourcePage": 14,
        "text": "Question 22 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "A"
      },
      {
        "id": "2026-q23",
        "questionNumber": 23,
        "section": "DA",
        "type": "MSQ",
        "marks": 1,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2026/page-015.jpg",
        "sourcePage": 15,
        "text": "Question 23 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": [
          "B"
        ]
      },
      {
        "id": "2026-q24",
        "questionNumber": 24,
        "section": "DA",
        "type": "MSQ",
        "marks": 1,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2026/page-016.jpg",
        "sourcePage": 16,
        "text": "Question 24 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": [
          "A",
          "B",
          "C"
        ]
      },
      {
        "id": "2026-q25",
        "questionNumber": 25,
        "section": "DA",
        "type": "MSQ",
        "marks": 1,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2026/page-017.jpg",
        "sourcePage": 17,
        "text": "Question 25 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": [
          "A",
          "B"
        ]
      },
      {
        "id": "2026-q26",
        "questionNumber": 26,
        "section": "DA",
        "type": "MSQ",
        "marks": 1,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2026/page-018.jpg",
        "sourcePage": 18,
        "text": "Question 26 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": [
          "A",
          "B"
        ]
      },
      {
        "id": "2026-q27",
        "questionNumber": 27,
        "section": "DA",
        "type": "MSQ",
        "marks": 1,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2026/page-018.jpg",
        "sourcePage": 18,
        "text": "Question 27 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": [
          "B",
          "D"
        ]
      },
      {
        "id": "2026-q28",
        "questionNumber": 28,
        "section": "DA",
        "type": "MSQ",
        "marks": 1,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2026/page-019.jpg",
        "sourcePage": 19,
        "text": "Question 28 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": [
          "A",
          "C"
        ]
      },
      {
        "id": "2026-q29",
        "questionNumber": 29,
        "section": "DA",
        "type": "NAT",
        "marks": 1,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2026/page-020.jpg",
        "sourcePage": 20,
        "text": "Question 29 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": null,
        "correctAnswer": {
          "min": 8.9,
          "max": 9.1,
          "display": "8.90 to 9.10"
        }
      },
      {
        "id": "2026-q30",
        "questionNumber": 30,
        "section": "DA",
        "type": "NAT",
        "marks": 1,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2026/page-020.jpg",
        "sourcePage": 20,
        "text": "Question 30 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": null,
        "correctAnswer": {
          "min": 2.0,
          "max": 2.0,
          "display": "2 to 2"
        }
      },
      {
        "id": "2026-q31",
        "questionNumber": 31,
        "section": "DA",
        "type": "NAT",
        "marks": 1,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2026/page-020.jpg",
        "sourcePage": 20,
        "text": "Question 31 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": null,
        "correctAnswer": {
          "min": 10.0,
          "max": 10.0,
          "display": "10 to 10"
        }
      },
      {
        "id": "2026-q32",
        "questionNumber": 32,
        "section": "DA",
        "type": "NAT",
        "marks": 1,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2026/page-021.jpg",
        "sourcePage": 21,
        "text": "Question 32 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": null,
        "correctAnswer": {
          "min": 195.0,
          "max": 195.0,
          "display": "195 to 195"
        }
      },
      {
        "id": "2026-q33",
        "questionNumber": 33,
        "section": "DA",
        "type": "NAT",
        "marks": 1,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2026/page-021.jpg",
        "sourcePage": 21,
        "text": "Question 33 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": null,
        "correctAnswer": {
          "min": 10.0,
          "max": 10.0,
          "display": "10 to 10"
        }
      },
      {
        "id": "2026-q34",
        "questionNumber": 34,
        "section": "DA",
        "type": "NAT",
        "marks": 1,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2026/page-021.jpg",
        "sourcePage": 21,
        "text": "Question 34 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": null,
        "correctAnswer": {
          "min": 0.34,
          "max": 0.36,
          "display": "0.34 to 0.36"
        }
      },
      {
        "id": "2026-q35",
        "questionNumber": 35,
        "section": "DA",
        "type": "NAT",
        "marks": 1,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2026/page-021.jpg",
        "sourcePage": 21,
        "text": "Question 35 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": null,
        "correctAnswer": {
          "min": 1.0,
          "max": 1.0,
          "display": "1 to 1"
        }
      },
      {
        "id": "2026-q36",
        "questionNumber": 36,
        "section": "DA",
        "type": "MCQ",
        "marks": 2,
        "negativeMarks": 0.6666666666666666,
        "imageUrl": "/question-pages/2026/page-022.jpg",
        "sourcePage": 22,
        "text": "Question 36 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "D"
      },
      {
        "id": "2026-q37",
        "questionNumber": 37,
        "section": "DA",
        "type": "MCQ",
        "marks": 2,
        "negativeMarks": 0.6666666666666666,
        "imageUrl": "/question-pages/2026/page-023.jpg",
        "sourcePage": 23,
        "text": "Question 37 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "D"
      },
      {
        "id": "2026-q38",
        "questionNumber": 38,
        "section": "DA",
        "type": "MCQ",
        "marks": 2,
        "negativeMarks": 0.6666666666666666,
        "imageUrl": "/question-pages/2026/page-023.jpg",
        "sourcePage": 23,
        "text": "Question 38 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "B"
      },
      {
        "id": "2026-q39",
        "questionNumber": 39,
        "section": "DA",
        "type": "MCQ",
        "marks": 2,
        "negativeMarks": 0.6666666666666666,
        "imageUrl": "/question-pages/2026/page-024.jpg",
        "sourcePage": 24,
        "text": "Question 39 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "C"
      },
      {
        "id": "2026-q40",
        "questionNumber": 40,
        "section": "DA",
        "type": "MCQ",
        "marks": 2,
        "negativeMarks": 0.6666666666666666,
        "imageUrl": "/question-pages/2026/page-025.jpg",
        "sourcePage": 25,
        "text": "Question 40 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "D"
      },
      {
        "id": "2026-q41",
        "questionNumber": 41,
        "section": "DA",
        "type": "MCQ",
        "marks": 2,
        "negativeMarks": 0.6666666666666666,
        "imageUrl": "/question-pages/2026/page-026.jpg",
        "sourcePage": 26,
        "text": "Question 41 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "A"
      },
      {
        "id": "2026-q42",
        "questionNumber": 42,
        "section": "DA",
        "type": "MCQ",
        "marks": 2,
        "negativeMarks": 0.6666666666666666,
        "imageUrl": "/question-pages/2026/page-027.jpg",
        "sourcePage": 27,
        "text": "Question 42 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "D"
      },
      {
        "id": "2026-q43",
        "questionNumber": 43,
        "section": "DA",
        "type": "MCQ",
        "marks": 2,
        "negativeMarks": 0.6666666666666666,
        "imageUrl": "/question-pages/2026/page-028.jpg",
        "sourcePage": 28,
        "text": "Question 43 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "A"
      },
      {
        "id": "2026-q44",
        "questionNumber": 44,
        "section": "DA",
        "type": "MCQ",
        "marks": 2,
        "negativeMarks": 0.6666666666666666,
        "imageUrl": "/question-pages/2026/page-029.jpg",
        "sourcePage": 29,
        "text": "Question 44 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "A"
      },
      {
        "id": "2026-q45",
        "questionNumber": 45,
        "section": "DA",
        "type": "MCQ",
        "marks": 2,
        "negativeMarks": 0.6666666666666666,
        "imageUrl": "/question-pages/2026/page-029.jpg",
        "sourcePage": 29,
        "text": "Question 45 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "A"
      },
      {
        "id": "2026-q46",
        "questionNumber": 46,
        "section": "DA",
        "type": "MCQ",
        "marks": 2,
        "negativeMarks": 0.6666666666666666,
        "imageUrl": "/question-pages/2026/page-030.jpg",
        "sourcePage": 30,
        "text": "Question 46 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": "C"
      },
      {
        "id": "2026-q47",
        "questionNumber": 47,
        "section": "DA",
        "type": "MSQ",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2026/page-031.jpg",
        "sourcePage": 31,
        "text": "Question 47 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": [
          "A",
          "B"
        ]
      },
      {
        "id": "2026-q48",
        "questionNumber": 48,
        "section": "DA",
        "type": "MSQ",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2026/page-031.jpg",
        "sourcePage": 31,
        "text": "Question 48 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": [
          "B",
          "C",
          "D"
        ]
      },
      {
        "id": "2026-q49",
        "questionNumber": 49,
        "section": "DA",
        "type": "MSQ",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2026/page-032.jpg",
        "sourcePage": 32,
        "text": "Question 49 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": [
          "B",
          "C",
          "D"
        ]
      },
      {
        "id": "2026-q50",
        "questionNumber": 50,
        "section": "DA",
        "type": "MSQ",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2026/page-033.jpg",
        "sourcePage": 33,
        "text": "Question 50 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": [
          "B",
          "D"
        ]
      },
      {
        "id": "2026-q51",
        "questionNumber": 51,
        "section": "DA",
        "type": "MSQ",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2026/page-034.jpg",
        "sourcePage": 34,
        "text": "Question 51 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": [
          "A"
        ]
      },
      {
        "id": "2026-q52",
        "questionNumber": 52,
        "section": "DA",
        "type": "MSQ",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2026/page-035.jpg",
        "sourcePage": 35,
        "text": "Question 52 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": [
          "A",
          "D"
        ]
      },
      {
        "id": "2026-q53",
        "questionNumber": 53,
        "section": "DA",
        "type": "MSQ",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2026/page-035.jpg",
        "sourcePage": 35,
        "text": "Question 53 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": [
          "A",
          "B",
          "C"
        ]
      },
      {
        "id": "2026-q54",
        "questionNumber": 54,
        "section": "DA",
        "type": "MSQ",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2026/page-036.jpg",
        "sourcePage": 36,
        "text": "Question 54 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correctAnswer": [
          "B",
          "C"
        ]
      },
      {
        "id": "2026-q55",
        "questionNumber": 55,
        "section": "DA",
        "type": "NAT",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2026/page-036.jpg",
        "sourcePage": 36,
        "text": "Question 55 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": null,
        "correctAnswer": {
          "min": 6.9,
          "max": 7.1,
          "display": "6.90 to 7.10"
        }
      },
      {
        "id": "2026-q56",
        "questionNumber": 56,
        "section": "DA",
        "type": "NAT",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2026/page-037.jpg",
        "sourcePage": 37,
        "text": "Question 56 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": null,
        "correctAnswer": {
          "min": 135.0,
          "max": 135.0,
          "display": "135 to 135"
        }
      },
      {
        "id": "2026-q57",
        "questionNumber": 57,
        "section": "DA",
        "type": "NAT",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2026/page-037.jpg",
        "sourcePage": 37,
        "text": "Question 57 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": null,
        "correctAnswer": {
          "min": 0.76,
          "max": 0.78,
          "display": "0.76 to 0.78"
        }
      },
      {
        "id": "2026-q58",
        "questionNumber": 58,
        "section": "DA",
        "type": "NAT",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2026/page-037.jpg",
        "sourcePage": 37,
        "text": "Question 58 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": null,
        "correctAnswer": {
          "min": 8.0,
          "max": 8.0,
          "display": "8 to 8"
        }
      },
      {
        "id": "2026-q59",
        "questionNumber": 59,
        "section": "DA",
        "type": "NAT",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2026/page-038.jpg",
        "sourcePage": 38,
        "text": "Question 59 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": null,
        "correctAnswer": {
          "min": 2.0,
          "max": 3.0,
          "display": "2 to 3"
        }
      },
      {
        "id": "2026-q60",
        "questionNumber": 60,
        "section": "DA",
        "type": "NAT",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2026/page-038.jpg",
        "sourcePage": 38,
        "text": "Question 60 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": null,
        "correctAnswer": {
          "min": 3.0,
          "max": 3.0,
          "display": "3 to 3"
        }
      },
      {
        "id": "2026-q61",
        "questionNumber": 61,
        "section": "DA",
        "type": "NAT",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2026/page-039.jpg",
        "sourcePage": 39,
        "text": "Question 61 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": null,
        "correctAnswer": {
          "min": 4.0,
          "max": 4.0,
          "display": "4 to 4"
        }
      },
      {
        "id": "2026-q62",
        "questionNumber": 62,
        "section": "DA",
        "type": "NAT",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2026/page-039.jpg",
        "sourcePage": 39,
        "text": "Question 62 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": null,
        "correctAnswer": {
          "min": 10.0,
          "max": 10.0,
          "display": "10 to 10"
        }
      },
      {
        "id": "2026-q63",
        "questionNumber": 63,
        "section": "DA",
        "type": "NAT",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2026/page-039.jpg",
        "sourcePage": 39,
        "text": "Question 63 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": null,
        "correctAnswer": {
          "min": 0.0,
          "max": 0.0,
          "display": "0 to 0"
        }
      },
      {
        "id": "2026-q64",
        "questionNumber": 64,
        "section": "DA",
        "type": "NAT",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2026/page-039.jpg",
        "sourcePage": 39,
        "text": "Question 64 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": null,
        "correctAnswer": {
          "min": 0.08,
          "max": 0.12,
          "display": "0.08 to 0.12"
        }
      },
      {
        "id": "2026-q65",
        "questionNumber": 65,
        "section": "DA",
        "type": "NAT",
        "marks": 2,
        "negativeMarks": 0,
        "imageUrl": "/question-pages/2026/page-039.jpg",
        "sourcePage": 39,
        "text": "Question 65 from the official GATE 2026 Data Science & Artificial Intelligence paper.",
        "options": null,
        "correctAnswer": {
          "min": 1.0,
          "max": 1.0,
          "display": "1 to 1"
        }
      }
    ]
  },
  2027: {
  "year": 2027,
  "title": "GATE DA Mock Test 1",
  "durationMinutes": 180,
  "questions": [
    {
      "id": "mock1-q1",
      "questionNumber": 1,
      "section": "GA",
      "type": "MCQ",
      "marks": 1,
      "negativeMarks": 0.3333333333333333,
      "imageUrl": "/question-pages/mock-1/q-001.jpg",
      "sourcePage": 1,
      "text": "Extravagance : Frugality :: Arrogance : __________\nChoose the word that best fills the blank.",
      "options": [
        "Humility",
        "Pride",
        "Vanity",
        "Confidence"
      ],
      "correctAnswer": "A"
    },
    {
      "id": "mock1-q2",
      "questionNumber": 2,
      "section": "GA",
      "type": "MCQ",
      "marks": 1,
      "negativeMarks": 0.3333333333333333,
      "imageUrl": "/question-pages/mock-1/q-002.jpg",
      "sourcePage": 1,
      "text": "The product of the digits of a three-digit number is 105. The sum of the digits of this number is _____",
      "options": [
        "13",
        "14",
        "15",
        "16"
      ],
      "correctAnswer": "C"
    },
    {
      "id": "mock1-q3",
      "questionNumber": 3,
      "section": "GA",
      "type": "MCQ",
      "marks": 1,
      "negativeMarks": 0.3333333333333333,
      "imageUrl": "/question-pages/mock-1/q-003.jpg",
      "sourcePage": 2,
      "text": "Which one of the following words does **not** belong with the others?",
      "options": [
        "Guitar",
        "Violin",
        "Sitar",
        "Trumpet"
      ],
      "correctAnswer": "D"
    },
    {
      "id": "mock1-q4",
      "questionNumber": 4,
      "section": "GA",
      "type": "MCQ",
      "marks": 1,
      "negativeMarks": 0.3333333333333333,
      "imageUrl": "/question-pages/mock-1/q-004.jpg",
      "sourcePage": 2,
      "text": "Let $a, b$ be distinct positive real numbers with $a > b > 1$. Let $p = \\log_b(a)$ and $q = \\log_a(b)$. Which of the following is correct?",
      "options": [
        "$p > q > 0$",
        "$q > p > 0$",
        "$p = q$",
        "$p > 0 > q$"
      ],
      "correctAnswer": "A"
    },
    {
      "id": "mock1-q5",
      "questionNumber": 5,
      "section": "GA",
      "type": "MCQ",
      "marks": 1,
      "negativeMarks": 0.3333333333333333,
      "imageUrl": "/question-pages/mock-1/q-005.jpg",
      "sourcePage": 2,
      "text": "'Had the flight not been delayed, the team would have reached the venue before the ceremony began.'\nBased only on the above sentence, which one of the following statements is true?",
      "options": [
        "The team reached before the ceremony began.",
        "The flight was delayed.",
        "The team missed the ceremony entirely.",
        "The ceremony began after the team arrived."
      ],
      "correctAnswer": "B"
    },
    {
      "id": "mock1-q6",
      "questionNumber": 6,
      "section": "GA",
      "type": "MCQ",
      "marks": 2,
      "negativeMarks": 0.6666666666666666,
      "imageUrl": "/question-pages/mock-1/q-006.jpg",
      "sourcePage": 2,
      "text": "P is the brother of Q. R is the mother of P. S is the husband of R. T is the daughter of S.\nHow is T related to Q?",
      "options": [
        "T is the mother of Q",
        "T is the sister of Q",
        "T is the aunt of Q",
        "Cannot be determined"
      ],
      "correctAnswer": "B"
    },
    {
      "id": "mock1-q7",
      "questionNumber": 7,
      "section": "GA",
      "type": "MCQ",
      "marks": 2,
      "negativeMarks": 0.6666666666666666,
      "imageUrl": "/question-pages/mock-1/q-007.jpg",
      "sourcePage": 3,
      "text": "Five integers are picked from 0 to 25, with possible repetitions, such that their mean is 15, median is 20, and they have a single mode of 25.\nIgnoring permutations, the number of ways to pick these five integers is _____",
      "options": [
        "1",
        "2",
        "3",
        "4"
      ],
      "correctAnswer": "C"
    },
    {
      "id": "mock1-q8",
      "questionNumber": 8,
      "section": "GA",
      "type": "MCQ",
      "marks": 2,
      "negativeMarks": 0.6666666666666666,
      "imageUrl": "/question-pages/mock-1/q-008.jpg",
      "sourcePage": 3,
      "text": "A can complete a work in 12 days, B in 15 days. They work together for 4 days, after which A leaves. In how many more days will B alone complete the remaining work?",
      "options": [
        "5",
        "6",
        "7",
        "8"
      ],
      "correctAnswer": "B"
    },
    {
      "id": "mock1-q9",
      "questionNumber": 9,
      "section": "GA",
      "type": "MCQ",
      "marks": 2,
      "negativeMarks": 0.6666666666666666,
      "imageUrl": "/question-pages/mock-1/q-009.jpg",
      "sourcePage": 3,
      "text": "The number of customers per day ($X$) visiting a store over the past 60 days is shown below. If the store's profit is ₹$500(X-2)$, what is the average profit (in ₹) per day over these 60 days?\n\n| $X$ | Number of days |\n|---|---|\n| 10 | 15 |\n| 12 | 20 |\n| 15 | 15 |\n| 18 | 10 |",
      "options": [
        "5,625",
        "5,000",
        "6,000",
        "5,500"
      ],
      "correctAnswer": "A"
    },
    {
      "id": "mock1-q10",
      "questionNumber": 10,
      "section": "GA",
      "type": "MCQ",
      "marks": 2,
      "negativeMarks": 0.6666666666666666,
      "imageUrl": "/question-pages/mock-1/q-010.jpg",
      "sourcePage": 4,
      "text": "Column-I has statements made by Meera; Column-II has responses given by Arjun.\n\n| Column-I | | Column-II |\n|---|---|---|\n| P. I can't find my keys anywhere. | | 1. I'll do it right now. |\n| Q. I have to finish this report by tonight. | | 2. I'll walk you through it. |\n| R. I don't understand this new software. | | 3. Let's retrace your steps together. |\n| S. I forgot to book the tickets. | | 4. I can help you with part of it. |\n\nIdentify the option with the correct match.",
      "options": [
        "P–3; Q–4; R–2; S–1",
        "P–1; Q–2; R–3; S–4",
        "P–4; Q–1; R–2; S–3",
        "P–2; Q–3; R–4; S–1"
      ],
      "correctAnswer": "A"
    },
    {
      "id": "mock1-q11",
      "questionNumber": 11,
      "section": "DA",
      "type": "MCQ",
      "marks": 1,
      "negativeMarks": 0.3333333333333333,
      "imageUrl": "/question-pages/mock-1/q-011.jpg",
      "sourcePage": 5,
      "text": "For a classification problem, PCA is used on a dataset whose covariance matrix is a scalar multiple of the identity matrix. The principal components are:",
      "options": [
        "uniquely determined",
        "not unique; any orthonormal basis is a valid choice",
        "equal to the eigenvectors of the data matrix only",
        "always aligned with the coordinate axes"
      ],
      "correctAnswer": "B"
    },
    {
      "id": "mock1-q12",
      "questionNumber": 12,
      "section": "DA",
      "type": "MCQ",
      "marks": 1,
      "negativeMarks": 0.3333333333333333,
      "imageUrl": "/question-pages/mock-1/q-012.jpg",
      "sourcePage": 5,
      "text": "A dataset has 500 samples, of which 50 are held out for testing. If 5-fold cross-validation is used on the remaining data for model selection, each validation fold contains _____ samples.",
      "options": [
        "90",
        "100",
        "10",
        "450"
      ],
      "correctAnswer": "A"
    },
    {
      "id": "mock1-q13",
      "questionNumber": 13,
      "section": "DA",
      "type": "MCQ",
      "marks": 1,
      "negativeMarks": 0.3333333333333333,
      "imageUrl": "/question-pages/mock-1/q-013.jpg",
      "sourcePage": 5,
      "text": "Which of the following uninformed search algorithms guarantees an optimal solution (shortest path in number of edges) for an unweighted graph while requiring less memory than Breadth-First Search in the worst case?",
      "options": [
        "Depth First Search",
        "Breadth First Search",
        "Iterative Deepening Search",
        "Depth-Limited Search"
      ],
      "correctAnswer": "C"
    },
    {
      "id": "mock1-q14",
      "questionNumber": 14,
      "section": "DA",
      "type": "MCQ",
      "marks": 1,
      "negativeMarks": 0.3333333333333333,
      "imageUrl": "/question-pages/mock-1/q-014.jpg",
      "sourcePage": 6,
      "text": "Which of the following statements is **NOT** true? (The names of the predicates are intuitive.)",
      "options": [
        "$\\forall x \\forall y\\ Sibling(x,y) \\Rightarrow Sibling(y,x)$",
        "$\\exists x\\ Likes(x, Chocolate) \\Rightarrow \\neg \\forall x\\ \\neg Likes(x, Chocolate)$",
        "\"Every dog is an animal\" is equivalent to $\\forall x\\ Dog(x) \\land Animal(x)$",
        "\"All birds can fly\" is equivalent to $\\forall x\\ Bird(x) \\Rightarrow CanFly(x)$"
      ],
      "correctAnswer": "C"
    },
    {
      "id": "mock1-q15",
      "questionNumber": 15,
      "section": "DA",
      "type": "MCQ",
      "marks": 1,
      "negativeMarks": 0.3333333333333333,
      "imageUrl": "/question-pages/mock-1/q-015.jpg",
      "sourcePage": 6,
      "text": "Consider merge sort on an array of $n$ elements where partitioning always splits the array into sizes $n/3$ and $2n/3$. Assume merge takes linear time. Which recurrence models $T(n)$?",
      "options": [
        "$T(n) = T(n/3) + T(2n/3) + O(n)$",
        "$T(n) = 2T(n/2) + O(n)$",
        "$T(n) = T(n-1) + O(n)$",
        "$T(n) = 3T(n/3) + O(n)$"
      ],
      "correctAnswer": "A"
    },
    {
      "id": "mock1-q16",
      "questionNumber": 16,
      "section": "DA",
      "type": "MCQ",
      "marks": 1,
      "negativeMarks": 0.3333333333333333,
      "imageUrl": "/question-pages/mock-1/q-016.jpg",
      "sourcePage": 6,
      "text": "Consider the given Python program.\n```python\ndef f(x, lst=[]):\n    lst.append(x*x)\n    return lst\nprint(f(2))\nprint(f(3))\nprint(f(4, []))\nprint(f(5))\n```\nWhich of the following is the correct output?",
      "options": [
        "```\n[4]\n[9]\n[16]\n[25]\n```",
        "```\n[4]\n[4, 9]\n[16]\n[4, 9, 25]\n```",
        "```\n[4]\n[4, 9]\n[4, 9, 16]\n[4, 9, 25]\n```",
        "```\n[4]\n[9]\n[4, 9, 16]\n[4, 9, 25]\n```"
      ],
      "correctAnswer": "B"
    },
    {
      "id": "mock1-q17",
      "questionNumber": 17,
      "section": "DA",
      "type": "MCQ",
      "marks": 1,
      "negativeMarks": 0.3333333333333333,
      "imageUrl": "/question-pages/mock-1/q-017.jpg",
      "sourcePage": 8,
      "text": "Let $R(A,B,C,D,E)$ be a relational schema with functional dependency set $F = \\{A \\rightarrow BC,\\ C \\rightarrow D,\\ B \\rightarrow E\\}$. The only candidate key of $R$ is:",
      "options": [
        "A",
        "C",
        "AB",
        "BC"
      ],
      "correctAnswer": "A"
    },
    {
      "id": "mock1-q18",
      "questionNumber": 18,
      "section": "DA",
      "type": "MCQ",
      "marks": 1,
      "negativeMarks": 0.3333333333333333,
      "imageUrl": "/question-pages/mock-1/q-018.jpg",
      "sourcePage": 8,
      "text": "A 3-dimensional data cube shows Sales for each combination of (Year, Country, Category). To view Sales for each combination of (Year, Country, Product), where Product is a lower level than Category, which OLAP operation should be performed?",
      "options": [
        "Roll-up",
        "Drill-down",
        "Slice",
        "Dice"
      ],
      "correctAnswer": "B"
    },
    {
      "id": "mock1-q19",
      "questionNumber": 19,
      "section": "DA",
      "type": "MCQ",
      "marks": 1,
      "negativeMarks": 0.3333333333333333,
      "imageUrl": "/question-pages/mock-1/q-019.jpg",
      "sourcePage": 8,
      "text": "Let $M$ be a randomly chosen non-empty subset of $S = \\{1, 2, 3, \\dots, 50\\}$. Which of the following is the probability that the product of all elements of $M$ is even?",
      "options": [
        "$2^{25}(2^{25}-1)/(2^{50}-1)$",
        "$2^{25}/2^{50}$",
        "$2^{25}(2^{25}-1)/2^{50}$",
        "$1/(2^{50}-1)$"
      ],
      "correctAnswer": "A"
    },
    {
      "id": "mock1-q20",
      "questionNumber": 20,
      "section": "DA",
      "type": "MCQ",
      "marks": 1,
      "negativeMarks": 0.3333333333333333,
      "imageUrl": "/question-pages/mock-1/q-020.jpg",
      "sourcePage": 9,
      "text": "Suppose a computer program provides a non-negative integer-valued random solution to $n_1+n_2+n_3=15$. The probability that all of $n_1, n_2, n_3$ are positive is:",
      "options": [
        "$\\binom{12}{2}/\\binom{17}{2}$",
        "$\\binom{14}{2}/\\binom{17}{2}$",
        "$\\binom{14}{3}/\\binom{17}{3}$",
        "$\\binom{12}{1}/\\binom{17}{1}$"
      ],
      "correctAnswer": "B"
    },
    {
      "id": "mock1-q21",
      "questionNumber": 21,
      "section": "DA",
      "type": "MCQ",
      "marks": 1,
      "negativeMarks": 0.3333333333333333,
      "imageUrl": "/question-pages/mock-1/q-021.jpg",
      "sourcePage": 9,
      "text": "Let $M = \\begin{pmatrix}\\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta\\end{pmatrix}$ where $\\theta = \\frac{2\\pi}{7}$. Which of the following equals $M^{2023}$?",
      "options": [
        "$M$",
        "$M^2$",
        "$M^{-1}$",
        "$I_2$"
      ],
      "correctAnswer": "D"
    },
    {
      "id": "mock1-q22",
      "questionNumber": 22,
      "section": "DA",
      "type": "MCQ",
      "marks": 1,
      "negativeMarks": 0.3333333333333333,
      "imageUrl": "/question-pages/mock-1/q-022.jpg",
      "sourcePage": 9,
      "text": "Consider $S_1 = \\{x = (x_1,x_2,x_3,x_4)^T \\in \\mathbb{R}^4 \\mid x^Tx \\le 25\\}$. Let $S_2$ be a subspace of $\\mathbb{R}^4$ with dimension 3. The volume of $S_1 \\cap S_2$ is:",
      "options": [
        "$25\\pi$",
        "$500\\pi/3$",
        "$125\\pi$",
        "$\\frac{4}{3}\\pi \\cdot 25$"
      ],
      "correctAnswer": "B"
    },
    {
      "id": "mock1-q23",
      "questionNumber": 23,
      "section": "DA",
      "type": "MCQ",
      "marks": 1,
      "negativeMarks": 0.3333333333333333,
      "imageUrl": "/question-pages/mock-1/q-023.jpg",
      "sourcePage": 10,
      "text": "Match the Task with the appropriate Algorithm.\n\n| Task | Algorithm |\n|---|---|\n| T1 – Regression | A1 – Isolation Forest |\n| T2 – Dimensionality Reduction | A2 – t-SNE |\n| T3 – Anomaly Detection | A3 – LSTM |\n| T4 – Sequence Modeling | A4 – Ridge Regression |",
      "options": [
        "T1:A4, T2:A2, T3:A1, T4:A3",
        "T1:A2, T2:A4, T3:A3, T4:A1",
        "T1:A4, T2:A1, T3:A2, T4:A3",
        "T1:A3, T2:A2, T3:A1, T4:A4"
      ],
      "correctAnswer": "A"
    },
    {
      "id": "mock1-q24",
      "questionNumber": 24,
      "section": "DA",
      "type": "MCQ",
      "marks": 1,
      "negativeMarks": 0.3333333333333333,
      "imageUrl": "/question-pages/mock-1/q-024.jpg",
      "sourcePage": 10,
      "text": "If sentence $X$ entails sentence $Y$, and $Y$ is FALSE under some interpretation $I$, then under $I$, $X$ must be:",
      "options": [
        "TRUE",
        "FALSE",
        "Either TRUE or FALSE",
        "Cannot be determined"
      ],
      "correctAnswer": "B"
    },
    {
      "id": "mock1-q25",
      "questionNumber": 25,
      "section": "DA",
      "type": "MCQ",
      "marks": 1,
      "negativeMarks": 0.3333333333333333,
      "imageUrl": "/question-pages/mock-1/q-025.jpg",
      "sourcePage": 11,
      "text": "Consider a Binary Search Tree (BST). Which traversal(s), if given alone (without any other information), is/are sufficient to uniquely reconstruct the BST?",
      "options": [
        "In-order alone",
        "Pre-order alone",
        "Post-order alone",
        "Both (B) and (C) individually suffice"
      ],
      "correctAnswer": "D"
    },
    {
      "id": "mock1-q26",
      "questionNumber": 26,
      "section": "DA",
      "type": "MSQ",
      "marks": 1,
      "negativeMarks": 0,
      "imageUrl": "/question-pages/mock-1/q-026.jpg",
      "sourcePage": 11,
      "text": "Consider relations $r(A,B)$ and $s(C,D)$, where $A$ is the primary key of $r$, and $C$ is a foreign key of $s$ referencing $A$. Which of the following operations will **NEVER** violate the foreign key constraint? (choose all that apply)",
      "options": [
        "Inserting records into relation $r$",
        "Deleting records from relation $s$",
        "Deleting records from relation $r$",
        "Inserting records into relation $s$"
      ],
      "correctAnswer": [
        "A",
        "B"
      ]
    },
    {
      "id": "mock1-q27",
      "questionNumber": 27,
      "section": "DA",
      "type": "MCQ",
      "marks": 1,
      "negativeMarks": 0.3333333333333333,
      "imageUrl": "/question-pages/mock-1/q-027.jpg",
      "sourcePage": 11,
      "text": "Let $f(x) = x^3 - 6x^2 + 9x$ defined on $[0,4]$. The function has a local maximum at $x = $ ____",
      "options": [
        "0",
        "1",
        "3",
        "4"
      ],
      "correctAnswer": "B"
    },
    {
      "id": "mock1-q28",
      "questionNumber": 28,
      "section": "DA",
      "type": "MCQ",
      "marks": 1,
      "negativeMarks": 0.3333333333333333,
      "imageUrl": "/question-pages/mock-1/q-028.jpg",
      "sourcePage": 11,
      "text": "Let $Z \\sim Normal(\\mu=0,\\sigma^2=1)$ with pdf $g(z)$, and $W \\sim Uniform(-2,2)$ with pdf $h(w)$. Which of the following is correct?",
      "options": [
        "$g(0) > h(0)$",
        "$g(0) < h(0)$",
        "$g(0) = h(0)$",
        "Cannot be determined"
      ],
      "correctAnswer": "A"
    },
    {
      "id": "mock1-q29",
      "questionNumber": 29,
      "section": "DA",
      "type": "NAT",
      "marks": 1,
      "negativeMarks": 0,
      "imageUrl": "/question-pages/mock-1/q-029.jpg",
      "sourcePage": 12,
      "text": "Consider that for a supervised learning task, the objective function being minimized is $f_w(x) = wx$, where $x, w \\in \\mathbb{R}$. SGD with learning rate 0.05 is used. Suppose at the end of iteration $i$, $w = 8.00$. Let $x = 6.00$ be the input for iteration $(i+1)$. The value of $w$ at the end of iteration $(i+1)$ is __________ (Rounded off to two decimal places)",
      "options": null,
      "correctAnswer": {
        "min": 7.7,
        "max": 7.7,
        "display": "7.70 to 7.70"
      }
    },
    {
      "id": "mock1-q30",
      "questionNumber": 30,
      "section": "DA",
      "type": "NAT",
      "marks": 1,
      "negativeMarks": 0,
      "imageUrl": "/question-pages/mock-1/q-030.jpg",
      "sourcePage": 12,
      "text": "Consider a game tree where MAX starts at the root with three strategies: 1, 2, 3. For each, MIN follows with three strategies: 1, 2, 3, and the game ends. Terminal utility values are:\n\nBranch 1 (MIN options 1,2,3): 4, 9, −2\nBranch 2 (MIN options 1,2,3): 3, 7, 10\nBranch 3 (MIN options 1,2,3): −5, 6, 2\n\nBoth players play optimally. At the root, the best strategy for MAX is __________ (Answer in integer)",
      "options": null,
      "correctAnswer": {
        "min": 2,
        "max": 2,
        "display": "2 to 2"
      }
    },
    {
      "id": "mock1-q31",
      "questionNumber": 31,
      "section": "DA",
      "type": "NAT",
      "marks": 1,
      "negativeMarks": 0,
      "imageUrl": "/question-pages/mock-1/q-031.jpg",
      "sourcePage": 12,
      "text": "Let $A$ be a sorted array containing 2000 distinct integers. A recursive binary search (3-way comparison: equal/less/greater) is performed to find element $y$. The maximum number of comparisons if $y$ is not in $A$ is __________ (Answer in integer)",
      "options": null,
      "correctAnswer": {
        "min": 11,
        "max": 11,
        "display": "11 to 11"
      }
    },
    {
      "id": "mock1-q32",
      "questionNumber": 32,
      "section": "DA",
      "type": "NAT",
      "marks": 1,
      "negativeMarks": 0,
      "imageUrl": "/question-pages/mock-1/q-032.jpg",
      "sourcePage": 12,
      "text": "In a relational database, a B+ Tree Index is to be built on a key field. Node size = 8192 bytes, Node Pointer size = 8 bytes, Search Key size = 14 bytes. The maximum number of Node Pointers in a non-leaf node is __________ (Answer in integer)",
      "options": null,
      "correctAnswer": {
        "min": 373,
        "max": 373,
        "display": "373 to 373"
      }
    },
    {
      "id": "mock1-q33",
      "questionNumber": 33,
      "section": "DA",
      "type": "NAT",
      "marks": 1,
      "negativeMarks": 0,
      "imageUrl": "/question-pages/mock-1/q-033.jpg",
      "sourcePage": 13,
      "text": "The number of bijections $f(\\cdot)$ from the set $S=\\{1,2,3,4,5\\}$ to itself such that $f(f(n)) = n$ for all $n \\in S$ is __________ (Answer in integer)",
      "options": null,
      "correctAnswer": {
        "min": 26,
        "max": 26,
        "display": "26 to 26"
      }
    },
    {
      "id": "mock1-q34",
      "questionNumber": 34,
      "section": "DA",
      "type": "NAT",
      "marks": 1,
      "negativeMarks": 0,
      "imageUrl": "/question-pages/mock-1/q-034.jpg",
      "sourcePage": 13,
      "text": "Let $X$ be an exponentially distributed random variable with mean $\\lambda (>0)$. If $P(X>4) = 0.40$, then $P(X>8 \\mid X>4)$ is __________ (Rounded off to two decimal places)",
      "options": null,
      "correctAnswer": {
        "min": 0.4,
        "max": 0.4,
        "display": "0.40 to 0.40"
      }
    },
    {
      "id": "mock1-q35",
      "questionNumber": 35,
      "section": "DA",
      "type": "NAT",
      "marks": 1,
      "negativeMarks": 0,
      "imageUrl": "/question-pages/mock-1/q-035.jpg",
      "sourcePage": 13,
      "text": "The value of $\\displaystyle\\sum_{i=0}^{\\infty}\\sum_{j=0}^{\\infty} 3^{-i}\\,4^{-j}$ is __________ (Answer in integer)",
      "options": null,
      "correctAnswer": {
        "min": 2,
        "max": 2,
        "display": "2 to 2"
      }
    },
    {
      "id": "mock1-q36",
      "questionNumber": 36,
      "section": "DA",
      "type": "MCQ",
      "marks": 2,
      "negativeMarks": 0.6666666666666666,
      "imageUrl": "/question-pages/mock-1/q-036.jpg",
      "sourcePage": 13,
      "text": "Let four points in 2-D space be: P1: [1,2], P2: [4,6], P3: [5,1], P4: [2,3]. Hierarchical Agglomerative Clustering uses Manhattan Distance. Which two points will be merged first?",
      "options": [
        "P1, P2",
        "P2, P3",
        "P3, P4",
        "P1, P4"
      ],
      "correctAnswer": "D"
    },
    {
      "id": "mock1-q37",
      "questionNumber": 37,
      "section": "DA",
      "type": "MCQ",
      "marks": 2,
      "negativeMarks": 0.6666666666666666,
      "imageUrl": "/question-pages/mock-1/q-037.jpg",
      "sourcePage": 13,
      "text": "Which of the following statements is true for Lasso Regression?",
      "options": [
        "The regularizer guards against underfitting on training data.",
        "The regularizer of Lasso Regression uses the $L_2$ norm.",
        "Lasso Regression can drive some coefficients exactly to zero, performing feature selection.",
        "Lasso Regression always has a unique closed-form solution like OLS."
      ],
      "correctAnswer": "C"
    },
    {
      "id": "mock1-q38",
      "questionNumber": 38,
      "section": "DA",
      "type": "MCQ",
      "marks": 2,
      "negativeMarks": 0.6666666666666666,
      "imageUrl": "/question-pages/mock-1/q-038.jpg",
      "sourcePage": 14,
      "text": "Assume a Focused ($C$) person will Achieve ($S$) if the person is also Consistent ($D$), but will not achieve otherwise. Consider the statements:\n(i) $C \\land S \\Leftrightarrow D$\n(ii) $C \\Rightarrow (S \\Leftrightarrow D)$\n(iii) $C \\Leftrightarrow ((D \\Rightarrow S) \\lor \\neg S)$\n\nWhich of the following options is correct?",
      "options": [
        "Both (i) and (ii) are TRUE",
        "Only (ii) is TRUE",
        "Both (ii) and (iii) are TRUE",
        "Only (iii) is TRUE"
      ],
      "correctAnswer": "B"
    },
    {
      "id": "mock1-q39",
      "questionNumber": 39,
      "section": "DA",
      "type": "MCQ",
      "marks": 2,
      "negativeMarks": 0.6666666666666666,
      "imageUrl": "/question-pages/mock-1/q-039.jpg",
      "sourcePage": 14,
      "text": "A recursive function in Python is given.\n```python\ndef mystery(n):\n    if n <= 0:\n        return 1\n    else:\n        return mystery(n-1) + mystery(n-2)\n```\nConsider the function call `mystery(5)`. The total number of function calls (stack activations), including the initial call, is:",
      "options": [
        "17",
        "21",
        "25",
        "29"
      ],
      "correctAnswer": "C"
    },
    {
      "id": "mock1-q40",
      "questionNumber": 40,
      "section": "DA",
      "type": "MCQ",
      "marks": 2,
      "negativeMarks": 0.6666666666666666,
      "imageUrl": "/question-pages/mock-1/q-040.jpg",
      "sourcePage": 15,
      "text": "Let $G = (V,E)$ be a directed graph (may contain cycles, no self-loops, not necessarily strongly connected). Let $G^R$ be the graph with all edges of $G$ reversed. Which of the following statements must **always** be true, regardless of the structure of $G$?",
      "options": [
        "If $u$ is reachable in DFS of $G$ from $v$, then $u$ is also reachable in BFS of $G^R$ from $v$.",
        "In $G^R$, DFS from $v$ visits the same set of vertices as BFS from $v$ in $G$.",
        "The order of vertices visited in DFS of $G^R$ from $v$ is the reverse of the order visited in BFS of $G$ from $v$.",
        "If $u$ is reachable in BFS of $G$ from $v$, then $v$ is also reachable in DFS of $G^R$ from $u$."
      ],
      "correctAnswer": "D"
    },
    {
      "id": "mock1-q41",
      "questionNumber": 41,
      "section": "DA",
      "type": "MCQ",
      "marks": 2,
      "negativeMarks": 0.6666666666666666,
      "imageUrl": "/question-pages/mock-1/q-041.jpg",
      "sourcePage": 15,
      "text": "In a B+ Tree where each leaf node holds a maximum of 5 key values, what is the minimum number of key values in a non-root leaf node (to satisfy the at-least-half-full condition)?",
      "options": [
        "1",
        "2",
        "3",
        "4"
      ],
      "correctAnswer": "C"
    },
    {
      "id": "mock1-q42",
      "questionNumber": 42,
      "section": "DA",
      "type": "MCQ",
      "marks": 2,
      "negativeMarks": 0.6666666666666666,
      "imageUrl": "/question-pages/mock-1/q-042.jpg",
      "sourcePage": 16,
      "text": "Consider relations $X(P,Q,R)$, $Y(P,Q,S)$, and $Z(P,T)$:\n\n$X$: (P1,Q1,R1), (P2,Q2,R2), (P3,Q1,R3)\n$Y$: (P1,Q1,5), (P1,Q2,8), (P2,Q1,2), (P3,Q1,9)\n$Z$: (P1,T1), (P2,T2), (P3,T3)\n\nConsider the relational algebra expression\n$$\\Pi_{PRS}\\big[(\\sigma_{Q=Q1}[X \\Join Y]) \\Join (\\sigma_{S>3}[Y \\Join Z])\\big]$$\n\nWhich of the following is the correct output?",
      "options": [
        "One row (P1, R1, 5)",
        "Two rows (P1, R1, 5) and (P3, R3, 9)",
        "Zero rows",
        "Three rows (P1, R1, 5), (P3, R3, 9), (P2, R2, 2)"
      ],
      "correctAnswer": "B"
    },
    {
      "id": "mock1-q43",
      "questionNumber": 43,
      "section": "DA",
      "type": "MCQ",
      "marks": 2,
      "negativeMarks": 0.6666666666666666,
      "imageUrl": "/question-pages/mock-1/q-043.jpg",
      "sourcePage": 16,
      "text": "Consider concept hierarchies: Year→Month→Day, Country→State→City, Category→Type→Item (each with 3 levels). The total number of possible data cuboids from these hierarchies is:",
      "options": [
        "$4^3$",
        "$3^3$",
        "$3!$",
        "$4!$"
      ],
      "correctAnswer": "A"
    },
    {
      "id": "mock1-q44",
      "questionNumber": 44,
      "section": "DA",
      "type": "MCQ",
      "marks": 2,
      "negativeMarks": 0.6666666666666666,
      "imageUrl": "/question-pages/mock-1/q-044.jpg",
      "sourcePage": 16,
      "text": "Let $X$ and $Y$ be independent random variables. $X \\sim Bernoulli(p=0.4)$ and $Y \\sim Normal(\\mu=0, \\sigma^2=225)$. The variance of $(3X-1)Y$ is:",
      "options": [
        "225",
        "495",
        "90",
        "45"
      ],
      "correctAnswer": "B"
    },
    {
      "id": "mock1-q45",
      "questionNumber": 45,
      "section": "DA",
      "type": "MCQ",
      "marks": 2,
      "negativeMarks": 0.6666666666666666,
      "imageUrl": "/question-pages/mock-1/q-045.jpg",
      "sourcePage": 17,
      "text": "Let $L = \\displaystyle\\lim_{n\\to\\infty}\\sum_{k=0}^{2n}\\frac{e^{-n}n^k}{k!}$. The value of $L$ is:",
      "options": [
        "0",
        "0.5",
        "1.0",
        "$e^{-1}$"
      ],
      "correctAnswer": "C"
    },
    {
      "id": "mock1-q46",
      "questionNumber": 46,
      "section": "DA",
      "type": "MCQ",
      "marks": 2,
      "negativeMarks": 0.6666666666666666,
      "imageUrl": "/question-pages/mock-1/q-046.jpg",
      "sourcePage": 17,
      "text": "Let $\\gamma_1,\\gamma_2,\\gamma_3$ be the eigenvalues of $\\begin{pmatrix}1 & 0 & 0\\\\0 & \\cos t & \\sin t\\\\0 & -\\sin t & \\cos t\\end{pmatrix}$, $t \\in [-\\pi,\\pi]$. Which option lists all values of $t$ satisfying $\\gamma_1+\\gamma_2+\\gamma_3 = 1+\\sqrt{3}$?",
      "options": [
        "$\\{\\pi/6, -\\pi/6\\}$",
        "$\\{\\pi/3, -\\pi/3\\}$",
        "$\\{\\pi/4, -\\pi/4\\}$",
        "$\\{\\pi/6, -\\pi/3\\}$"
      ],
      "correctAnswer": "A"
    },
    {
      "id": "mock1-q47",
      "questionNumber": 47,
      "section": "DA",
      "type": "MSQ",
      "marks": 2,
      "negativeMarks": 0,
      "imageUrl": "/question-pages/mock-1/q-047.jpg",
      "sourcePage": 17,
      "text": "25 emails from Sender X and 15 emails from Sender Y were mixed. A classifier predicted the sender of each. Of X's emails, 5 were classified as Y. Of Y's emails, 3 were classified as X. Which of the following statements is/are true?",
      "options": [
        "Accuracy of the classifier is 4/5.",
        "Precision of Class X is higher than Precision of Class Y.",
        "Recall of Class X is higher than Recall of Class Y.",
        "Accuracy of the classifier is 33/40."
      ],
      "correctAnswer": [
        "A",
        "B"
      ]
    },
    {
      "id": "mock1-q48",
      "questionNumber": 48,
      "section": "DA",
      "type": "MSQ",
      "marks": 2,
      "negativeMarks": 0,
      "imageUrl": "/question-pages/mock-1/q-048.jpg",
      "sourcePage": 18,
      "text": "Let $P(x)$ be a predicate. Which of the following statements is/are **NOT** valid in first-order logic?",
      "options": [
        "$\\exists x\\ P(x) \\Rightarrow \\forall x\\ P(x)$",
        "$\\forall x\\ P(x) \\Rightarrow \\exists x\\ P(x)$",
        "$\\exists x\\ P(x) \\Leftrightarrow \\forall x\\ P(x)$",
        "$\\exists x\\ \\neg P(x) \\Rightarrow \\forall x\\ \\neg P(x)$"
      ],
      "correctAnswer": [
        "A",
        "C",
        "D"
      ]
    },
    {
      "id": "mock1-q49",
      "questionNumber": 49,
      "section": "DA",
      "type": "MSQ",
      "marks": 2,
      "negativeMarks": 0,
      "imageUrl": "/question-pages/mock-1/q-049.jpg",
      "sourcePage": 18,
      "text": "Consider sorting $Q = [2, 1, 4, 3, 6, 5]$ in ascending order. Let N1 = total comparisons by (naive, no early-exit) Bubble Sort, N2 = total comparisons by Insertion Sort. Which of the following is/are correct?",
      "options": [
        "N1 = 10, N2 = 5",
        "N1 > N2",
        "Insertion Sort on Q performs exactly 3 shifts",
        "Both Bubble Sort and Insertion Sort on Q will make at least one unnecessary comparison"
      ],
      "correctAnswer": [
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "mock1-q50",
      "questionNumber": 50,
      "section": "DA",
      "type": "MSQ",
      "marks": 2,
      "negativeMarks": 0,
      "imageUrl": "/question-pages/mock-1/q-050.jpg",
      "sourcePage": 18,
      "text": "Consider the given Python program.\n```python\ndef outer():\n    y = []\n    def inner(v):\n        y.append(v*2)\n        return y\n    return inner\ng1 = outer()\ng2 = outer()\nprint(g1(5))    # Line P\nprint(g2(10))   # Line Q\nprint(g1(15))   # Line R\nprint(g2(20))   # Line S\n```\nWhich of the following is/are correct?",
      "options": [
        "g1 and g2 share the same list y",
        "Output of Line Q is [20]",
        "Output of Line R is [10, 30]",
        "Output of Line S is [20, 40]"
      ],
      "correctAnswer": [
        "B",
        "C",
        "D"
      ]
    },
    {
      "id": "mock1-q51",
      "questionNumber": 51,
      "section": "DA",
      "type": "MSQ",
      "marks": 2,
      "negativeMarks": 0,
      "imageUrl": "/question-pages/mock-1/q-051.jpg",
      "sourcePage": 19,
      "text": "Consider table `Student(RollNo, Section)`, `RollNo` is primary key, `Section` is NOT NULL. We want `SectionSize` for each student (number of students sharing their section). Which of the following queries is/are correct?",
      "options": [
        "```sql\nSELECT S.RollNo, T.SectionSize\nFROM Student AS S, (SELECT Section, COUNT(*) AS SectionSize\n                     FROM Student GROUP BY Section) AS T\nWHERE S.Section = T.Section\n```",
        "```sql\nSELECT RollNo, COUNT(Section) AS SectionSize\nFROM Student\nGROUP BY RollNo\n```",
        "```sql\nSELECT S1.RollNo, COUNT(S2.RollNo) AS SectionSize\nFROM Student AS S1, Student AS S2\nWHERE S1.Section = S2.Section\nGROUP BY S1.RollNo\n```",
        "```sql\nSELECT RollNo, (SELECT COUNT(*) FROM Student) AS SectionSize\nFROM Student\n```"
      ],
      "correctAnswer": [
        "A",
        "C"
      ]
    },
    {
      "id": "mock1-q52",
      "questionNumber": 52,
      "section": "DA",
      "type": "MSQ",
      "marks": 2,
      "negativeMarks": 0,
      "imageUrl": "/question-pages/mock-1/q-052.jpg",
      "sourcePage": 20,
      "text": "Let $M = I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T$, where $\\mathbf{1}=(1,\\dots,1)^T \\in \\mathbb{R}^n$. Which of the following is/are correct?",
      "options": [
        "$M^T = M$",
        "$M^2 = M$",
        "$Trace(M) = n-1$",
        "$M$ is invertible"
      ],
      "correctAnswer": [
        "A",
        "B",
        "C"
      ]
    },
    {
      "id": "mock1-q53",
      "questionNumber": 53,
      "section": "DA",
      "type": "MSQ",
      "marks": 2,
      "negativeMarks": 0,
      "imageUrl": "/question-pages/mock-1/q-053.jpg",
      "sourcePage": 20,
      "text": "Let $X_1,\\dots,X_n$ be i.i.d. $Normal(0,4)$. Define $\\bar{X} = \\frac{1}{n}\\sum X_i$. Which of the following is/are correct?",
      "options": [
        "$\\sum_{i=1}^n (X_i/2)^2$ follows Chi-square with $n$ degrees of freedom.",
        "$\\sum_{i=1}^n (X_i-\\bar{X})^2/4$ follows Chi-square with $(n-1)$ degrees of freedom.",
        "$(X_1^2+X_n^2)/4$ follows Chi-square distribution with 3 degrees of freedom.",
        "$(\\sqrt{n}\\,\\bar{X}/2)^2$ follows Chi-square distribution with 1 degree of freedom."
      ],
      "correctAnswer": [
        "A",
        "B",
        "D"
      ]
    },
    {
      "id": "mock1-q54",
      "questionNumber": 54,
      "section": "DA",
      "type": "MSQ",
      "marks": 2,
      "negativeMarks": 0,
      "imageUrl": "/question-pages/mock-1/q-054.jpg",
      "sourcePage": 21,
      "text": "Let $X$ be a discrete-valued random variable with CDF $F(x)$. Which of the following is/are correct?",
      "options": [
        "$F(x)$ is always a positive function.",
        "$F(x)$ is a non-decreasing function.",
        "$F(x)$ has jump discontinuities.",
        "$F(x)$ is a left-continuous function."
      ],
      "correctAnswer": [
        "B",
        "C"
      ]
    },
    {
      "id": "mock1-q55",
      "questionNumber": 55,
      "section": "DA",
      "type": "NAT",
      "marks": 2,
      "negativeMarks": 0,
      "imageUrl": "/question-pages/mock-1/q-055.jpg",
      "sourcePage": 21,
      "text": "Linear Ridge Regression learns $y_{pred} = w^Tx$, $w,x \\in \\mathbb{R}^2$, using Mean Absolute Error (MAE), with regularizer weight 0.5. At an intermediate step, $w = [2.00, -1.00]^T$. For input $x = [3.00, 1.00]^T$, let $y_{true} = x_1 + x_2$. The value of the overall regularized loss function for this instance is __________ (Rounded off to two decimal places)",
      "options": null,
      "correctAnswer": {
        "min": 3.5,
        "max": 3.5,
        "display": "3.50 to 3.50"
      }
    },
    {
      "id": "mock1-q56",
      "questionNumber": 56,
      "section": "DA",
      "type": "NAT",
      "marks": 2,
      "negativeMarks": 0,
      "imageUrl": "/question-pages/mock-1/q-056.jpg",
      "sourcePage": 21,
      "text": "A fully-connected feed-forward MLP has 20 neurons in the input layer, two hidden layers with 6 and 4 neurons respectively, and an output layer with 2 neurons. Assume biases are used in all layers except the input layer. The number of learnable parameters is __________ (Answer in integer)",
      "options": null,
      "correctAnswer": {
        "min": 164,
        "max": 164,
        "display": "164 to 164"
      }
    },
    {
      "id": "mock1-q57",
      "questionNumber": 57,
      "section": "DA",
      "type": "NAT",
      "marks": 2,
      "negativeMarks": 0,
      "imageUrl": "/question-pages/mock-1/q-057.jpg",
      "sourcePage": 22,
      "text": "A test for disease D has sensitivity 90% and specificity 85%. Disease prevalence in the population is 20%. If a person tests positive, the probability that they actually have the disease is __________ (Rounded off to two decimal places)",
      "options": null,
      "correctAnswer": {
        "min": 0.6,
        "max": 0.6,
        "display": "0.60 to 0.60"
      }
    },
    {
      "id": "mock1-q58",
      "questionNumber": 58,
      "section": "DA",
      "type": "NAT",
      "marks": 2,
      "negativeMarks": 0,
      "imageUrl": "/question-pages/mock-1/q-058.jpg",
      "sourcePage": 22,
      "text": "Consider the given Python program.\n```python\ndef fun(L, i=0):\n    if i >= len(L)-1:\n        return 0\n    if L[i] > L[i+1]:\n        L[i+1], L[i] = L[i], L[i+1]\n        return 1+fun(L, i+1)\n    else:\n        return fun(L, i+1)\n\ndata = [4, 1, 3, 5, 2]\ncount = 0\nfor _ in range(len(data)):\n    count += fun(data)\nprint(count)\n```\nThe output of the program is __________ (Answer in integer)",
      "options": null,
      "correctAnswer": {
        "min": 5,
        "max": 5,
        "display": "5 to 5"
      }
    },
    {
      "id": "mock1-q59",
      "questionNumber": 59,
      "section": "DA",
      "type": "NAT",
      "marks": 2,
      "negativeMarks": 0,
      "imageUrl": "/question-pages/mock-1/q-059.jpg",
      "sourcePage": 22,
      "text": "Let relations $X(P,Q,R)$ and $Y(P,S)$ be:\n\n$X$: (P1,Q1,R1), (P2,Q2,R2), (P3,Q3,R3)\n$Y$: (P1,20), (P1,25), (P2,30), (P3,5)\n\nConsider the tuple relational calculus expression:\n$$\\{t \\mid t \\in X \\land \\exists z \\in X (t[P]=z[P]) \\land \\exists m \\in Y (m[P]=t[P] \\land m[S]>15)\\}$$\n\nThe number of tuples returned is __________ (Answer in integer)",
      "options": null,
      "correctAnswer": {
        "min": 2,
        "max": 2,
        "display": "2 to 2"
      }
    },
    {
      "id": "mock1-q60",
      "questionNumber": 60,
      "section": "DA",
      "type": "NAT",
      "marks": 2,
      "negativeMarks": 0,
      "imageUrl": "/question-pages/mock-1/q-060.jpg",
      "sourcePage": 23,
      "text": "Let `Account` be a relation:\n\n| AccNo | Balance |\n|---|---|\n| A1 | 3000 |\n| A2 | 3000 |\n| A3 | 7000 |\n| A4 | 12000 |\n| A5 | 20000 |\n| A6 | 20000 |\n\n```sql\nSELECT AccNo FROM Account AS A\nWHERE (SELECT COUNT(*) FROM Account AS B WHERE A.Balance < B.Balance)\n      >= (SELECT COUNT(*) FROM Account AS C WHERE A.Balance > C.Balance)\n```\nThe number of rows returned by this query is __________ (Answer in integer)",
      "options": null,
      "correctAnswer": {
        "min": 3,
        "max": 3,
        "display": "3 to 3"
      }
    },
    {
      "id": "mock1-q61",
      "questionNumber": 61,
      "section": "DA",
      "type": "NAT",
      "marks": 2,
      "negativeMarks": 0,
      "imageUrl": "/question-pages/mock-1/q-061.jpg",
      "sourcePage": 24,
      "text": "Consider an ER model with entities $E1(A_{11},A_{12},A_{13},A_{14})$ and $E2(A_{21},A_{22},A_{23})$. Let $A_{13}$ be a multi-valued attribute. $A_{11}$ and $A_{21}$ are the primary keys of E1 and E2 respectively. Let R12 be a **one-to-many** relationship (E1 side many, E2 side one), with total participation of E1 and partial participation of E2. The minimum number of relations required to convert the ER model into a relational model (each relation in 3NF) is __________ (Answer in integer)",
      "options": null,
      "correctAnswer": {
        "min": 3,
        "max": 3,
        "display": "3 to 3"
      }
    },
    {
      "id": "mock1-q62",
      "questionNumber": 62,
      "section": "DA",
      "type": "NAT",
      "marks": 2,
      "negativeMarks": 0,
      "imageUrl": "/question-pages/mock-1/q-062.jpg",
      "sourcePage": 24,
      "text": "For a dataset $\\{x_1,\\dots,x_n\\}$, $n=50$, it is known that\n$$\\frac{1}{1000}\\sum_{i=1}^n\\sum_{j=1}^n (x_i-x_j)^2 = 49$$\nLet $\\bar{x} = \\frac{1}{n}\\sum_{i=1}^n x_i$. The value of $\\frac{1}{49}\\sum_{i=1}^n (x_i-\\bar{x})^2$ is __________ (Answer in integer)",
      "options": null,
      "correctAnswer": {
        "min": 10,
        "max": 10,
        "display": "10 to 10"
      }
    },
    {
      "id": "mock1-q63",
      "questionNumber": 63,
      "section": "DA",
      "type": "NAT",
      "marks": 2,
      "negativeMarks": 0,
      "imageUrl": "/question-pages/mock-1/q-063.jpg",
      "sourcePage": 24,
      "text": "Let $X \\sim Uniform(-2,2)$. The conditional distribution of $Y$ given $X=x$ is $Uniform(x^2-0.5,\\ x^2+0.5)$. The value of $correlation(X,Y)$ is __________ (Answer in integer)",
      "options": null,
      "correctAnswer": {
        "min": 0,
        "max": 0,
        "display": "0 to 0"
      }
    },
    {
      "id": "mock1-q64",
      "questionNumber": 64,
      "section": "DA",
      "type": "NAT",
      "marks": 2,
      "negativeMarks": 0,
      "imageUrl": "/question-pages/mock-1/q-064.jpg",
      "sourcePage": 24,
      "text": "Let $A_{4\\times 4}$ be a matrix such that each element follows $Bernoulli(p=0.5)$ independently. The probability that the row-sum of the first row and the column-sum of the second column are both equal to 2 is __________ (Rounded off to two decimal places)",
      "options": null,
      "correctAnswer": {
        "min": 0.14,
        "max": 0.14,
        "display": "0.14 to 0.14"
      }
    },
    {
      "id": "mock1-q65",
      "questionNumber": 65,
      "section": "DA",
      "type": "NAT",
      "marks": 2,
      "negativeMarks": 0,
      "imageUrl": "/question-pages/mock-1/q-065.jpg",
      "sourcePage": 25,
      "text": "Let $A = \\big(I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T\\big)$, where $\\mathbf{1}=(1,\\dots,1)^T \\in \\mathbb{R}^n$. The value of $\\max_{S} x^TAx$, where $S=\\{x \\in \\mathbb{R}^n \\mid x^Tx=1\\}$, is __________ (Answer in integer)",
      "options": null,
      "correctAnswer": {
        "min": 1,
        "max": 1,
        "display": "1 to 1"
      }
    }
  ]
},
  2028: {
  "year": 2028,
  "title": "Machine Learning (ML) Practice Test",
  "description": "Topic-wise 27-Question Machine Learning Practice Test",
  "durationMinutes": 90,
  "questions": [
    {
      "id": "ml-q1",
      "questionNumber": 1,
      "section": "DA",
      "type": "MSQ",
      "marks": 1,
      "negativeMarks": 0,
      "imageUrl": "",
      "sourcePage": 1,
      "text": "Which of the following options is/are correct about train, test and true error for a model without any regularization?",
      "options": [
        "Test error is $\\ge$ Train error",
        "True error $\\ge$ Test error",
        "Test error $\\ge$ True error",
        "True error $\\ge$ Train error"
      ],
      "correctAnswer": [
        "A",
        "D"
      ],
      "explanation": "Without regularization, model training focuses purely on empirical risk minimization, leading to potential overfitting. Therefore, test error >= train error and true error >= train error."
    },
    {
      "id": "ml-q2",
      "questionNumber": 2,
      "section": "DA",
      "type": "MSQ",
      "marks": 1,
      "negativeMarks": 0,
      "imageUrl": "",
      "sourcePage": 1,
      "text": "Let a logistic regression model is learned on a dataset with threshold probability for being labeled as positive class is 0.5. Then, which of the following options is/are correct?",
      "options": [
        "If the threshold value increases, the True Positive Rate (TPR) increases.",
        "If the threshold value increases, the True Positive Rate (TPR) decreases.",
        "If the threshold value increases, the False Positive Rate (FPR) increases.",
        "If the threshold value increases, the False Positive Rate (FPR) decreases."
      ],
      "correctAnswer": [
        "B",
        "D"
      ],
      "explanation": "Increasing the decision threshold makes the model more conservative in predicting the positive class. This decreases both the True Positive Rate (TPR) and the False Positive Rate (FPR)."
    },
    {
      "id": "ml-q3",
      "questionNumber": 3,
      "section": "DA",
      "type": "MCQ",
      "marks": 1,
      "negativeMarks": 0.3333333333333333,
      "imageUrl": "",
      "sourcePage": 1,
      "text": "Consider a ROC curve, plotted for a classifier for different values of threshold, as shown with points A, B, C, D, E, F along the curve.",
      "options": [
        "Point A has lower sensitivity than Point B.",
        "Point B and C have same specificity.",
        "Point D and E have same specificity.",
        "Point E and F have same sensitivity."
      ],
      "correctAnswer": "A",
      "explanation": "Sensitivity corresponds to TPR on the Y-axis of an ROC curve. Point A lies closer to the origin along the curve than Point B, giving it lower sensitivity."
    },
    {
      "id": "ml-q4",
      "questionNumber": 4,
      "section": "DA",
      "type": "MCQ",
      "marks": 1,
      "negativeMarks": 0.3333333333333333,
      "imageUrl": "",
      "sourcePage": 1,
      "text": "Consider a linear regression dataset as \\{(x_1, y_1), (x_2, y_2), ..., (x_n, y_n)\\}: where $y_i = f(x_i) + \\varepsilon \\quad \\forall i$ and $\\varepsilon \\sim N(0, 1)$. If a classifier $\\hat{f}(x)$ is obtained by a machine learning algorithm trained on $m$ ($< n$) datapoints if test error, considering points from $m + 1$ to $n$ is 1.25, then what is true error in finding the function $f(x)$?",
      "options": [
        "11.5",
        "12.5",
        "13.5",
        "Insufficient Data"
      ],
      "correctAnswer": "D",
      "explanation": "Test Error = True Error + Irreducible Error Variance (σ²). Given Test Error = 1.25 and noise variance σ² = 1, True Error = 1.25 - 1 = 0.25. Since 0.25 is not listed among options A, B, or C, the correct option is 'Insufficient Data'."
    },
    {
      "id": "ml-q5",
      "questionNumber": 5,
      "section": "DA",
      "type": "MSQ",
      "marks": 1,
      "negativeMarks": 0,
      "imageUrl": "",
      "sourcePage": 1,
      "text": "Which of the following options is/are correct about True Positive Rate (TPR)?",
      "options": [
        "If false Negative increases, then TPR increases.",
        "If false Negative increases, then TPR decreases.",
        "If True positive increases, then TPR increases.",
        "If True positive increases, then TPR decreases."
      ],
      "correctAnswer": [
        "B",
        "C"
      ],
      "explanation": "TPR = TP / (TP + FN). An increase in FN increases the denominator, decreasing TPR. An increase in TP increases TPR."
    },
    {
      "id": "ml-q6",
      "questionNumber": 6,
      "section": "DA",
      "type": "MSQ",
      "marks": 1,
      "negativeMarks": 0,
      "imageUrl": "",
      "sourcePage": 1,
      "text": "Which of the following options is/are correct about False Positive Rate (FPR)?",
      "options": [
        "If false positive increases, then FPR increases.",
        "If false positive increases, then FPR decreases.",
        "If True Negative increases, then FPR increases.",
        "If True Negative increases, then FPR decreases."
      ],
      "correctAnswer": [
        "A",
        "D"
      ],
      "explanation": "FPR = FP / (FP + TN). An increase in FP increases FPR. An increase in TN increases the denominator, decreasing FPR."
    },
    {
      "id": "ml-q7",
      "questionNumber": 7,
      "section": "DA",
      "type": "NAT",
      "marks": 1,
      "negativeMarks": 0,
      "imageUrl": "",
      "sourcePage": 1,
      "text": "Consider a dataset of 100 data-points, where 60 datapoints has positive label and 40 datapoints has negative label. Then what is the sum of True Positive Rate (TPR) and false positive rate (FPR) for K-NN classifier with K = 100?",
      "options": null,
      "correctAnswer": {
        "min": 2,
        "max": 2,
        "display": "2"
      },
      "explanation": "For K = 100, the neighbor set for every point includes the entire dataset (60 positive, 40 negative). Since positive is the majority, all points are predicted positive. Thus TP = 60, FN = 0 (TPR = 1.0) and FP = 40, TN = 0 (FPR = 1.0). TPR + FPR = 1.0 + 1.0 = 2."
    },
    {
      "id": "ml-q8",
      "questionNumber": 8,
      "section": "DA",
      "type": "MSQ",
      "marks": 1,
      "negativeMarks": 0,
      "imageUrl": "",
      "sourcePage": 1,
      "text": "Which of the following options is/are always correct by precision?",
      "options": [
        "If false positive increases, then precision increases for positive class.",
        "If false positive increases, then precision decreases for positive class.",
        "If True positive increases, then precision increases for positive class.",
        "If True positive increases, then precision decreases for positive class."
      ],
      "correctAnswer": [
        "B",
        "C"
      ],
      "explanation": "Precision = TP / (TP + FP). An increase in FP decreases precision, whereas an increase in TP increases precision."
    },
    {
      "id": "ml-q9",
      "questionNumber": 9,
      "section": "DA",
      "type": "MSQ",
      "marks": 1,
      "negativeMarks": 0,
      "imageUrl": "",
      "sourcePage": 1,
      "text": "Which of the following statement is/are correct for recall?",
      "options": [
        "If false Negative increases, then recall increases for positive class.",
        "If false Negative increases, then recall decreases for positive class.",
        "If True positive increases, then recall increases for positive class.",
        "If True positive increases, then recall decreases for positive class."
      ],
      "correctAnswer": [
        "B",
        "C"
      ],
      "explanation": "Recall = TP / (TP + FN). An increase in FN decreases recall, whereas an increase in TP increases recall."
    },
    {
      "id": "ml-q10",
      "questionNumber": 10,
      "section": "DA",
      "type": "MCQ",
      "marks": 1,
      "negativeMarks": 0.3333333333333333,
      "imageUrl": "",
      "sourcePage": 1,
      "text": "Which of the following options is/are correct about F1-score?",
      "options": [
        "As True positive increases, F1-score increases.",
        "As True positive increases, F1-score decreases.",
        "As True Negative increases, F1-score increases.",
        "As True Negative increases, F1-score decreases."
      ],
      "correctAnswer": "A",
      "explanation": "F1-score = 2*TP / (2*TP + FP + FN). Increasing TP monotonically increases the F1-score. True Negatives (TN) do not enter the F1 calculation."
    },
    {
      "id": "ml-q11",
      "questionNumber": 11,
      "section": "DA",
      "type": "NAT",
      "marks": 1,
      "negativeMarks": 0,
      "imageUrl": "",
      "sourcePage": 1,
      "text": "Consider the true label vector for a dataset $y$ as $[1, 0, 1, 1, 0, 1]$ and predicted label vector $\\hat{y}$ as $[1, 1, 1, 0, 0, 1]$ by some classifier, what is recall + precision of positive (1) class?",
      "options": null,
      "correctAnswer": {
        "min": 1.5,
        "max": 1.5,
        "display": "1.5"
      },
      "explanation": "TP = 3, FP = 1, FN = 1. Recall = 3/(3+1) = 0.75, Precision = 3/(3+1) = 0.75. Recall + Precision = 0.75 + 0.75 = 1.5."
    },
    {
      "id": "ml-q12",
      "questionNumber": 12,
      "section": "DA",
      "type": "MSQ",
      "marks": 1,
      "negativeMarks": 0,
      "imageUrl": "",
      "sourcePage": 1,
      "text": "Consider a 2D graph of a dataset where 'x' belongs to positive class and 'o' belongs to negative class along with decision learned by a classifier. Then, which of the following statements is/are correct?",
      "options": [
        "for positive class, recall $\\ge$ precision",
        "for positive class, precision $\\ge$ recall",
        "for negative class, recall $\\ge$ precision",
        "for negative class, precision $\\ge$ recall"
      ],
      "correctAnswer": [
        "A",
        "D"
      ],
      "explanation": "For the positive class, all positive samples are captured (Recall = 1.0) while some negative samples are included (Precision < 1.0), so Recall >= Precision. For the negative class, Precision = 1.0 while Recall < 1.0, so Precision >= Recall."
    },
    {
      "id": "ml-q13",
      "questionNumber": 13,
      "section": "DA",
      "type": "NAT",
      "marks": 1,
      "negativeMarks": 0,
      "imageUrl": "",
      "sourcePage": 1,
      "text": "Consider a dataset as \\{(-2, +1), (-1, -1), (0, +1), (1, +1), (2, -1), (3, +1)\\}. If a K-NN algorithm with K = n (No. of training points) is learned on the above dataset, then what is LOOCV error?",
      "options": null,
      "correctAnswer": {
        "min": 0.33,
        "max": 0.34,
        "display": "0.33 to 0.34"
      },
      "explanation": "With K = 5 training points in each LOOCV fold, the majority class of the remaining 5 points is predicted. Leaving out a positive leaves 3 positive/2 negative (predicted +1, 0 error). Leaving out a negative leaves 4 positive/1 negative (predicted +1, 1 error each). Total errors = 2 out of 6, so LOOCV error = 2/6 ≈ 0.3333."
    },
    {
      "id": "ml-q14",
      "questionNumber": 14,
      "section": "DA",
      "type": "MSQ",
      "marks": 1,
      "negativeMarks": 0,
      "imageUrl": "",
      "sourcePage": 1,
      "text": "Consider a dataset with $2n$ points where $n$ points belong to positive class and other $n$ points belong to negative class. If K-NN algorithm with K = No. of training points is learned on the above dataset, then which of the following is/are correct about LOOCV error and LOOCV accuracy?",
      "options": [
        "The LOOCV accuracy will always be 0%.",
        "The LOOCV accuracy will always be 100%.",
        "The LOOCV error will always be 100%.",
        "The LOOCV error will always be 0%."
      ],
      "correctAnswer": [
        "A",
        "C"
      ],
      "explanation": "In each LOOCV fold of K = 2n-1, leaving out one instance leaves a strict majority of the opposite class (n vs n-1). Every point is misclassified, yielding 0% LOOCV accuracy and 100% LOOCV error."
    },
    {
      "id": "ml-q15",
      "questionNumber": 15,
      "section": "DA",
      "type": "MCQ",
      "marks": 1,
      "negativeMarks": 0.3333333333333333,
      "imageUrl": "",
      "sourcePage": 1,
      "text": "Consider a dataset of a population out which 2% are suffering from a hazardous disease. A clinic have developed a test to find whether a patient is suffering from the disease or not. The clinic calculates accuracy, precision and recall of the test, then on which among these three, the clinic will more rely to conclude whether this test can be adopted to find the disease in patient or not?",
      "options": [
        "Accuracy",
        "Precision",
        "Recall",
        "None of the above"
      ],
      "correctAnswer": "C",
      "explanation": "In rare hazardous disease screening (2% prevalence), false negatives are critical/life-threatening. High Recall ensures almost all true positive cases are identified."
    },
    {
      "id": "ml-q16",
      "questionNumber": 16,
      "section": "DA",
      "type": "NAT",
      "marks": 2,
      "negativeMarks": 0,
      "imageUrl": "",
      "sourcePage": 1,
      "text": "Consider a dataset as \\{([1, 1]^T, +1), ([1, 2]^T, -1), ([2, 2]^T, +1), ([2, 1]^T, -1)\\}. If 1-NN algorithm is learned with Leave-one-out-cross-validation (LOOCV) method, then what is LOOCV error for the above dataset?",
      "options": null,
      "correctAnswer": {
        "min": 1,
        "max": 1,
        "display": "1"
      },
      "explanation": "In a 2D unit square with alternating labels, the 2 nearest neighbors to any corner point are adjacent corners with distance 1, both having the opposite label. Thus 1-NN misclassifies all 4 points in LOOCV, giving an error of 1.0 (100%)."
    },
    {
      "id": "ml-q17",
      "questionNumber": 17,
      "section": "DA",
      "type": "MCQ",
      "marks": 2,
      "negativeMarks": 0.6666666666666666,
      "imageUrl": "",
      "sourcePage": 1,
      "text": "Suppose a hard-margin SVM model is learned on dataset with $n$ ($> 3$) points and if the LOOCV error is found to be zero, then number of support vectors for the model?",
      "options": [
        "2",
        "n - 1",
        "n",
        "None of the above"
      ],
      "correctAnswer": "D",
      "explanation": "An LOOCV error of zero bound (E[error] <= E[SV]/n) guarantees that non-support vectors are correctly classified, but it does not uniquely fix the exact number of support vectors."
    },
    {
      "id": "ml-q18",
      "questionNumber": 18,
      "section": "DA",
      "type": "NAT",
      "marks": 2,
      "negativeMarks": 0,
      "imageUrl": "",
      "sourcePage": 1,
      "text": "If in a hard-margin SVM model, there are 5 support vectors learned on a dataset with 20 data points, then what is the maximum LOOCV error?",
      "options": null,
      "correctAnswer": {
        "min": 0.25,
        "max": 0.25,
        "display": "0.25"
      },
      "explanation": "In hard-margin SVM LOOCV, only support vectors can potentially be misclassified when removed. Maximum LOOCV error = Number of SVs / Total points = 5 / 20 = 0.25."
    },
    {
      "id": "ml-q19",
      "questionNumber": 19,
      "section": "DA",
      "type": "MSQ",
      "marks": 2,
      "negativeMarks": 0,
      "imageUrl": "",
      "sourcePage": 1,
      "text": "Which of the following options is/are correct about the relationship between the Lagrange multiplier $\\mu$ associated with slack variable $\\xi$ and classification of the point in soft-margin SVM model? [C is regularisation parameter]",
      "options": [
        "If $\\mu = C$ the model correctly classify a point with being one of the support vectors.",
        "If $0 < \\mu < C$ the point is correctly classified with being one of the support vectors.",
        "If $\\mu = C$ the model correctly classify the point with not being one of the support vectors.",
        "If $\\mu = 0$ the model misclassify the point with not being one of the support vectors."
      ],
      "correctAnswer": [
        "B",
        "C"
      ],
      "explanation": "Using KKT conditions μ_i + α_i = C and μ_i * ξ_i = 0: if 0 < μ < C, then α > 0 and ξ = 0 (support vector on margin, correctly classified). If μ = C, then α = 0 and ξ = 0 (non-support vector, correctly classified)."
    },
    {
      "id": "ml-q20",
      "questionNumber": 20,
      "section": "DA",
      "type": "NAT",
      "marks": 2,
      "negativeMarks": 0,
      "imageUrl": "",
      "sourcePage": 1,
      "text": "Consider a dataset as \\{([1, 0]^T, +1), ([10, 5]^T, +1), ([10, -5]^T, +1), ([12, 0]^T, +1), ([-10, 0]^T, -1), ([-10, 5]^T, -1), ([-10, -5]^T, -1)\\}. If we use leave one out cross validation on above dataset to optimize hard SVM model, then what is the average misclassified points for this cross validation method?",
      "options": null,
      "correctAnswer": {
        "min": 0,
        "max": 0,
        "display": "0"
      },
      "explanation": "Leaving out any point in LOOCV still leaves support vectors defining the separating boundary, resulting in 0 misclassifications across all folds. The average misclassified points is 0."
    },
    {
      "id": "ml-q21",
      "questionNumber": 21,
      "section": "DA",
      "type": "MSQ",
      "marks": 2,
      "negativeMarks": 0,
      "imageUrl": "",
      "sourcePage": 1,
      "text": "Which of the following option is/are correct about Leave-One-Out cross-validation (LOOCV) method and K-NN algorithm?",
      "options": [
        "for 1-NN algorithm, the LOOCV error is always 0.",
        "for 1-NN algorithm, the LOOCV error can be non-zero.",
        "for K-NN algorithm with K > 1, the LOOCV error is always 0.",
        "for K-NN algorithm with K > 1, the LOOCV error can be non-zero."
      ],
      "correctAnswer": [
        "B",
        "D"
      ],
      "explanation": "LOOCV error can be non-zero for 1-NN as well as for K-NN with K > 1 depending on spatial class distribution."
    },
    {
      "id": "ml-q22",
      "questionNumber": 22,
      "section": "DA",
      "type": "MCQ",
      "marks": 2,
      "negativeMarks": 0.6666666666666666,
      "imageUrl": "",
      "sourcePage": 1,
      "text": "Consider the objective function of Soft-Margin SVM algorithm as $\\min_{w,b} \\frac{1}{2} ||w||^2 + C \\sum_{i=1}^n \\xi_i$ s.t. $(w^T x_i + b)y_i + \\xi_i \\ge 1 \\quad \\forall i, \\xi_i \\ge 0$ where C is regularisation parameter. Then which of the following options is/are correct about the test error and the parameter C?",
      "options": [
        "As C increases, test error increases.",
        "As C decreases, test error increases.",
        "As C increases, test error decreases.",
        "As C decreases, test error decreases."
      ],
      "correctAnswer": "B",
      "explanation": "Decreasing C reduces the penalty on training errors, widening the margin but potentially leading to underfitting, which increases test error."
    },
    {
      "id": "ml-q23",
      "questionNumber": 23,
      "section": "DA",
      "type": "MCQ",
      "marks": 2,
      "negativeMarks": 0.6666666666666666,
      "imageUrl": "",
      "sourcePage": 1,
      "text": "Consider a dataset as \\{([0, 0]^T, +1)_{P_1}, ([2, 0]^T, +1)_{P_2}, ([0, 1]^T, +1)_{P_3}, ([-2, 0]^T, -1)_{P_4}, ([0.5, 0]^T, -1)_{P_5}, ([1, 0]^T, +1)_{P_6}\\}. If a soft-margin SVM model with regularisation parameter C = 6 is learned with Lagrange multiplier associated with slack variables of points $P_1, P_3, P_5$ are 0 and for points $P_2, P_4, P_6$ are 6, 6 and 2, then what is the optimal weight vector $w$ learned by the model? [Ignore the bias term]",
      "options": [
        "[6, 1]",
        "[1, 1]",
        "[6, 6]",
        "[1, 6]"
      ],
      "correctAnswer": "D",
      "explanation": "Using α_i = C - μ_i: α_1=6, α_2=0, α_3=6, α_4=0, α_5=6, α_6=4. Weight vector w = Σ α_i y_i x_i = 6(+1)[0,0]^T + 6(+1)[0,1]^T + 6(-1)[0.5,0]^T + 4(+1)[1,0]^T = [-3+4, 6]^T = [1, 6]^T."
    },
    {
      "id": "ml-q24",
      "questionNumber": 24,
      "section": "DA",
      "type": "MSQ",
      "marks": 2,
      "negativeMarks": 0,
      "imageUrl": "",
      "sourcePage": 1,
      "text": "Which of the following option is/are correct about the relation between Lagrange multiplier $\\alpha$ associated with data-point constraint and Lagrange multiplier $\\mu$ associated with the slack variable associated with data-point? [C is regularisation parameter]",
      "options": [
        "If $\\alpha = 0$ then $\\mu = C$",
        "If $\\alpha = 0$ then $\\mu = 0$",
        "If $0 < \\alpha < C$ then $0 < \\mu < C$",
        "If $\\alpha = C$ then $\\mu = 0$"
      ],
      "correctAnswer": [
        "A",
        "C",
        "D"
      ],
      "explanation": "The dual stationarity constraint for soft-margin SVM gives α + μ = C. Thus, if α=0 then μ=C; if 0<α<C then 0<μ<C; if α=C then μ=0."
    },
    {
      "id": "ml-q25",
      "questionNumber": 25,
      "section": "DA",
      "type": "MCQ",
      "marks": 2,
      "negativeMarks": 0.6666666666666666,
      "imageUrl": "",
      "sourcePage": 1,
      "text": "If the value of $(w^T x + b) y$ is -2 for a point $(x, y)$, then what is the value for slack variable for this point, where $w$ and $b$ are parameters learned by soft-margin SVM?",
      "options": [
        "-2",
        "1",
        "2",
        "3"
      ],
      "correctAnswer": "D",
      "explanation": "The constraint is y_i(w^T x_i + b) >= 1 - ξ_i. Given y(w^T x + b) = -2, ξ = 1 - (-2) = 3."
    },
    {
      "id": "ml-q26",
      "questionNumber": 26,
      "section": "DA",
      "type": "MSQ",
      "marks": 2,
      "negativeMarks": 0,
      "imageUrl": "",
      "sourcePage": 1,
      "text": "Which of the following options is/are correct about the slack variable $\\xi$ for a data-point $(x, y)$ in soft-margin SVM model?",
      "options": [
        "If $0 < \\xi < 1$, the model will correctly predict the class of the data-point.",
        "If $\\xi = 0$, the model will incorrectly predict the class of the data-point.",
        "If $\\xi > 0$, the model will correctly predict the class of the data-point.",
        "If $\\xi > 1$, the model will incorrectly predict the class of the data-point."
      ],
      "correctAnswer": [
        "A",
        "D"
      ],
      "explanation": "If 0 < ξ < 1, y_i(w^T x_i + b) > 0, so the point lies on the correct side of the hyperplane (correctly predicted). If ξ > 1, y_i(w^T x_i + b) < 0, so the point lies on the wrong side (incorrectly predicted)."
    },
    {
      "id": "ml-q27",
      "questionNumber": 27,
      "section": "DA",
      "type": "MSQ",
      "marks": 2,
      "negativeMarks": 0,
      "imageUrl": "",
      "sourcePage": 1,
      "text": "Which of the following options is/are correct about the slack variable $\\xi$ for a data-point $(x, y)$ in soft-margin SVM model, where $w$ and $b$ are the parameters learned by the model?",
      "options": [
        "If $\\xi > 0$, then $(w^T x + b)y < 0$",
        "If $\\xi = 0$, then $(w^T x + b)y = 1$",
        "If $\\xi > 1$, then $(w^T x + b)y < 0$",
        "If $\\xi > 2$, then $(w^T x + b)y < -1$"
      ],
      "correctAnswer": [
        "C",
        "D"
      ],
      "explanation": "Since y(w^T x + b) = 1 - ξ: if ξ > 1, y(w^T x + b) < 0. If ξ > 2, y(w^T x + b) < -1."
    }
  ]
}
};
