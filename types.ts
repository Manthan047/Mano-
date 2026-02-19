
export type Category = 'Tech' | 'Philosophy' | 'Neuroscience' | 'Psychology' | 'AI' | 'Science';

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  authorTitle: string;
  category: Category;
  publishDate: string;
  readTime: string;
  imageUrl: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
}

export interface StepDetails {
  overview: string;
  keyConcepts: string[];
  actionItems: string[];
  resources: string[];
}

export interface LearningStep {
  title: string;
  description: string;
  level: string;
  details: StepDetails;
}

export interface LearningPath {
  category: Category;
  objective: string;
  steps: LearningStep[];
}

export interface Comment {
  id: string;
  author: string;
  avatar: string;
  text: string;
  timestamp: string;
}

export interface ResearchNote {
  id: string;
  author: string;
  avatar: string;
  title: string;
  content: string;
  category: Category;
  likes: number;
  comments: Comment[];
  timestamp: string;
}

export interface ExecutionDetails {
  overview: string;
  principles: string[];
  steps: { title: string; description: string }[];
  risks: string[];
  expertTips: string[];
}

export type View = 'Home' | 'CategoryDetail' | 'ArticleDetail' | 'Auth' | 'Learn' | 'Lab';
