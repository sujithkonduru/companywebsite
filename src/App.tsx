import { AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import { lazy, Suspense, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AskStackenzoAI } from './components/common/AskStackenzoAI';
import { CustomCursor } from './components/common/CustomCursor';
import { ScrollToTopButton } from './components/common/ScrollToTopButton';
import { StackenzoPreloader } from './components/common/StackenzoPreloader';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { ThemeProvider } from './context/ThemeContext';
import { useReducedMotion } from './hooks/useReducedMotion';

const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const EdTech = lazy(() => import('./pages/EdTech'));
const RoboticLabSetup = lazy(() => import('./pages/RoboticLabSetup'));
const RnD = lazy(() => import('./pages/RnD'));
const Team = lazy(() => import('./pages/Team'));
const Projects = lazy(() => import('./pages/Projects'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AppRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/edtech" element={<EdTech />} />
        <Route path="/edtech/robotic-lab-setup" element={<RoboticLabSetup />} />
        <Route path="/rnd" element={<RnD />} />
        <Route path="/team" element={<Team />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  const reducedMotion = useReducedMotion();
  const [introDone, setIntroDone] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;
    const lenis = new Lenis({
      duration: 0.65,
      wheelMultiplier: 1.45,
      touchMultiplier: 1.35,
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [reducedMotion]);

  return (
    <ThemeProvider>
      {!introDone && <StackenzoPreloader onComplete={() => setIntroDone(true)} />}
      <BrowserRouter>
        <ScrollToTop />
        <CustomCursor />
        <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-[#070B19] dark:text-slate-100 transition-colors duration-200">
          <Navbar />
          <div className="flex-1">
            <Suspense
              fallback={
                <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#070B19]">
                  <div className="h-8 w-8 rounded-full border-2 border-sky-500 border-t-transparent animate-spin" />
                </div>
              }
            >
              <AppRoutes />
            </Suspense>
          </div>
          <Footer />
        </div>
        <ScrollToTopButton />
        <AskStackenzoAI />
      </BrowserRouter>
    </ThemeProvider>
  );
}
