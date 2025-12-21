import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import AuthLayout from '../components/AuthLayout';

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
    <AuthLayout
      title="Anza Safari Yako"
      subtitle="Ujuzi wa kidijitali ndio ufunguo wa maisha bora. Jiunge nasi leo ufungue milango ya fursa."
      icon="rocket_launch"
      colorClass="bg-eac-blue"
    >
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
    </AuthLayout>
  );
};

export default Signup;