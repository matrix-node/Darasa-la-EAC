import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAppContext } from '../contexts/AppContext';

const Lesson: React.FC = () => {
  const { t } = useAppContext();
  const { courseId } = useParams<{ courseId: string }>();

  return (
    <div>
      <nav className="flex items-center gap-2 text-sm text-text-muted mb-8 overflow-x-auto whitespace-nowrap pb-2">
        <Link to="/courses" className="hover:text-primary transition-colors">{t('nav.courses')}</Link>
        <span className="material-symbols-outlined text-xs">chevron_right</span>
        <span className="text-text-main dark:text-white font-bold">Course {courseId}</span>
        <span className="material-symbols-outlined text-xs">chevron_right</span>
        <span className="text-text-muted">Introduction</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-24 bg-surface-light dark:bg-surface-dark rounded-[2rem] p-8 border border-gray-100 dark:border-gray-800 shadow-sm">
            <h3 className="font-black text-sm uppercase tracking-widest mb-6 text-primary">{t('lesson.contents')}</h3>
            <ul className="space-y-4">
              {[1, 2, 3, 4, 5].map(i => (
                <li key={i}>
                  <button className={`w-full flex items-center gap-3 text-left p-3 rounded-xl transition-all ${i === 3 ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-text-muted hover:bg-gray-50 dark:hover:bg-gray-800'}`}>
                    <span className="material-symbols-outlined text-xl">{i < 3 ? 'check_circle' : i === 3 ? 'play_circle' : 'lock'}</span>
                    <span className="text-sm font-bold">Topic {i} Title</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <div className="col-span-1 lg:col-span-9">
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-4">
              <span className="bg-eac-blue/10 text-eac-blue text-[10px] font-black px-3 py-1 rounded-md uppercase tracking-widest">JavaScript</span>
              <span className="bg-gray-100 dark:bg-gray-800 text-text-muted text-[10px] font-black px-3 py-1 rounded-md uppercase tracking-widest">5 Mins</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-black text-text-main dark:text-white mb-6">
              Understanding Variables
            </h1>
          </div>

          <div className="bg-white dark:bg-surface-dark rounded-[2.5rem] border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden">
            <div className="p-8 md:p-12">
              <div className="prose dark:prose-invert max-w-none text-lg leading-relaxed text-text-main dark:text-gray-200">
                <p className="mb-8">
                  Think of a variable as a container for storing data values. In programming, we use variables to store information that can be referenced and manipulated in a program.
                </p>
                <div className="bg-eac-yellow/10 border-l-4 border-eac-yellow p-6 rounded-r-2xl my-10">
                  <h4 className="font-black text-sm uppercase tracking-widest flex items-center gap-2 mb-2">
                    <span className="material-symbols-outlined text-eac-yellow">lightbulb</span>
                    {t('lesson.tip')}
                  </h4>
                  <p className="text-text-main dark:text-gray-300">
                    Always use descriptive names for your variables. Instead of <code>x</code>, use <code>userAge</code>.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 dark:bg-black/20 px-8 md:px-12 py-8 border-t border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-6">
              <Link to="/courses" className="flex items-center gap-2 text-text-muted hover:text-text-main font-bold text-sm">
                <span className="material-symbols-outlined">arrow_back</span>
                {t('common.back')}
              </Link>
              <button className="w-full sm:w-auto flex items-center justify-center gap-3 bg-eac-green hover:bg-green-700 text-white font-bold px-10 py-4 rounded-full shadow-xl shadow-green-900/10 transition-all transform hover:scale-105 active:scale-95">
                <span>{t('lesson.next')}</span>
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Lesson;
