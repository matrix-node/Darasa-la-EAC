export interface Course {
  id: string;
  title: string;
  description: string;
  category: 'Usalama' | 'Kazi' | 'Tech' | 'Biashara' | 'Data' | 'Kilimo';
  duration: string;
  image: string;
  progress?: number;
  totalLessons?: number;
  completedLessons?: number;
  color: string;
  icon: string;
}

export interface Achievement {
  id: string;
  title: string;
  icon: string;
  color: string;
  earned: boolean;
}

export interface LessonContent {
  title: string;
  content: string;
  tip: string;
  roast?: string;
}

export interface UserProgress {
  course_id: string;
  lesson_id: number;
  completed: boolean;
  score: number;
}

export interface User {
  id: number;
  name: string;
  email: string;
  created_at?: string;
}
