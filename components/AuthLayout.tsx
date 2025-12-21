import React from 'react';
import { Link } from 'react-router-dom';

interface AuthLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle: string;
  icon: string;
  colorClass: string; // e.g., "bg-primary" or "bg-eac-blue"
  imagePattern?: string;
}

const AuthLayout: React.FC<AuthLayoutProps> = ({
  children,
  title,
  subtitle,
  icon,
  colorClass,
  imagePattern = "https://www.transparenttextures.com/patterns/cubes.png"
}) => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12">
      <div className="w-full max-w-4xl grid md:grid-cols-2 bg-surface-light dark:bg-surface-dark rounded-3xl overflow-hidden shadow-2xl border border-[#e5dcdc] dark:border-gray-800">
        
        {/* Left Side - Image/Branding */}
        <div className={`hidden md:flex flex-col justify-center items-center p-12 ${colorClass} relative text-white`}>
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: `url('${imagePattern}')` }}></div>
            <div className="relative z-10 text-center">
                <div className={`size-16 bg-white rounded-2xl flex items-center justify-center text-current mb-6 mx-auto shadow-lg transform ${title.includes('Anza') ? '-rotate-3' : 'rotate-3'}`}>
                    <span className={`material-symbols-outlined text-4xl ${colorClass.replace('bg-', 'text-')}`}>{icon}</span>
                </div>
                <h2 className="text-3xl font-black mb-4">{title}</h2>
                <p className="text-white/80 leading-relaxed">
                    {subtitle}
                </p>
            </div>
            {/* Circles Decoration */}
            <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-white/10 rounded-full blur-2xl"></div>
            <div className="absolute -top-20 -right-20 w-60 h-60 bg-white/10 rounded-full blur-2xl"></div>
        </div>

        {/* Right Side - Form */}
        <div className="p-8 md:p-12 flex flex-col justify-center">
            {children}
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
