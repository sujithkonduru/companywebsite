import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { NAV_ITEMS } from '../../data/navigation';
import { useTheme } from '../../hooks/useTheme';
import { StackenzoLogo } from '../common/StackenzoLogo';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  const isHomeHero = location.pathname === '/' && !scrolled && !mobileOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (path: string) => {
    setMobileOpen(false);
    if (path === '/#wings') {
      if (location.pathname !== '/') {
        navigate('/');
        window.setTimeout(() => {
          document.getElementById('wings')?.scrollIntoView({ behavior: 'smooth' });
        }, 250);
      } else {
        document.getElementById('wings')?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3 pointer-events-none">
      <nav
        aria-label="Primary Navigation"
        className={`pointer-events-auto mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-4 sm:px-6 h-16 transition-all duration-300 ${
          isHomeHero
            ? 'bg-transparent border border-transparent'
            : 'bg-white/85 dark:bg-[#0A0E1C]/85 backdrop-blur-xl border border-slate-200/70 dark:border-white/10 shadow-[0_8px_32px_rgba(10,14,28,0.12)]'
        }`}
      >
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="group transition-transform duration-200 hover:scale-[1.02]"
          aria-label="Stackenzo Private Limited Home"
        >
          <StackenzoLogo lightText={isHomeHero} />
        </Link>

        {/* Desktop Links with Animated Underline */}
        <div className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) =>
            item.path === '/#wings' ? (
              <button
                key={item.path}
                type="button"
                onClick={() => handleNavClick(item.path)}
                className={`group relative px-3.5 py-2 text-sm font-medium transition-colors cursor-pointer ${
                  isHomeHero
                    ? 'text-white/90 hover:text-white'
                    : 'text-slate-700 dark:text-slate-200 hover:text-[#E8450A]'
                }`}
              >
                <span>{item.label}</span>
                <span className="absolute left-3.5 right-3.5 bottom-1 h-[2px] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left bg-gradient-to-r from-[#E8450A] to-[#C8963E]" />
              </button>
            ) : (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `group relative px-3.5 py-2 text-sm font-medium transition-colors ${
                    isHomeHero
                      ? isActive
                        ? 'text-white'
                        : 'text-white/85 hover:text-white'
                      : isActive
                      ? 'text-[#E8450A]'
                      : 'text-slate-700 dark:text-slate-200 hover:text-[#E8450A]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    <span
                      className={`absolute left-3.5 right-3.5 bottom-1 h-[2px] transition-transform duration-200 origin-left bg-gradient-to-r from-[#E8450A] to-[#C8963E] ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            )
          )}
        </div>

        {/* Desktop Right Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-colors cursor-pointer ${
              isHomeHero
                ? 'border-white/20 bg-white/10 text-white hover:bg-white/20'
                : 'border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-[#E8450A]'
            }`}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4 text-[#C8963E]" /> : <Moon className="h-4 w-4" />}
          </button>

          <Link
            to="/contact"
            className="inline-flex items-center justify-center rounded-xl bg-[#E8450A] hover:bg-[#cf3c08] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-[0_6px_20px_rgba(232,69,10,0.35)] transition-all hover:-translate-y-0.5"
          >
            Let&apos;s Collaborate
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className={`flex h-9 w-9 items-center justify-center rounded-xl border cursor-pointer ${
              isHomeHero
                ? 'border-white/20 bg-white/10 text-white'
                : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200'
            }`}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4 text-[#C8963E]" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`rounded-xl p-2 cursor-pointer ${
              isHomeHero ? 'text-white hover:bg-white/10' : 'text-slate-800 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto lg:hidden mx-auto max-w-7xl mt-2 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#0A0E1C]/95 backdrop-blur-xl p-4 shadow-xl"
          >
            <div className="space-y-1">
              {NAV_ITEMS.map((item) =>
                item.path === '/#wings' ? (
                  <button
                    key={item.path}
                    type="button"
                    onClick={() => handleNavClick(item.path)}
                    className="block w-full text-left rounded-xl px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-[#FDF0E6] dark:hover:bg-slate-800"
                  >
                    {item.label}
                  </button>
                ) : (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `block rounded-xl px-4 py-2.5 text-sm font-medium ${
                        isActive
                          ? 'bg-[#FDF0E6] dark:bg-slate-800 text-[#E8450A]'
                          : 'text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                )
              )}
              <div className="pt-3">
                <Link
                  to="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="block w-full text-center rounded-xl bg-[#E8450A] text-white py-3 text-sm font-semibold"
                >
                  Let&apos;s Collaborate
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
