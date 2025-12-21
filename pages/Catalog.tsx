import React from 'react';
import { Link } from 'react-router-dom';
import { Course } from '../types';
import { useAppContext } from '../contexts/AppContext';

const courses: Course[] = [
  {
    id: '1',
    title: 'Digital Safety for EAC Youth',
    description: 'Protect yourself online, identify scams, and secure your digital identity within the East African context.',
    category: 'Usalama',
    duration: '2 Weeks',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800',
    color: 'text-eac-blue',
    icon: 'verified_user'
  },
  {
    id: '2',
    title: 'Professional Communication & CV Writing',
    description: 'Master the art of writing professional emails, building a modern CV, and applying for jobs in the regional market.',
    category: 'Kazi',
    duration: '1 Week',
    image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80&w=800',
    color: 'text-eac-yellow',
    icon: 'work'
  },
  {
    id: '3',
    title: 'Introduction to Web Development',
    description: 'Start your coding journey. Learn HTML, CSS, and basic JavaScript to build your first website.',
    category: 'Tech',
    duration: '4 Weeks',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800',
    color: 'text-eac-green',
    icon: 'code'
  },
  {
    id: '4',
    title: 'E-commerce for Small Businesses',
    description: 'Learn how to sell your products online using local payment gateways like M-Pesa, Airtel Money, and MTN.',
    category: 'Biashara',
    duration: '3 Weeks',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800',
    color: 'text-primary',
    icon: 'shopping_cart'
  },
  {
    id: '5',
    title: 'Agri-Tech: Digital Farming Tools',
    description: 'Explore how technology can improve crop yields and connect farmers directly to markets in East Africa.',
    category: 'Kilimo',
    duration: '2 Weeks',
    image: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&q=80&w=800',
    color: 'text-eac-green',
    icon: 'agriculture'
  },
  {
    id: '6',
    title: 'Data Literacy & Analysis',
    description: 'Understand the power of data. Learn how to collect, analyze, and visualize data for better decision-making.',
    category: 'Data',
    duration: '4 Weeks',
    image: 'https://images.unsplash.com/photo-1551288049-bbbda536339a?auto=format&fit=crop&q=80&w=800',
    color: 'text-eac-blue',
    icon: 'bar_chart'
  }
];

const Catalog: React.FC = () => {
  const { t } = useAppContext();

  return (
    <div>
      <div className="mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 w-fit mb-4">
          <span className="material-symbols-outlined text-primary text-sm">grid_view</span>
          <span className="text-xs font-bold text-primary uppercase tracking-wider">Catalog</span>
        </div>
        <h1 className="text-3xl md:text-5xl font-black text-text-main dark:text-white mb-4 tracking-[-0.033em]">
          {t('catalog.title')}
        </h1>
        <p className="text-text-muted dark:text-gray-400 text-lg max-w-2xl leading-relaxed">
          {t('catalog.subtitle')}
        </p>
      </div>

      <div className="sticky top-[73px] z-40 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md py-4 mb-8 -mx-4 px-4 md:mx-0 md:px-0 md:static md:bg-transparent md:backdrop-blur-none">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
          <div className="relative w-full lg:w-96 group">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-primary transition-colors">search</span>
            <input 
              type="text" 
              placeholder={t('catalog.searchPlaceholder')}
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-surface-dark text-text-main dark:text-white placeholder:text-gray-400 focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all shadow-sm outline-none"
            />
          </div>
          <div className="flex flex-wrap items-center gap-4 w-full lg:w-auto">
            <div className="relative">
              <select className="appearance-none pl-5 pr-12 py-3.5 rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-surface-dark text-sm font-bold text-text-main dark:text-white focus:ring-4 focus:ring-primary/10 focus:border-primary cursor-pointer shadow-sm transition-all outline-none">
                <option>{t('catalog.filterLang')}</option>
                <option>Kiswahili</option>
                <option>English</option>
                <option>Français</option>
              </select>
              <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none">expand_more</span>
            </div>
            <div className="relative">
              <select className="appearance-none pl-5 pr-12 py-3.5 rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-surface-dark text-sm font-bold text-text-main dark:text-white focus:ring-4 focus:ring-primary/10 focus:border-primary cursor-pointer shadow-sm transition-all outline-none">
                <option>{t('catalog.filterCat')}</option>
                <option>Tech</option>
                <option>Business</option>
                <option>Agriculture</option>
              </select>
              <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none">expand_more</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
        {courses.map((course) => (
          <div key={course.id} className="group flex flex-col rounded-3xl overflow-hidden bg-white dark:bg-surface-dark shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 dark:border-gray-800">
            <div className="w-full aspect-video relative overflow-hidden">
              <div 
                className="w-full h-full bg-center bg-cover transition-transform duration-700 group-hover:scale-110" 
                style={{ backgroundImage: `url('${course.image}')` }}
              ></div>
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
              <div className="absolute top-4 left-4 bg-white/95 dark:bg-black/80 backdrop-blur px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest text-text-main dark:text-white flex items-center gap-2 shadow-lg">
                <span className={`material-symbols-outlined text-sm ${course.color}`}>{course.icon}</span> {course.category}
              </div>
            </div>
            <div className="flex flex-col flex-1 p-8 gap-6">
              <div>
                <h3 className="text-text-main dark:text-white text-xl font-black leading-tight mb-3 group-hover:text-primary transition-colors">
                  {course.title}
                </h3>
                <p className="text-text-muted dark:text-gray-400 text-sm leading-relaxed line-clamp-2">
                  {course.description}
                </p>
              </div>
              <div className="mt-auto flex items-center justify-between pt-6 border-t border-gray-50 dark:border-gray-800">
                <div className="flex items-center gap-2 text-xs font-bold text-text-muted uppercase tracking-tighter">
                  <span className="material-symbols-outlined text-lg">schedule</span> {course.duration}
                </div>
                <Link to={`/lesson/${course.id}`} className="flex items-center justify-center h-11 px-6 rounded-xl bg-primary/10 hover:bg-primary text-primary hover:text-white text-sm font-bold transition-all">
                  {t('catalog.viewCourse')}
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Catalog;
