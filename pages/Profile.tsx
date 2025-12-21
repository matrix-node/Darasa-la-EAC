import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../contexts/AppContext';
import { useAuth } from '../contexts/AuthContext';
import { UserProgress } from '../types';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell
} from 'recharts';

const studyData = [
  { day: 'Mon', minutes: 45 },
  { day: 'Tue', minutes: 30 },
  { day: 'Wed', minutes: 60 },
  { day: 'Thu', minutes: 90 },
  { day: 'Fri', minutes: 20 },
  { day: 'Sat', minutes: 120 },
  { day: 'Sun', minutes: 45 },
];

const categoryData = [
  { name: 'Tech', value: 40, color: '#2563eb' },
  { name: 'Safety', value: 30, color: '#16a34a' },
  { name: 'Business', value: 30, color: '#eab308' },
];

const Profile: React.FC = () => {
  const { t } = useAppContext();
  const navigate = useNavigate();
  const { user, token, logout } = useAuth();
  const [progress, setProgress] = useState<UserProgress[]>([]);

  useEffect(() => {
    if (token) {
      fetch('http://localhost:4000/api/progress', {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(res => res.json())
      .then(data => setProgress(data.progress || []))
      .catch(err => console.error('Failed to fetch progress:', err));
    }
  }, [token]);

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

  const courses = [
    { id: '1', name: 'Digital Safety for EAC Youth', color: '#2563eb', totalTopics: 5 },
    { id: '2', name: 'Professional Communication & CV Writing', color: '#eab308', totalTopics: 5 },
    { id: '3', name: 'Introduction to Web Development', color: '#16a34a', totalTopics: 5 },
    { id: '4', name: 'E-commerce for Small Businesses', color: '#e11d48', totalTopics: 5 },
    { id: '5', name: 'Agri-Tech: Digital Farming Tools', color: '#16a34a', totalTopics: 5 },
    { id: '6', name: 'Data Literacy & Analysis', color: '#2563eb', totalTopics: 5 }
  ];

  const userCourses = courses.map(course => {
    const completedTopics = progress.filter(p => p.course_id === course.id && p.completed).length;
    return {
      ...course,
      completedTopics,
      progressValue: Math.round((completedTopics / course.totalTopics) * 100)
    };
  }).filter(c => c.completedTopics > 0);

  const totalCompleted = progress.filter(p => p.completed).length;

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
              <p className="text-2xl font-black text-primary">{userCourses.length}</p>
              <p className="text-[10px] font-black uppercase text-text-muted">Courses</p>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-2xl">
              <p className="text-2xl font-black text-eac-blue">{totalCompleted}</p>
              <p className="text-[10px] font-black uppercase text-text-muted">Lessons</p>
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
            <p className="text-white/80 text-lg mb-8">You've completed {totalCompleted} lessons so far. Keep it up to earn your next certificate!</p>
            <Link to="/courses" className="h-12 px-8 bg-white text-primary rounded-full font-black text-sm inline-flex items-center gap-3 hover:scale-105 transition-transform shadow-xl">
              Explore More Courses <span className="material-symbols-outlined text-lg">arrow_forward</span>
            </Link>
          </div>
        </div>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white dark:bg-surface-dark p-8 rounded-[2.5rem] border border-gray-100 dark:border-gray-800 shadow-sm">
            <h3 className="text-xl font-black mb-6 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">analytics</span>
              Weekly Study Time
            </h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={studyData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 600 }} dy={10} />
                  <YAxis hide />
                  <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    itemStyle={{ fontWeight: 800, color: '#e11d48' }}
                  />
                  <Line type="monotone" dataKey="minutes" stroke="#e11d48" strokeWidth={4} dot={{ r: 6, fill: '#e11d48', strokeWidth: 0 }} activeDot={{ r: 8 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white dark:bg-surface-dark p-8 rounded-[2.5rem] border border-gray-100 dark:border-gray-800 shadow-sm">
            <h3 className="text-xl font-black mb-6 flex items-center gap-2">
              <span className="material-symbols-outlined text-eac-blue">pie_chart</span>
              Skill Distribution
            </h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryData}>
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 600 }} dy={10} />
                  <YAxis hide />
                  <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                  <Bar dataKey="value" radius={[10, 10, 0, 0]}>
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-2xl font-black mb-8 flex items-center gap-3">
            <span className="material-symbols-outlined text-primary">auto_stories</span>
            {t('profile.myCourses')}
          </h3>
          <div className="grid gap-6">
            {userCourses.length > 0 ? (
              userCourses.map(course => (
                <div key={course.id} className="bg-white dark:bg-surface-dark p-6 rounded-3xl border border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row gap-6 items-center group shadow-sm hover:shadow-md transition-shadow">
                  <div className="size-24 rounded-2xl bg-gray-100 dark:bg-gray-800 shrink-0 flex items-center justify-center">
                    <span className="material-symbols-outlined text-4xl text-gray-400">menu_book</span>
                  </div>
                  <div className="flex-1 w-full">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <span className="px-2 py-0.5 rounded-md bg-eac-blue/10 text-eac-blue text-[10px] font-black uppercase mb-1 inline-block">
                          {course.progressValue === 100 ? 'Completed' : 'In Progress'}
                        </span>
                        <h4 className="text-lg font-black">{course.name}</h4>
                      </div>
                      <span className="text-xs font-bold text-text-muted">{course.progressValue}%</span>
                    </div>
                    <div className="h-2 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                      <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${course.progressValue}%`, backgroundColor: course.color }}></div>
                    </div>
                  </div>
                  <Link to={`/lesson/${course.id}`} className="h-12 px-6 rounded-xl border border-gray-100 dark:border-gray-800 font-bold text-sm hover:bg-primary hover:text-white transition-all whitespace-nowrap">
                    {course.progressValue === 100 ? 'Review' : 'Resume'}
                  </Link>
                </div>
              ))
            ) : (
              <div className="bg-white dark:bg-surface-dark p-12 rounded-[3rem] border border-dashed border-gray-300 dark:border-gray-700 text-center">
                <p className="text-text-muted font-bold mb-6">You haven't started any courses yet.</p>
                <Link to="/courses" className="h-12 px-8 bg-primary text-white rounded-full font-black text-sm inline-flex items-center gap-3 shadow-lg shadow-primary/20">
                  Browse Catalog
                </Link>
              </div>
            )}
          </div>
        </section>

        <section className="bg-surface-light dark:bg-surface-dark p-10 rounded-[3rem] border border-dashed border-gray-300 dark:border-gray-700">
          <h3 className="text-xl font-black mb-6">EAC Resources</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            <a href="https://www.eac.int" target="_blank" rel="noopener noreferrer" className="p-4 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 hover:border-primary transition-colors flex items-center gap-3">
              <span className="material-symbols-outlined text-primary">language</span>
              <span className="text-sm font-bold">Official EAC Website</span>
            </a>
            <a href="https://www.eac.int/overview-of-eac" target="_blank" rel="noopener noreferrer" className="p-4 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 hover:border-eac-green transition-colors flex items-center gap-3">
              <span className="material-symbols-outlined text-eac-green">info</span>
              <span className="text-sm font-bold">About EAC</span>
            </a>
            <a href="https://www.eac.int/press-releases" target="_blank" rel="noopener noreferrer" className="p-4 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 hover:border-eac-yellow transition-colors flex items-center gap-3">
              <span className="material-symbols-outlined text-eac-yellow">newspaper</span>
              <span className="text-sm font-bold">EAC News</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Profile;
