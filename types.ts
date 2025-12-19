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

export interface Certificate {
  id: string;
  title: string;
  date: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  created_at?: string;
}
