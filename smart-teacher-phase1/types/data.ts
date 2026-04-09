export type UserRole = 'student' | 'teacher';
export type AgeGroup = 'preschool' | 'primary' | 'middle' | 'high' | 'adult';

export type TeacherStyle = 'encouraging' | 'exam-focused' | 'storytelling' | 'gamified';

export type SubjectKey = 'english' | 'math' | 'science' | 'programming';

export type TeacherPersona = {
  id: string;
  name: string;
  avatarEmoji: string;
  subject: SubjectKey;
  style: TeacherStyle;
  description: string;
};

export type Lesson = {
  id: string;
  title: string;
  subject: SubjectKey;
  duration: string;
  summary: string;
  objective: string;
};

export type QuizQuestion = {
  id: string;
  prompt: string;
  choices: string[];
  correctIndex: number;
  explanation: string;
};

export type ProgressMetric = {
  label: string;
  value: string;
};
