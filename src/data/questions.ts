import { Question } from '../types';
import { MATH_PDF_QUESTIONS, BIOLOGY_PDF_QUESTIONS, PHYSICS_PDF_QUESTIONS, CHEMISTRY_PDF_QUESTIONS } from './pdf_questions';

// Prize ladder for 30 levels
export const PRIZES = [
  1000, 2000, 3000, 5000, 10000, // 1-5
  15000, 25000, 40000, 60000, 100000, // 6-10 (Safety point 10)
  150000, 250000, 400000, 600000, 1000000, // 11-15
  2000000, 3500000, 5000000, 7500000, 15000000, // 16-20 (Safety point 20)
  30000000, 50000000, 75000000, 125000000, 250000000, // 21-25
  400000000, 600000000, 800000000, 900000000, 1000000000 // 26-30
];

export const SAFETY_LEVELS = [5, 10, 15, 20, 25, 30];

export const QUESTIONS: Question[] = [
  ...MATH_PDF_QUESTIONS,
  ...BIOLOGY_PDF_QUESTIONS,
  ...PHYSICS_PDF_QUESTIONS,
  ...CHEMISTRY_PDF_QUESTIONS,
  // Remaining categories can be added later
  {
    id: 'g-1',
    category: 'عام',
    difficulty: 1,
    text: 'ما هي عاصمة المملكة العربية السعودية؟',
    options: ['جدة', 'الدمام', 'الرياض', 'مكة المكرمة'],
    correctAnswer: 2
  },
  {
    id: 'g-2',
    category: 'عام',
    difficulty: 2,
    text: 'ما هو أكبر كوكب في المجموعة الشمسية؟',
    options: ['المريخ', 'الأرض', 'المشتري', 'زحل'],
    correctAnswer: 2
  },
  {
    id: 'g-3',
    category: 'عام',
    difficulty: 3,
    text: 'من هو مخترع المصباح الكهربائي؟',
    options: ['ألكسندر جراهام بيل', 'توماس إديسون', 'نيكولا تسلا', 'آينشتاين'],
    correctAnswer: 1
  },
  {
    id: 'g-4',
    category: 'عام',
    difficulty: 4,
    text: 'ما هو الرمز الكيميائي للماء؟',
    options: ['CO2', 'O2', 'H2O', 'NaCl'],
    correctAnswer: 2
  },
  {
    id: 'g-5',
    category: 'عام',
    difficulty: 5,
    text: 'كم عدد قارات العالم؟',
    options: ['5', '6', '7', '8'],
    correctAnswer: 2
  },
  {
    id: 'g-6',
    category: 'عام',
    difficulty: 6,
    text: 'ما هي العملة الرسمية في اليابان؟',
    options: ['الدولار', 'اليورو', 'الين', 'الريال'],
    correctAnswer: 2
  },
  {
    id: 'g-7',
    category: 'عام',
    difficulty: 7,
    text: 'ما هو الحيوان الذي يُلقب بسفينة الصحراء؟',
    options: ['الحصان', 'الجمل', 'الحمار', 'الفيل'],
    correctAnswer: 1
  },
  {
    id: 'g-8',
    category: 'عام',
    difficulty: 8,
    text: 'ما هي اللغة الرسمية في البرازيل؟',
    options: ['الإسبانية', 'الإنجليزية', 'البرتغالية', 'الفرنسية'],
    correctAnswer: 2
  },
  {
    id: 'g-9',
    category: 'عام',
    difficulty: 9,
    text: 'من هو صاحب لقب "عميد الأدب العربي"؟',
    options: ['عباس العقاد', 'نجيب محفوظ', 'طه حسين', 'مصطفى الرافعي'],
    correctAnswer: 2
  },
  {
    id: 'g-10',
    category: 'عام',
    difficulty: 10,
    text: 'ما هو أصغر محيط في العالم؟',
    options: ['المحيط الهادي', 'المحيط الأطلسي', 'المحيط المتجمد الشمالي', 'المحيط الهندي'],
    correctAnswer: 2
  }
];

