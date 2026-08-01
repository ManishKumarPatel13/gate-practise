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
}

export interface Paper {
  year: number;
  title: string;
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
        "correctAnswer": "B"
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
          "B",
          "C"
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
  }
};
