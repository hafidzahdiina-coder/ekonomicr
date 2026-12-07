export type TrackId = 'xi_soshum' | 'x_ekonomi';
export type QuestionType = 'pg' | 'pg_kompleks' | 'benar_salah' | 'isian_singkat';
export type ExamPresetId = 'remedial_xi_soshum' | 'remedial_x_ekonomi';

export type GraphSpec = { kind: 'inequality_xi14' };

export interface StimulusTable {
  headers: string[];
  rows: string[][];
  caption?: string;
}

export interface QuestionStimulus {
  title?: string;
  paragraphs?: string[];
  table?: StimulusTable;
  rules?: string[];
}

export interface QuestionOption {
  id: string; // 'A'..'E'
  text: string;
}

export interface PublicQuestionItem {
  uid: string;
  track: TrackId;
  type: QuestionType;
  selectCount: number; // 1 for PG/BS/Isian, 2..4 for PG Kompleks
  topic: string;
  stimulus?: QuestionStimulus;
  prompt: string;
  options: QuestionOption[];
  unitHint?: string;
  graph?: GraphSpec;
}

export interface TeacherQuestionItem extends PublicQuestionItem {
  pdfNumber: number;
  correctOptionIds: string[];
  acceptedAnswers?: string[];
  rubricNote?: string;
}

export interface ExamPreset {
  id: ExamPresetId;
  title: string;
  subtitle: string;
  badgeText: string;
  accentBg: string;
  accentBorder: string;
  durationMinutes: number;
}

export const EXAM_PRESETS: ExamPreset[] = [
  {
    id: 'remedial_xi_soshum',
    title: 'Remedial Ekonomi Kelas XI Soshum',
    subtitle: 'Paket soal pilihan Remedial Ekonomi Kelas XI Soshum (PG, Benar/Salah & Isian Singkat)',
    badgeText: '15 Soal · 30 Menit',
    accentBg: 'bg-amber-100',
    accentBorder: 'border-amber-300',
    durationMinutes: 30,
  },
  {
    id: 'remedial_x_ekonomi',
    title: 'Remedial Ekonomi Kelas X',
    subtitle: 'Paket soal pilihan Remedial Ekonomi Kelas X (PG, PG Kompleks, Benar/Salah & Isian Singkat)',
    badgeText: '15 Soal · 30 Menit',
    accentBg: 'bg-sky-100',
    accentBorder: 'border-sky-300',
    durationMinutes: 30,
  },
];

export function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
