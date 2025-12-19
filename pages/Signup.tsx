import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Signup: React.FC = () => {
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const { signup } = useAuth();

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        try {
            await signup(name, email, password);
            navigate('/profile');
        } catch (err: any) {
            setError(err?.message || 'Signup failed');
        }
    };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12">
      <div className="w-full max-w-4xl grid md:grid-cols-2 bg-surface-light dark:bg-surface-dark rounded-3xl overflow-hidden shadow-2xl border border-[#e5dcdc] dark:border-gray-800">
        
        {/* Left Side - Image/Branding */}
        <div className="hidden md:flex flex-col justify-center items-center p-12 bg-eac-blue relative text-white">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            <div className="relative z-10 text-center">
                <div className="size-16 bg-white rounded-2xl flex items-center justify-center text-eac-blue mb-6 mx-auto shadow-lg transform -rotate-3">
                    <span className="material-symbols-outlined text-4xl">rocket_launch</span>
                </div>
                <h2 className="text-3xl font-black mb-4">Anza Safari Yako</h2>
                <p className="text-white/80 leading-relaxed">
                    Ujuzi wa kidijitali ndio ufunguo wa maisha bora. Jiunge nasi leo ufungue milango ya fursa.
                </p>
            </div>
            {/* Circles Decoration */}
            <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-white/10 rounded-full blur-2xl"></div>
            <div className="absolute -top-20 -right-20 w-60 h-60 bg-white/10 rounded-full blur-2xl"></div>
        </div>

        {/* Right Side - Form */}
        <div className="p-8 md:p-12 flex flex-col justify-center">
            <div className="text-center md:text-left mb-8">
                <h3 className="text-2xl font-bold text-text-main dark:text-white mb-2">Tengeneza Akaunti</h3>
                <p className="text-text-muted dark:text-gray-400 text-sm">Ni bure na inachukua dakika moja tu!</p>
            </div>

            <form onSubmit={handleSignup} className="space-y-4">
                <div>
                    <label className="block text-sm font-bold text-text-main dark:text-gray-300 mb-2">Jina Kamili</label>
                    <div className="relative">
                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">person</span>
                        <input 
                            type="text" 
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-background-light dark:bg-background-dark text-text-main dark:text-white focus:ring-2 focus:ring-eac-blue/20 focus:border-eac-blue outline-none transition-all"
                            placeholder="Juma Baraka"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-bold text-text-main dark:text-gray-300 mb-2">Barua Pepe</label>
                    <div className="relative">
                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">mail</span>
                        <input 
                            type="email" 
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-background-light dark:bg-background-dark text-text-main dark:text-white focus:ring-2 focus:ring-eac-blue/20 focus:border-eac-blue outline-none transition-all"
                            placeholder="juma@mfano.com"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-bold text-text-main dark:text-gray-300 mb-2">Neno la Siri</label>
                    <div className="relative">
                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">lock</span>
                        <input 
                            type="password" 
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-background-light dark:bg-background-dark text-text-main dark:text-white focus:ring-2 focus:ring-eac-blue/20 focus:border-eac-blue outline-none transition-all"
                            placeholder="••••••••"
                        />
                    </div>
                </div>

                <div className="flex items-center gap-2 text-sm text-text-muted">
                    <input type="checkbox" required className="rounded border-gray-300 text-eac-blue focus:ring-eac-blue" />
                    <span>Nakubaliana na <button type="button" className="text-eac-blue font-bold hover:underline">Vigezo na Masharti</button></span>
                </div>

                <button type="submit" className="w-full bg-eac-blue hover:bg-blue-600 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-blue-500/20 transition-all transform hover:-translate-y-0.5">
                    Jisajili
                </button>
                {error && <div className="text-sm text-red-500 mt-2">{error}</div>}
            </form>

            <div className="mt-8 pt-6 border-t border-gray-100 dark:border-gray-800 text-center">
                <p className="text-sm text-text-muted">
                    Una akaunti tayari? <Link to="/login" className="font-bold text-eac-blue hover:text-blue-700">Ingia Hapa</Link>
                </p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;