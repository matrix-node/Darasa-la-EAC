import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAppContext } from '../contexts/AppContext';
import { useAuth } from '../contexts/AuthContext';
import { LessonContent, UserProgress } from '../types';

const Lesson: React.FC = () => {
  const { t, language } = useAppContext();
  const { user, token } = useAuth();
  const { courseId } = useParams<{ courseId: string }>();
  const [currentTopic, setCurrentTopic] = useState(1);
  const [lessonData, setLessonData] = useState<LessonContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState<UserProgress[]>([]);
  const [showRoast, setShowRoast] = useState(false);
  
  const courses = {
    '1': { title: 'Digital Safety for EAC Youth', category: 'Usalama', topics: ['Phishing & Scams', 'Secure Passwords', 'Digital Identity', 'Regional Safety Resources', 'Conclusion'] },
    '2': { title: 'Professional Communication & CV Writing', category: 'Kazi', topics: ['Email Etiquette', 'CV Structure', 'Cover Letters', 'Job Search in EAC', 'Mock Application'] },
    '3': { title: 'Introduction to Web Development', category: 'Tech', topics: ['What is the Web?', 'HTML Basics', 'CSS Styling', 'JavaScript Intro', 'Build a Landing Page'] },
    '4': { title: 'E-commerce for Small Businesses', category: 'Biashara', topics: ['Choosing a Niche', 'Setting up Shop', 'EAC Payment Gateways', 'Logistics in the Region', 'Marketing Your Store'] },
    '5': { title: 'Agri-Tech: Digital Farming Tools', category: 'Kilimo', topics: ['Smart Farming Overview', 'Market Price Apps', 'Weather Prediction Tools', 'Financial Inclusion for Farmers', 'Success Stories'] },
    '6': { title: 'Data Literacy & Analysis', category: 'Data', topics: ['Importance of Data', 'Data Collection', 'Cleaning Data', 'Visualizing Results', 'Data-Driven Decisions'] }
  };

  const course = (courses as any)[courseId || '1'] || courses['1'];

  useEffect(() => {
    fetchLesson();
    if (token) fetchProgress();
  }, [courseId, currentTopic, language]);

  const fetchLesson = async () => {
    setLoading(true);
    try {
      const res = await fetch('http://localhost:4000/api/ai/generate-lesson', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          courseTitle: course.title,
          topic: course.topics[currentTopic - 1],
          language
        })
      });
      const data = await res.json();
      setLessonData(data);
    } catch (err) {
      console.error('Failed to fetch lesson:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchProgress = async () => {
    try {
      const res = await fetch('http://localhost:4000/api/progress', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      setProgress(data.progress || []);
    } catch (err) {
      console.error('Failed to fetch progress:', err);
    }
  };

  const handleNext = async () => {
    if (token) {
      try {
        await fetch('http://localhost:4000/api/progress/update', {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            course_id: courseId,
            lesson_id: currentTopic,
            completed: true,
            score: 100
          })
        });
        fetchProgress();
      } catch (err) {
        console.error('Failed to update progress:', err);
      }
    }

    if (currentTopic < course.topics.length) {
      setCurrentTopic(prev => prev + 1);
      window.scrollTo(0, 0);
    } else {
      setShowRoast(true);
    }
  };

  const isCompleted = (id: number) => {
    return progress.some(p => p.course_id === courseId && p.lesson_id === id && p.completed);
  };

  if (showRoast) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-8">
        <div className="size-24 rounded-full bg-eac-yellow flex items-center justify-center text-white mb-8 animate-bounce">
          <span className="material-symbols-outlined text-5xl">emoji_events</span>
        </div>
        <h2 className="text-4xl font-black mb-4">Course Completed!</h2>
        <div className="bg-surface-light dark:bg-surface-dark p-10 rounded-[3rem] border-2 border-eac-yellow max-w-2xl shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <span className="material-symbols-outlined text-[100px]">format_quote</span>
          </div>
          <p className="text-2xl font-bold italic mb-6">"{lessonData?.roast || "You actually finished? I thought you'd quit by Topic 2. Guess you're not as lazy as you look!"}"</p>
          <p className="text-text-muted">But seriously, good job on finishing <strong>{course.title}</strong>. You're now slightly more dangerous to the status quo.</p>
        </div>
        <Link to="/courses" className="mt-10 h-14 px-10 bg-primary text-white rounded-full font-black flex items-center gap-3 hover:scale-105 transition-transform shadow-xl">
          Back to Catalog <span className="material-symbols-outlined">grid_view</span>
        </Link>
      </div>
    );
  }

  return (
    <div>
      <nav className="flex items-center gap-2 text-sm text-text-muted mb-8 overflow-x-auto whitespace-nowrap pb-2">
        <Link to="/courses" className="hover:text-primary transition-colors">{t('nav.courses')}</Link>
        <span className="material-symbols-outlined text-xs">chevron_right</span>
        <span className="text-text-main dark:text-white font-bold">{course.title}</span>
        <span className="material-symbols-outlined text-xs">chevron_right</span>
        <span className="text-text-muted">{course.topics[currentTopic - 1]}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-24 bg-surface-light dark:bg-surface-dark rounded-[2rem] p-8 border border-gray-100 dark:border-gray-800 shadow-sm">
            <h3 className="font-black text-sm uppercase tracking-widest mb-6 text-primary">{t('lesson.contents')}</h3>
            <ul className="space-y-4">
              {course.topics.map((topic: string, i: number) => (
                <li key={i}>
                  <button 
                    onClick={() => setCurrentTopic(i + 1)}
                    className={`w-full flex items-center gap-3 text-left p-3 rounded-xl transition-all ${currentTopic === i + 1 ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-text-muted hover:bg-gray-50 dark:hover:bg-gray-800'}`}
                  >
                    <span className="material-symbols-outlined text-xl">
                      {isCompleted(i + 1) ? 'check_circle' : currentTopic === i + 1 ? 'play_circle' : 'lock'}
                    </span>
                    <span className="text-sm font-bold">{topic}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <div className="col-span-1 lg:col-span-9">
          {loading ? (
            <div className="flex flex-col items-center justify-center h-96 gap-4">
              <div className="size-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
              <p className="font-bold text-text-muted">AI is generating your lesson...</p>
            </div>
          ) : (
            <>
              <div className="mb-10">
                <div className="flex items-center gap-3 mb-4">
                  <span className="bg-eac-blue/10 text-eac-blue text-[10px] font-black px-3 py-1 rounded-md uppercase tracking-widest">{course.category}</span>
                  <span className="bg-gray-100 dark:bg-gray-800 text-text-muted text-[10px] font-black px-3 py-1 rounded-md uppercase tracking-widest">Topic {currentTopic} of {course.topics.length}</span>
                </div>
                <h1 className="text-3xl md:text-5xl font-black text-text-main dark:text-white mb-6">
                  {lessonData?.title || course.topics[currentTopic - 1]}
                </h1>
              </div>

              <div className="bg-white dark:bg-surface-dark rounded-[2.5rem] border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden">
                <div className="p-8 md:p-12">
                  <div className="prose dark:prose-invert max-w-none text-lg leading-relaxed text-text-main dark:text-gray-200">
                    <div dangerouslySetInnerHTML={{ __html: lessonData?.content.replace(/\n/g, '<br/>') || '' }} />
                    
                    {lessonData?.tip && (
                      <div className="bg-eac-yellow/10 border-l-4 border-eac-yellow p-6 rounded-r-2xl my-10">
                        <h4 className="font-black text-sm uppercase tracking-widest flex items-center gap-2 mb-2">
                          <span className="material-symbols-outlined text-eac-yellow">lightbulb</span>
                          {t('lesson.tip')}
                        </h4>
                        <p className="text-text-main dark:text-gray-300">
                          {lessonData.tip}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="bg-gray-50 dark:bg-black/20 px-8 md:px-12 py-8 border-t border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-6">
                  <Link to="/courses" className="flex items-center gap-2 text-text-muted hover:text-text-main font-bold text-sm">
                    <span className="material-symbols-outlined">arrow_back</span>
                    {t('common.back')}
                  </Link>
                  <button 
                    onClick={handleNext}
                    className="w-full sm:w-auto flex items-center justify-center gap-3 bg-eac-green hover:bg-green-700 text-white font-bold px-10 py-4 rounded-full shadow-xl shadow-green-900/10 transition-all transform hover:scale-105 active:scale-95"
                  >
                    <span>{currentTopic === course.topics.length ? 'Finish Course' : t('lesson.next')}</span>
                    <span className="material-symbols-outlined">arrow_forward</span>
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Lesson;
