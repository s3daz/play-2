export type Category = 'Mathematics' | 'Physics' | 'Chemistry' | 'Biology' | 'General';

export interface Question {
  id: string;
  category: Category;
  difficulty: number; // 1 to 30
  text: string;
  options: string[];
  correctAnswer: number; // index 0-3
}

export interface GameState {
  currentLevel: number;
  score: number;
  isGameOver: boolean;
  hasWon: boolean;
  lifelines: {
    fiftyFifty: boolean;
    askAI: boolean;
    phoneAFriend: boolean;
  };
}
