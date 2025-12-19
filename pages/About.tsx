import React from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../contexts/AppContext';

const About: React.FC = () => {
  const { t } = useAppContext();

  return (
    <div className="flex flex-col gap-24">
      {/* Hero Section */}
      <section className="text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 w-fit mb-6">
          <span className="material-symbols-outlined text-primary text-sm">info</span>
          <span className="text-xs font-bold text-primary uppercase tracking-wider">Our Story</span>
        </div>
        <h1 className="text-4xl md:text-7xl font-black text-text-main dark:text-white mb-8 tracking-[-0.033em]">
          Empowering the <span className="text-primary">Next Generation</span>
        </h1>
        <p className="text-xl md:text-2xl text-text-muted dark:text-gray-400 max-w-4xl mx-auto leading-relaxed">
          We believe that digital skills are the currency of the future. Our platform is built by East Africans, for East Africans.
        </p>
      </section>

      {/* Grid */}
      <section className="grid md:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <h2 className="text-3xl md:text-4xl font-black">Localized Learning</h2>
          <p className="text-lg text-text-muted dark:text-gray-400 leading-relaxed">
            Standard global courses often miss the cultural and contextual nuances of our region. Darasa la EAC bridges this gap by offering content that speaks your language and understands your environment.
          </p>
          <ul className="space-y-4">
            {['Regional focus', 'Low data usage', 'Certified learning', 'Expert instructors'].map(item => (
              <li key={item} className="flex items-center gap-3 font-bold">
                <span className="material-symbols-outlined text-eac-green">check_circle</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="aspect-square rounded-[3rem] bg-gray-100 dark:bg-gray-800 overflow-hidden shadow-2xl">
          <div className="w-full h-full bg-center bg-cover" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1471&q=80')" }}></div>
        </div>
      </section>
      
      {/* CTA */}
      <section className="bg-primary p-16 md:p-24 rounded-[4rem] text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/5"></div>
        <div className="relative z-10">
          <h2 className="text-3xl md:text-5xl font-black mb-8">Ready to start your journey?</h2>
          <Link to="/signup" className="h-16 px-12 bg-white text-primary rounded-full font-black text-lg inline-flex items-center hover:scale-105 transition-transform shadow-2xl">
            Create Free Account
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;
