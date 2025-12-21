import React from 'react';
import { useAppContext } from '../contexts/AppContext';

const Contact: React.FC = () => {
  const { t } = useAppContext();

  return (
    <div className="max-w-6xl mx-auto">
      <section className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 w-fit mb-4">
          <span className="material-symbols-outlined text-primary text-sm">mail</span>
          <span className="text-xs font-bold text-primary uppercase tracking-wider">Get in Touch</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-black mb-6">{t('contact.title')}</h1>
        <p className="text-lg text-text-muted dark:text-gray-400 max-w-2xl mx-auto">
          {t('contact.subtitle')}
        </p>
      </section>

      <div className="grid lg:grid-cols-2 gap-16">
        <div className="bg-white dark:bg-surface-dark rounded-[2.5rem] p-8 md:p-12 border border-gray-100 dark:border-gray-800 shadow-sm">
          <form className="space-y-6" onSubmit={e => e.preventDefault()}>
            <div className="space-y-2">
              <label className="text-sm font-black uppercase tracking-widest text-text-muted">{t('contact.form.name')}</label>
              <input type="text" className="w-full h-14 rounded-2xl border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50 px-6 font-bold focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-black uppercase tracking-widest text-text-muted">{t('contact.form.email')}</label>
              <input type="email" className="w-full h-14 rounded-2xl border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50 px-6 font-bold focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-black uppercase tracking-widest text-text-muted">{t('contact.form.message')}</label>
              <textarea rows={5} className="w-full rounded-2xl border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50 p-6 font-bold focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all"></textarea>
            </div>
            <button 
              type="submit"
              onClick={() => alert('Message sent successfully! (Demo)')}
              className="w-full h-14 bg-primary text-white font-black rounded-2xl shadow-xl shadow-primary/20 hover:bg-primary-dark transition-all transform active:scale-95"
            >
              {t('contact.form.submit')}
            </button>
          </form>
        </div>

        <div className="flex flex-col gap-8">
           <div className="p-8 rounded-[2rem] bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-800">
             <h3 className="text-xl font-black mb-6">Regional Hubs</h3>
             <div className="space-y-6">
               <div className="flex gap-4">
                 <div className="size-12 rounded-2xl bg-white dark:bg-surface-dark flex items-center justify-center text-primary shadow-sm">
                   <span className="material-symbols-outlined">location_on</span>
                 </div>
                 <div>
                   <p className="font-bold">Arusha HQ</p>
                   <p className="text-sm text-text-muted">East African Community HQ, Arusha, Tanzania</p>
                 </div>
               </div>
               <div className="flex gap-4">
                 <div className="size-12 rounded-2xl bg-white dark:bg-surface-dark flex items-center justify-center text-eac-blue shadow-sm">
                   <span className="material-symbols-outlined">mail</span>
                 </div>
                 <div>
                   <p className="font-bold">Email Us</p>
                   <p className="text-sm text-text-muted">support@darasalaeac.org</p>
                 </div>
               </div>
             </div>
           </div>
           
           <div className="bg-eac-green p-8 rounded-[2rem] text-white">
             <h3 className="text-xl font-black mb-4">Quick Support</h3>
             <p className="mb-6 opacity-80">Our team usually responds within 2 hours during regional working hours.</p>
             <button className="h-12 px-6 bg-white text-eac-green font-black rounded-xl text-sm hover:scale-105 transition-transform">
               Live Chat
             </button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
