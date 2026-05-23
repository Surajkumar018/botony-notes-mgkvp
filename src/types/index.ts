export interface Unit {
  id: number;
  title: string;
  hindiTitle: string;
  topics: Topic[];
  mcqs: MCQ[];
  pyqs: PYQ[];
  shortNotes: ShortNote[];
  longQuestions: LongQuestion[];
  vivaQuestions: string[];
  flashcards: Flashcard[];
  mnemonics: Mnemonic[];
  tables: TableData[];
  keyPoints: string[];
  definitions: Definition[];
  botanicalNames?: BotanicalName[];
}

export interface Topic {
  id: string;
  title: string;
  hindiTitle: string;
  content: string;
  important?: boolean;
}

export interface MCQ {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface PYQ {
  year: string;
  question: string;
  marks: number;
  type: '2mark' | '5mark' | '10mark';
  answer?: string;
}

export interface ShortNote {
  title: string;
  content: string;
}

export interface LongQuestion {
  question: string;
  answer: string;
  marks: number;
}

export interface Flashcard {
  front: string;
  back: string;
}

export interface Mnemonic {
  topic: string;
  trick: string;
  explanation: string;
}

export interface TableData {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface Definition {
  term: string;
  definition: string;
}

export interface BotanicalName {
  commonName: string;
  hindiName: string;
  botanicalName: string;
  family: string;
  partUsed?: string;
  uses?: string;
}
