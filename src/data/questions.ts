import { Question } from '../types';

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
  // Level 1-5 (Easy)
  {
    id: 'm1',
    category: 'Mathematics',
    difficulty: 1,
    text: 'What is the value of 5 + (3 × 2)?',
    options: ['16', '11', '10', '13'],
    correctAnswer: 1
  },
  {
    id: 'p1',
    category: 'Physics',
    difficulty: 2,
    text: 'What is the SI unit of force?',
    options: ['Joule', 'Pascal', 'Newton', 'Watt'],
    correctAnswer: 2
  },
  {
    id: 'c1',
    category: 'Chemistry',
    difficulty: 3,
    text: 'What is the chemical symbol for Gold?',
    options: ['Ag', 'Au', 'Fe', 'Gd'],
    correctAnswer: 1
  },
  {
    id: 'b1',
    category: 'Biology',
    difficulty: 4,
    text: 'Which organ in the human body is responsible for pumping blood?',
    options: ['Lungs', 'Liver', 'Heart', 'Kidney'],
    correctAnswer: 2
  },
  {
    id: 'm2',
    category: 'Mathematics',
    difficulty: 5,
    text: 'What is the square root of 144?',
    options: ['12', '14', '11', '16'],
    correctAnswer: 0
  },
  // Level 6-10
  {
    id: 'p2',
    category: 'Physics',
    difficulty: 6,
    text: 'What is the speed of light in a vacuum?',
    options: ['300,000 km/s', '150,000 km/s', '1,000,000 km/s', '200,000 km/s'],
    correctAnswer: 0
  },
  {
    id: 'c2',
    category: 'Chemistry',
    difficulty: 7,
    text: 'Which gas is most abundant in Earth\'s atmosphere?',
    options: ['Oxygen', 'Carbon Dioxide', 'Nitrogen', 'Argon'],
    correctAnswer: 2
  },
  {
    id: 'b2',
    category: 'Biology',
    difficulty: 8,
    text: 'What is the powerhouse of the cell?',
    options: ['Nucleus', 'Mitochondria', 'Ribosome', 'Vacuole'],
    correctAnswer: 1
  },
  {
    id: 'm3',
    category: 'Mathematics',
    difficulty: 9,
    text: 'What is the value of Pi (π) rounded to two decimal places?',
    options: ['3.12', '3.16', '3.14', '3.18'],
    correctAnswer: 2
  },
  {
    id: 'p3',
    category: 'Physics',
    difficulty: 10,
    text: 'Who is known as the father of modern physics?',
    options: ['Isaac Newton', 'Albert Einstein', 'James Clerk Maxwell', 'Niels Bohr'],
    correctAnswer: 1
  },
  // Level 11-15
  {
    id: 'c3',
    category: 'Chemistry',
    difficulty: 11,
    text: 'What is the pH of pure water?',
    options: ['0', '7', '14', '5'],
    correctAnswer: 1
  },
  {
    id: 'b3',
    category: 'Biology',
    difficulty: 12,
    text: 'How many chromosomes are in a normal human cell?',
    options: ['44', '48', '46', '23'],
    correctAnswer: 2
  },
  {
    id: 'm4',
    category: 'Mathematics',
    difficulty: 13,
    text: 'What is derivative of x² with respect to x?',
    options: ['2x', 'x', '2', 'x²/2'],
    correctAnswer: 0
  },
  {
    id: 'p4',
    category: 'Physics',
    difficulty: 14,
    text: 'Which law states that for every action, there is an equal and opposite reaction?',
    options: ['Newton\'s First Law', 'Newton\'s Second Law', 'Newton\'s Third Law', 'Law of Gravity'],
    correctAnswer: 2
  },
  {
    id: 'c4',
    category: 'Chemistry',
    difficulty: 15,
    text: 'What is the most electronegative element in the periodic table?',
    options: ['Oxygen', 'Chlorine', 'Fluorine', 'Nitrogen'],
    correctAnswer: 2
  },
  // Level 16-20
  {
    id: 'b4',
    category: 'Biology',
    difficulty: 16,
    text: 'What is the primary pigment used in photosynthesis?',
    options: ['Carotene', 'Xanthophyll', 'Chlorophyll', 'Hemoglobin'],
    correctAnswer: 2
  },
  {
    id: 'm5',
    category: 'Mathematics',
    difficulty: 17,
    text: 'In statistics, what is the middle value in a list of numbers sorted in order?',
    options: ['Mean', 'Mode', 'Median', 'Range'],
    correctAnswer: 2
  },
  {
    id: 'p5',
    category: 'Physics',
    difficulty: 18,
    text: 'What type of lens is used to correct nearsightedness (myopia)?',
    options: ['Convex', 'Concave', 'Bifocal', 'Cylindrical'],
    correctAnswer: 1
  },
  {
    id: 'c5',
    category: 'Chemistry',
    difficulty: 19,
    text: 'What is the name of the bond formed by sharing electron pairs?',
    options: ['Ionic bond', 'Hydrogen bond', 'Covalent bond', 'Metallic bond'],
    correctAnswer: 2
  },
  {
    id: 'b5',
    category: 'Biology',
    difficulty: 20,
    text: 'What is the largest bone in the human body?',
    options: ['Skull', 'Humerus', 'Femur', 'Tibia'],
    correctAnswer: 2
  },
  // Level 21-25
  {
    id: 'm6',
    category: 'Mathematics',
    difficulty: 21,
    text: 'What is the sum of the interior angles of a hexagon?',
    options: ['540°', '720°', '900°', '360°'],
    correctAnswer: 1
  },
  {
    id: 'p6',
    category: 'Physics',
    difficulty: 22,
    text: 'What is the first law of thermodynamics?',
    options: ['Entropy always increases', 'Energy cannot be created or destroyed', 'Absolute zero cannot be reached', 'Mass is energy'],
    correctAnswer: 1
  },
  {
    id: 'c6',
    category: 'Chemistry',
    difficulty: 23,
    text: 'Who discovered the element Radium?',
    options: ['Marie Curie', 'Dmitri Mendeleev', 'Antoine Lavoisier', 'John Dalton'],
    correctAnswer: 0
  },
  {
    id: 'b6',
    category: 'Biology',
    difficulty: 24,
    text: 'Which molecule carries the genetic instruction in all living organisms?',
    options: ['RNA', 'Protein', 'DNA', 'ATP'],
    correctAnswer: 2
  },
  {
    id: 'm7',
    category: 'Mathematics',
    difficulty: 25,
    text: 'A triangle with all sides of equal length is called what?',
    options: ['Isosceles', 'Scalene', 'Equilateral', 'Right-angled'],
    correctAnswer: 2
  },
  // Level 26-30
  {
    id: 'p7',
    category: 'Physics',
    difficulty: 26,
    text: 'What principle explains why airplanes fly?',
    options: ['Bernoulli\'s Principle', 'Archimedes\' Principle', 'Pascal\'s Law', 'Ohm\'s Law'],
    correctAnswer: 0
  },
  {
    id: 'c7',
    category: 'Chemistry',
    difficulty: 27,
    text: 'What is the process of converting a liquid directly to a gas at a temperature below its boiling point?',
    options: ['Condensation', 'Sublimation', 'Evaporation', 'Freezing'],
    correctAnswer: 2
  },
  {
    id: 'b7',
    category: 'Biology',
    difficulty: 28,
    text: 'What is the name of the process by which cells divide into two identical daughter cells?',
    options: ['Meiosis', 'Mitosis', 'Osmosis', 'Diffusion'],
    correctAnswer: 1
  },
  {
    id: 'm8',
    category: 'Mathematics',
    difficulty: 29,
    text: 'What is the value of e^0?',
    options: ['0', 'e', 'Infinity', '1'],
    correctAnswer: 3
  },
  {
    id: 'p8',
    category: 'Physics',
    difficulty: 30,
    text: 'What is the half-life of Carbon-14 approximately?',
    options: ['1,000 years', '5,730 years', '10,500 years', '2,400 years'],
    correctAnswer: 1
  }
];
