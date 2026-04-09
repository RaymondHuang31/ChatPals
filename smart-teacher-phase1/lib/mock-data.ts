import { Lesson, ProgressMetric, QuizQuestion, TeacherPersona } from '@/types/data';

export const teacherPersonas: TeacherPersona[] = [
  {
    id: 't1',
    name: 'Mia',
    avatarEmoji: '🧑‍🏫',
    subject: 'english',
    style: 'encouraging',
    description: '擅长英文表达、阅读和口语鼓励式教学。',
  },
  {
    id: 't2',
    name: 'Leo',
    avatarEmoji: '🧠',
    subject: 'math',
    style: 'exam-focused',
    description: '擅长数学拆题与考试技巧。',
  },
  {
    id: 't3',
    name: 'Nova',
    avatarEmoji: '🔬',
    subject: 'science',
    style: 'storytelling',
    description: '善于用故事和案例解释科学概念。',
  },
  {
    id: 't4',
    name: 'Byte',
    avatarEmoji: '💻',
    subject: 'programming',
    style: 'gamified',
    description: '适合用闯关方式学习编程。',
  },
];

export const sampleLessons: Lesson[] = [
  {
    id: 'l1',
    title: 'English Speaking Starter',
    subject: 'english',
    duration: '15 min',
    summary: '学会用 3 句模板进行自我介绍。',
    objective: '完成后能够进行基础英文自我介绍。',
  },
  {
    id: 'l2',
    title: 'Fractions Made Easy',
    subject: 'math',
    duration: '20 min',
    summary: '通过图形理解分数与通分。',
    objective: '完成后能独立完成 5 道分数题。',
  },
  {
    id: 'l3',
    title: 'What Is an Ecosystem?',
    subject: 'science',
    duration: '18 min',
    summary: '认识生态系统中的生产者、消费者和分解者。',
    objective: '能说出生态系统的 3 个核心角色。',
  },
];

export const sampleQuiz: QuizQuestion[] = [
  {
    id: 'q1',
    prompt: 'Which sentence is a proper self-introduction?',
    choices: [
      'I am like play basketball.',
      'My name is Amy and I enjoy reading.',
      'I am good and books.',
      'Hello name me Amy.',
    ],
    correctIndex: 1,
    explanation: '完整自我介绍通常包含姓名和一个兴趣点。',
  },
  {
    id: 'q2',
    prompt: '1/2 + 1/4 equals:',
    choices: ['2/6', '3/4', '1/6', '2/4'],
    correctIndex: 1,
    explanation: '先通分，1/2 = 2/4，因此 2/4 + 1/4 = 3/4。',
  },
  {
    id: 'q3',
    prompt: 'Which is a producer in an ecosystem?',
    choices: ['Rabbit', 'Grass', 'Fungus', 'Tiger'],
    correctIndex: 1,
    explanation: '植物通过光合作用制造养分，因此属于生产者。',
  },
];

export const progressCards: ProgressMetric[] = [
  { label: '本周学习时长', value: '2.5 h' },
  { label: '小测平均分', value: '86 / 100' },
  { label: 'AI 问答次数', value: '12' },
  { label: '当前推荐难度', value: 'Intermediate' },
];
