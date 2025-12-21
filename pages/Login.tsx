import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import AuthLayout from '../components/AuthLayout';

const Login: React.FC = () => {
    const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const { login } = useAuth();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        try {
            await login(email, password);
            navigate('/profile');
        } catch (err: any) {
            setError(err?.message || 'Login failed');
        }
    };

  return (
    <AuthLayout
      title="Karibu Darasa la EAC"
      subtitle="Jiunge na maelfu ya vijana wanaojenga ujuzi wa kidijitali kwa ajili ya kesho bora."
      icon="school"
      colorClass="bg-primary"
    >
            <div className="text-center md:text-left mb-8">
                <h3 className="text-2xl font-bold text-text-main dark:text-white mb-2">Ingia kwenye akaunti</h3>
                <p className="text-text-muted dark:text-gray-400 text-sm">Tafadhali weka taarifa zako ili kuendelea.</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
                <div>
                    <label className="block text-sm font-bold text-text-main dark:text-gray-300 mb-2">Barua Pepe</label>
                    <div className="relative">
                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">mail</span>
                        <input 
                            type="email" 
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-background-light dark:bg-background-dark text-text-main dark:text-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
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
                            className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-background-light dark:bg-background-dark text-text-main dark:text-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                            placeholder="••••••••"
                        />
                    </div>
                </div>

                <div className="flex items-center justify-between text-sm">
                    <label className="flex items-center gap-2 cursor-pointer text-text-muted hover:text-text-main">
                        <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary" />
                        <span>Nikumbuke</span>
                    </label>
                    <button type="button" className="font-bold text-primary hover:text-primary-dark">Umesahau neno la siri?</button>
                </div>

                <button type="submit" className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-3.5 rounded-xl shadow-lg shadow-primary/20 transition-all transform hover:-translate-y-0.5">
                    Ingia
                </button>
                {error && <div className="text-sm text-red-500 mt-2">{error}</div>}
            </form>

            <div className="mt-8 pt-6 border-t border-gray-100 dark:border-gray-800 text-center">
                <p className="text-sm text-text-muted">
                    Huna akaunti bado? <Link to="/signup" className="font-bold text-primary hover:text-primary-dark">Jisajili Hapa</Link>
                </p>
            </div>
    </AuthLayout>
  );
};

export default Login;