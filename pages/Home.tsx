import React from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../contexts/AppContext';

const Home: React.FC = () => {
  const { t } = useAppContext();

  return (
    <div className="flex flex-col gap-10 md:gap-20">
      {/* Hero Section */}
      <section className="@container">
        <div className="flex flex-col gap-10 py-8 md:py-12 md:flex-row md:items-center">
          <div className="flex flex-col gap-6 md:w-1/2 md:pr-12 items-start">
            <div className="flex flex-col gap-4 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-eac-blue/10 w-fit">
                <span className="material-symbols-outlined text-eac-blue text-sm">info</span>
                <span className="text-xs font-bold text-eac-blue uppercase tracking-wider">{t('nav.about')}</span>
              </div>
              <h1 className="text-text-main dark:text-white text-4xl md:text-5xl lg:text-6xl font-black leading-tight tracking-[-0.033em]">
                {t('home.hero').split(' ').slice(0, -1).join(' ')} <span className="text-primary">{t('home.hero').split(' ').pop()}</span>
              </h1>
              <p className="text-text-muted dark:text-gray-400 text-lg leading-relaxed">
                {t('home.heroSub')}
              </p>
            </div>
            <div className="flex gap-8 border-l-4 border-primary pl-6 py-2">
              <div>
                <h4 className="text-3xl font-black text-text-main dark:text-white">4+</h4>
                <span className="text-sm font-medium text-text-muted uppercase tracking-wider">{t('home.stats.languages')}</span>
              </div>
              <div>
                <h4 className="text-3xl font-black text-text-main dark:text-white">10k+</h4>
                <span className="text-sm font-medium text-text-muted uppercase tracking-wider">{t('home.stats.students')}</span>
              </div>
              <div>
                <h4 className="text-3xl font-black text-text-main dark:text-white">100%</h4>
                <span className="text-sm font-medium text-text-muted uppercase tracking-wider">{t('home.stats.free')}</span>
              </div>
            </div>
            <Link to="/courses" className="mt-4 flex cursor-pointer items-center justify-center rounded-full h-12 px-8 bg-primary hover:bg-primary-dark text-white font-bold shadow-lg shadow-primary/25 transition-all transform hover:-translate-y-1">
               {t('nav.start')}
            </Link>
          </div>
          <div className="w-full md:w-1/2">
            <div className="w-full aspect-[4/3] rounded-2xl bg-gray-200 dark:bg-gray-800 overflow-hidden shadow-2xl relative group">
              <div className="absolute inset-0 bg-gradient-to-tr from-eac-blue/20 to-transparent z-10 mix-blend-multiply"></div>
              <div className="w-full h-full bg-center bg-cover transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBHTu1wEzR0iQxFv4p11E5cLLJ8T5a5oa_0wxvyUXYlVU5QTXVJ40Uqb_sACGn_rw9oHnV8ai3bE3DAPyLa8iV89q-08LzWhoSiZ5nJ4ZUD_XdkHjX6cyKWq6N1P9hp-zCTCxQhKudgki8VwtGNZ3x0ZFH0b_SbGg8TIguh4ltBYh7iOfIbXdTs3Ci8ae70wLwF5QeTCpHQETmeAoSRaMcU3EQapI7fmd9RyeFWGxTSDgjGTRyKQ593pR9kxydOZ32nc0dTs_LGVImI')" }}>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* History Section */}
      <section className="mb-20">
        <div className="flex flex-col md:flex-row gap-8 md:gap-16 items-start">
          <div className="md:w-1/3 relative">
            <div className="sticky top-24">
              <h2 className="text-3xl font-bold text-text-main dark:text-white mb-4 relative z-10">{t('home.history.title')}</h2>
              <div className="h-1 w-20 bg-eac-yellow mb-6"></div>
              <div className="hidden md:block absolute -top-10 -left-10 w-32 h-32 bg-eac-green/10 rounded-full blur-2xl"></div>
              <p className="text-lg font-medium text-primary">{t('home.history.subtitle')}</p>
            </div>
          </div>
          <div className="md:w-2/3 space-y-6 text-text-muted dark:text-gray-400 text-lg leading-relaxed">
            <p>{t('home.history.p1')}</p>
            <p>{t('home.history.p2')}</p>
            <div className="bg-surface-light dark:bg-surface-dark p-6 rounded-2xl border-l-4 border-eac-green my-8 shadow-sm">
              <p className="italic text-text-main dark:text-white font-medium">"{t('home.history.quote')}"</p>
            </div>
            <p>{t('home.history.p3')}</p>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="mb-16">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-surface-light dark:bg-surface-dark p-8 md:p-10 rounded-3xl border border-[#e5dcdc] dark:border-gray-800 relative overflow-hidden group hover:border-eac-green transition-colors shadow-sm hover:shadow-md">
            <div className="absolute top-0 right-0 p-10 opacity-5 dark:opacity-5 transform translate-x-10 -translate-y-10 group-hover:scale-110 transition-transform duration-500">
              <span className="material-symbols-outlined text-[150px]">flag</span>
            </div>
            <div className="size-14 rounded-2xl bg-eac-green/10 flex items-center justify-center text-eac-green mb-6">
              <span className="material-symbols-outlined text-3xl">flag</span>
            </div>
            <h3 className="text-2xl font-bold text-text-main dark:text-white mb-4">{t('home.mission.title')}</h3>
            <p className="text-text-muted dark:text-gray-400 leading-relaxed text-base">
              {t('home.mission.desc')}
            </p>
          </div>
          <div className="bg-surface-light dark:bg-surface-dark p-8 md:p-10 rounded-3xl border border-[#e5dcdc] dark:border-gray-800 relative overflow-hidden group hover:border-eac-blue transition-colors shadow-sm hover:shadow-md">
            <div className="absolute top-0 right-0 p-10 opacity-5 dark:opacity-5 transform translate-x-10 -translate-y-10 group-hover:scale-110 transition-transform duration-500">
              <span className="material-symbols-outlined text-[150px]">visibility</span>
            </div>
            <div className="size-14 rounded-2xl bg-eac-blue/10 flex items-center justify-center text-eac-blue mb-6">
              <span className="material-symbols-outlined text-3xl">visibility</span>
            </div>
            <h3 className="text-2xl font-bold text-text-main dark:text-white mb-4">{t('home.vision.title')}</h3>
            <p className="text-text-muted dark:text-gray-400 leading-relaxed text-base">
              {t('home.vision.desc')}
            </p>
          </div>
        </div>
      </section>

      {/* Impact Stats Section */}
      <section className="mb-20">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-sm font-bold text-eac-blue uppercase tracking-wider mb-2 block">Matokeo</span>
          <h2 className="text-3xl font-bold text-text-main dark:text-white mb-4">{t('home.impact.title')}</h2>
          <p className="text-text-muted dark:text-gray-400">{t('home.impact.sub')}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="flex flex-col items-start p-6 rounded-2xl bg-white dark:bg-surface-dark border-t-4 border-primary shadow-sm hover:translate-y-[-4px] transition-transform">
            <span className="text-4xl font-black text-primary mb-2">50%</span>
            <h4 className="font-bold text-text-main dark:text-white mb-2">{t('home.impact.c1')}</h4>
            <p className="text-sm text-text-muted dark:text-gray-400">{t('home.impact.c1Desc')}</p>
          </div>
          <div className="flex flex-col items-start p-6 rounded-2xl bg-white dark:bg-surface-dark border-t-4 border-eac-green shadow-sm hover:translate-y-[-4px] transition-transform">
            <span className="text-4xl font-black text-eac-green mb-2">8</span>
            <h4 className="font-bold text-text-main dark:text-white mb-2">{t('home.impact.c2')}</h4>
            <p className="text-sm text-text-muted dark:text-gray-400">{t('home.impact.c2Desc')}</p>
          </div>
          <div className="flex flex-col items-start p-6 rounded-2xl bg-white dark:bg-surface-dark border-t-4 border-eac-yellow shadow-sm hover:translate-y-[-4px] transition-transform">
            <span className="text-4xl font-black text-eac-yellow mb-2">5k+</span>
            <h4 className="font-bold text-text-main dark:text-white mb-2">{t('home.impact.c3')}</h4>
            <p className="text-sm text-text-muted dark:text-gray-400">{t('home.impact.c3Desc')}</p>
          </div>
          <div className="flex flex-col items-start p-6 rounded-2xl bg-white dark:bg-surface-dark border-t-4 border-eac-blue shadow-sm hover:translate-y-[-4px] transition-transform">
            <span className="text-4xl font-black text-eac-blue mb-2">24/7</span>
            <h4 className="font-bold text-text-main dark:text-white mb-2">{t('home.impact.c4')}</h4>
            <p className="text-sm text-text-muted dark:text-gray-400">{t('home.impact.c4Desc')}</p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="mb-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-bold text-text-main dark:text-white mb-4">{t('home.values.title')}</h2>
          <p className="text-text-muted dark:text-gray-400">{t('home.values.sub')}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-white dark:bg-surface-dark border border-transparent hover:border-primary/20 hover:shadow-lg transition-all">
            <div className="size-16 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4">
              <span className="material-symbols-outlined text-3xl">diversity_3</span>
            </div>
            <h3 className="text-lg font-bold text-text-main dark:text-white mb-2">{t('home.values.v1')}</h3>
            <p className="text-sm text-text-muted dark:text-gray-400">{t('home.values.v1Desc')}</p>
          </div>
          <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-white dark:bg-surface-dark border border-transparent hover:border-eac-yellow/50 hover:shadow-lg transition-all">
            <div className="size-16 rounded-full bg-eac-yellow/10 text-eac-yellow flex items-center justify-center mb-4">
              <span className="material-symbols-outlined text-3xl">lightbulb</span>
            </div>
            <h3 className="text-lg font-bold text-text-main dark:text-white mb-2">{t('home.values.v2')}</h3>
            <p className="text-sm text-text-muted dark:text-gray-400">{t('home.values.v2Desc')}</p>
          </div>
          <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-white dark:bg-surface-dark border border-transparent hover:border-eac-blue/50 hover:shadow-lg transition-all">
            <div className="size-16 rounded-full bg-eac-blue/10 text-eac-blue flex items-center justify-center mb-4">
              <span className="material-symbols-outlined text-3xl">public</span>
            </div>
            <h3 className="text-lg font-bold text-text-main dark:text-white mb-2">{t('home.values.v3')}</h3>
            <p className="text-sm text-text-muted dark:text-gray-400">{t('home.values.v3Desc')}</p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="mb-20 overflow-hidden">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-3xl font-bold text-text-main dark:text-white">{t('home.testimonials.title')}</h2>
          <div className="hidden md:flex gap-2">
            <button className="size-10 rounded-full border border-gray-200 dark:border-gray-700 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              <span className="material-symbols-outlined text-text-muted">arrow_back</span>
            </button>
            <button className="size-10 rounded-full bg-primary text-white flex items-center justify-center hover:bg-red-600 transition-colors shadow-md">
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-surface-light dark:bg-surface-dark p-8 rounded-[2rem] relative border border-gray-100 dark:border-gray-800 flex flex-col">
            <div className="text-eac-yellow text-5xl font-serif absolute top-4 left-6 opacity-30">"</div>
            <p className="text-text-main dark:text-white font-medium text-lg mb-6 relative z-10 flex-1">
              {t('home.testimonials.t1')}
            </p>
            <div className="flex items-center gap-4">
              <div className="size-12 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-xl font-bold text-gray-500">J</div>
              <div>
                <h5 className="font-bold text-text-main dark:text-white text-sm">{t('home.testimonials.t1Author').split(',')[0]}</h5>
                <span className="text-xs text-text-muted uppercase tracking-wider">{t('home.testimonials.t1Author').split(',')[1]}</span>
              </div>
            </div>
          </div>
          <div className="bg-surface-light dark:bg-surface-dark p-8 rounded-[2rem] relative border border-gray-100 dark:border-gray-800 flex flex-col">
            <div className="text-eac-yellow text-5xl font-serif absolute top-4 left-6 opacity-30">"</div>
            <p className="text-text-main dark:text-white font-medium text-lg mb-6 relative z-10 flex-1">
              {t('home.testimonials.t2')}
            </p>
            <div className="flex items-center gap-4">
              <div className="size-12 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-xl font-bold text-gray-500">A</div>
              <div>
                <h5 className="font-bold text-text-main dark:text-white text-sm">{t('home.testimonials.t2Author').split(',')[0]}</h5>
                <span className="text-xs text-text-muted uppercase tracking-wider">{t('home.testimonials.t2Author').split(',')[1]}</span>
              </div>
            </div>
          </div>
          <div className="bg-surface-light dark:bg-surface-dark p-8 rounded-[2rem] relative border border-gray-100 dark:border-gray-800 flex flex-col">
            <div className="text-eac-yellow text-5xl font-serif absolute top-4 left-6 opacity-30">"</div>
            <p className="text-text-main dark:text-white font-medium text-lg mb-6 relative z-10 flex-1">
              {t('home.testimonials.t3')}
            </p>
            <div className="flex items-center gap-4">
              <div className="size-12 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-xl font-bold text-gray-500">P</div>
              <div>
                <h5 className="font-bold text-text-main dark:text-white text-sm">{t('home.testimonials.t3Author').split(',')[0]}</h5>
                <span className="text-xs text-text-muted uppercase tracking-wider">{t('home.testimonials.t3Author').split(',')[1]}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-surface-dark rounded-[2.5rem] p-8 md:p-16 mb-12 relative overflow-hidden text-left">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-eac-blue/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
        <div className="relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">{t('home.cta.title')}</h2>
            <p className="text-gray-400 text-lg">
              {t('home.cta.sub')}
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-colors flex flex-col items-start">
              <div className="size-12 rounded-full bg-eac-green text-white flex items-center justify-center mb-6">
                <span className="material-symbols-outlined">handshake</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{t('home.cta.partner')}</h3>
              <p className="text-gray-400 mb-8 flex-1">
                {t('home.cta.partnerDesc')}
              </p>
              <button className="w-full py-3 px-6 rounded-xl bg-white text-surface-dark font-bold hover:bg-gray-100 transition-colors flex items-center justify-center gap-2">
                <span>Kuwa Mshirika</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-colors flex flex-col items-start">
              <div className="size-12 rounded-full bg-primary text-white flex items-center justify-center mb-6">
                <span className="material-symbols-outlined">volunteer_activism</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{t('home.cta.volunteer')}</h3>
              <p className="text-gray-400 mb-8 flex-1">
                {t('home.cta.volunteerDesc')}
              </p>
              <button className="w-full py-3 px-6 rounded-xl bg-transparent border border-white/30 text-white font-bold hover:bg-white/10 transition-colors flex items-center justify-center gap-2">
                <span>Jitolee Kufundisha</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
