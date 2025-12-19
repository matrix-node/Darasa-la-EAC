import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../contexts/AppContext';
import { useAuth } from '../contexts/AuthContext';

const Profile: React.FC = () => {
  const { t } = useAppContext();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Get user initials for avatar
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const userName = user?.name || 'Guest User';
  const userEmail = user?.email || '';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
      <div className="lg:col-span-4 xl:col-span-3 flex flex-col gap-8">
        <div className="bg-white dark:bg-surface-dark rounded-[2.5rem] p-8 shadow-sm border border-gray-100 dark:border-gray-800 flex flex-col items-center text-center">
          <div className="size-28 rounded-[2rem] bg-primary/10 overflow-hidden border-4 border-white dark:border-gray-800 shadow-xl mb-6 flex items-center justify-center">
            <span className="text-3xl font-black text-primary">{getInitials(userName)}</span>
          </div>
          <h1 className="text-2xl font-black text-text-main dark:text-white mb-1">{userName}</h1>
          <p className="text-sm font-bold text-text-muted mb-2">{userEmail}</p>
          <p className="text-xs text-text-muted mb-6">Student • EAC Region</p>
          <div className="w-full grid grid-cols-2 gap-3 mb-8">
            <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-2xl">
              <p className="text-2xl font-black text-primary">3</p>
              <p className="text-[10px] font-black uppercase text-text-muted">Courses</p>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-2xl">
              <p className="text-2xl font-black text-eac-blue">85%</p>
              <p className="text-[10px] font-black uppercase text-text-muted">Avg Score</p>
            </div>
          </div>
          <button className="w-full h-12 rounded-xl bg-primary text-white font-bold hover:bg-primary-dark transition-all shadow-lg shadow-primary/20">
            Edit Profile
          </button>
        </div>

        <nav className="bg-white dark:bg-surface-dark rounded-[2rem] p-4 border border-gray-100 dark:border-gray-800 shadow-sm hidden lg:flex flex-col gap-1">
          <Link to="/profile" className="flex items-center gap-4 px-6 py-4 rounded-2xl bg-primary/10 text-primary font-black">
            <span className="material-symbols-outlined">dashboard</span> {t('profile.dashboard')}
          </Link>
          <Link to="/courses" className="flex items-center gap-4 px-6 py-4 rounded-2xl text-text-muted hover:bg-gray-50 dark:hover:bg-gray-800 font-bold transition-all">
            <span className="material-symbols-outlined">school</span> {t('profile.myCourses')}
          </Link>
          <button className="flex items-center gap-4 px-6 py-4 rounded-2xl text-text-muted hover:bg-gray-50 dark:hover:bg-gray-800 font-bold transition-all text-left">
            <span className="material-symbols-outlined">emoji_events</span> {t('profile.achievements')}
          </button>
          <div className="h-px bg-gray-50 dark:bg-gray-800 my-2"></div>
          <button onClick={handleLogout} className="flex items-center gap-4 px-6 py-4 rounded-2xl text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 font-bold transition-all text-left">
            <span className="material-symbols-outlined">logout</span> {t('nav.logout')}
          </button>
        </nav>
      </div>

      <div className="lg:col-span-8 xl:col-span-9 flex flex-col gap-12">
        <div className="relative rounded-[3rem] bg-gradient-to-br from-primary to-primary-dark p-10 md:p-16 text-white shadow-2xl overflow-hidden">
          <div className="absolute top-0 right-0 p-12 opacity-10">
            <span className="material-symbols-outlined text-[150px]">waving_hand</span>
          </div>
          <div className="relative z-10 max-w-xl">
            <h2 className="text-3xl md:text-5xl font-black mb-4">{t('profile.welcome')}, {userName.split(' ')[0]}! 👋</h2>
            <p className="text-white/80 text-lg mb-8">You're making great progress. You have 2 lessons to complete today to reach your goal.</p>
            <Link to="/lesson" className="h-12 px-8 bg-white text-primary rounded-full font-black text-sm inline-flex items-center gap-3 hover:scale-105 transition-transform shadow-xl">
              Resume Learning <span className="material-symbols-outlined text-lg">arrow_forward</span>
            </Link>
          </div>
        </div>

        <section>
          <h3 className="text-2xl font-black mb-8 flex items-center gap-3">
            <span className="material-symbols-outlined text-primary">auto_stories</span>
            {t('profile.myCourses')}
          </h3>
          <div className="grid gap-6">
            {[1, 2].map(i => (
              <div key={i} className="bg-white dark:bg-surface-dark p-6 rounded-3xl border border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row gap-6 items-center group">
                <div className="size-24 rounded-2xl bg-gray-100 shrink-0"></div>
                <div className="flex-1 w-full">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className="px-2 py-0.5 rounded-md bg-eac-blue/10 text-eac-blue text-[10px] font-black uppercase mb-1 inline-block">In Progress</span>
                      <h4 className="text-lg font-black">Course Name Example</h4>
                    </div>
                    <span className="text-xs font-bold text-text-muted">65%</span>
                  </div>
                  <div className="h-2 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full bg-eac-blue rounded-full" style={{ width: '65%' }}></div>
                  </div>
                </div>
                <Link to="/lesson" className="h-12 px-6 rounded-xl border border-gray-100 dark:border-gray-800 font-bold text-sm hover:bg-primary hover:text-white transition-all">
                  Resume
                </Link>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Profile;
