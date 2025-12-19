import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAppContext } from '../contexts/AppContext';
import { useAuth } from '../contexts/AuthContext';
import { Language } from '../translations';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { t, language, setLanguage, theme, setTheme } = useAppContext();
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
  const { user, logout } = useAuth();
  const isLoggedIn = !!user;

  const isActive = (path: string) => {
    return location.pathname === path ? 'text-primary font-bold' : 'text-text-muted dark:text-gray-400 font-medium hover:text-primary transition-colors';
  };

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setIsLangDropdownOpen(false);
  };

  const handleLogout = () => {
    logout();
    setIsMobileMenuOpen(false);
    navigate('/login');
  };

  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');

  // Close dropdowns on route change
  useEffect(() => {
    closeMobileMenu();
  }, [location]);

  const langNames: Record<Language, string> = {
    sw: 'Kiswahili',
    en: 'English',
    fr: 'Français'
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden font-body bg-background-light dark:bg-background-dark text-text-main dark:text-white transition-colors duration-300">
      <header className="sticky top-0 z-50 w-full bg-surface-light/95 dark:bg-surface-dark/95 backdrop-blur-md border-b border-gray-100 dark:border-gray-800">
        <div className="max-w-[1440px] mx-auto px-4 md:px-10 py-3">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3 text-text-main dark:text-white group">
              <div className="size-10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined" style={{ fontSize: '40px' }}>school</span>
              </div>
              <div>
                <h2 className="text-xl font-black leading-none tracking-tighter">DARASA LA EAC</h2>
                <p className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em]">East African Community</p>
              </div>
            </Link>
            
            <div className="flex items-center gap-4 lg:gap-8">
              {/* Desktop Menu */}
              <nav className="hidden lg:flex items-center gap-8">
                <Link to="/" className={isActive('/')}>{t('nav.home')}</Link>
                <Link to="/courses" className={isActive('/courses')}>{t('nav.courses')}</Link>
                <Link to="/about" className={isActive('/about')}>{t('nav.about')}</Link>
                <Link to="/contact" className={isActive('/contact')}>{t('nav.contact')}</Link>
              </nav>

              <div className="flex items-center gap-2 border-l border-gray-200 dark:border-gray-800 pl-4 lg:pl-8">
                {/* Theme Toggle */}
                <button 
                  onClick={toggleTheme}
                  className="p-2.5 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-text-muted dark:text-gray-400 transition-colors"
                >
                  <span className="material-symbols-outlined">
                    {theme === 'light' ? 'dark_mode' : 'light_mode'}
                  </span>
                </button>

                {/* Language Switcher */}
                <div className="relative">
                  <button 
                    onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
                    className="flex items-center gap-2 p-2.5 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-text-muted dark:text-gray-400 font-black text-xs uppercase"
                  >
                    <span className="material-symbols-outlined text-lg">language</span>
                    <span className="hidden sm:inline">{language}</span>
                    <span className="material-symbols-outlined text-sm">expand_more</span>
                  </button>
                  {isLangDropdownOpen && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setIsLangDropdownOpen(false)}></div>
                      <div className="absolute top-full right-0 mt-2 bg-white dark:bg-surface-dark border border-gray-100 dark:border-gray-800 rounded-2xl shadow-2xl z-50 min-w-[160px] overflow-hidden animate-in fade-in slide-in-from-top-2">
                        {(['sw', 'en', 'fr'] as Language[]).map((lang) => (
                          <button
                            key={lang}
                            onClick={() => {
                              setLanguage(lang);
                              setIsLangDropdownOpen(false);
                            }}
                            className={`w-full text-left px-5 py-3 text-sm font-bold hover:bg-primary/10 transition-colors flex items-center justify-between ${language === lang ? 'text-primary' : 'text-text-muted dark:text-gray-400'}`}
                          >
                            {langNames[lang]}
                            {language === lang && <span className="material-symbols-outlined text-sm">check</span>}
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>

              {isLoggedIn ? (
                <Link to="/profile" className="flex items-center gap-2 group">
                  <div className="size-10 rounded-2xl bg-primary/10 flex items-center justify-center text-primary font-black text-sm group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                    BM
                  </div>
                </Link>
              ) : (
                <Link to="/login" className="hidden sm:flex items-center justify-center rounded-full h-11 px-8 bg-primary hover:bg-primary-dark text-white font-bold text-sm shadow-lg shadow-primary/20 transition-all active:scale-95">
                  {t('nav.login')}
                </Link>
              )}
              
              <button onClick={toggleMobileMenu} className="lg:hidden text-text-main dark:text-white p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
                <span className="material-symbols-outlined">{isMobileMenuOpen ? 'close' : 'menu'}</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-surface-light dark:bg-surface-dark pt-24 px-6 lg:hidden animate-in fade-in">
          <nav className="flex flex-col gap-6 text-xl">
            <Link to="/" className={isActive('/')}>{t('nav.home')}</Link>
            <Link to="/courses" className={isActive('/courses')}>{t('nav.courses')}</Link>
            <Link to="/about" className={isActive('/about')}>{t('nav.about')}</Link>
            <Link to="/contact" className={isActive('/contact')}>{t('nav.contact')}</Link>
            
            <div className="h-px w-full bg-gray-100 dark:bg-gray-800 my-4"></div>

            {isLoggedIn ? (
              <>
                <Link to="/profile" className="font-bold flex items-center gap-3">
                  <span className="material-symbols-outlined">account_circle</span> {t('nav.profile')}
                </Link>
                <button onClick={handleLogout} className="font-bold text-red-500 flex items-center gap-3 text-left">
                  <span className="material-symbols-outlined">logout</span> {t('nav.logout')}
                </button>
              </>
            ) : (
              <div className="flex flex-col gap-4">
                <Link to="/login" className="flex w-full items-center justify-center rounded-full h-14 bg-gray-100 dark:bg-gray-800 font-bold">
                  {t('nav.login')}
                </Link>
                <Link to="/signup" className="flex w-full items-center justify-center rounded-full h-14 bg-primary text-white font-bold shadow-lg">
                  {t('nav.signup')}
                </Link>
              </div>
            )}
          </nav>
        </div>
      )}

      <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 md:px-10 py-12">
        {children}
      </main>

      <footer className="w-full bg-white dark:bg-surface-dark border-t border-gray-100 dark:border-gray-800 py-16 px-4 md:px-10 mt-auto">
        <div className="max-w-[1440px] mx-auto flex flex-col gap-12">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12">
            <div className="max-w-xs">
              <Link to="/" className="flex items-center gap-3 text-text-main dark:text-white mb-6">
                <span className="material-symbols-outlined text-primary text-3xl">school</span>
                <h2 className="text-xl font-black">DARASA LA EAC</h2>
              </Link>
              <p className="text-sm text-text-muted dark:text-gray-400 leading-relaxed">
                Empowering the youth of East Africa through localized digital education and community-driven learning.
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
              <div className="flex flex-col gap-4">
                <h4 className="font-black text-sm uppercase tracking-widest text-primary">Platform</h4>
                <Link to="/courses" className="text-sm text-text-muted hover:text-primary transition-colors">{t('nav.courses')}</Link>
                <Link to="/about" className="text-sm text-text-muted hover:text-primary transition-colors">{t('nav.about')}</Link>
                <Link to="/contact" className="text-sm text-text-muted hover:text-primary transition-colors">{t('nav.contact')}</Link>
              </div>
              <div className="flex flex-col gap-4">
                <h4 className="font-black text-sm uppercase tracking-widest text-primary">Community</h4>
                <Link to="#" className="text-sm text-text-muted hover:text-primary transition-colors">Discord Hub</Link>
                <Link to="#" className="text-sm text-text-muted hover:text-primary transition-colors">Mentorship</Link>
                <Link to="#" className="text-sm text-text-muted hover:text-primary transition-colors">Events</Link>
              </div>
              <div className="flex flex-col gap-4">
                <h4 className="font-black text-sm uppercase tracking-widest text-primary">Legal</h4>
                <Link to="#" className="text-sm text-text-muted hover:text-primary transition-colors">{t('footer.privacy')}</Link>
                <Link to="#" className="text-sm text-text-muted hover:text-primary transition-colors">Terms of Use</Link>
              </div>
            </div>
          </div>
          <div className="pt-12 border-t border-gray-50 dark:border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-6">
            <div className="text-sm text-text-muted">
              © 2024 DARASA LA EAC. {t('footer.rights')}
            </div>
            <div className="flex gap-4">
               {['facebook', 'twitter', 'linkedin', 'instagram'].map(s => (
                 <a key={s} href="#" className="size-10 rounded-full bg-gray-50 dark:bg-gray-800 flex items-center justify-center text-text-muted hover:bg-primary hover:text-white transition-all">
                    <span className="material-symbols-outlined text-xl">share</span>
                 </a>
               ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
