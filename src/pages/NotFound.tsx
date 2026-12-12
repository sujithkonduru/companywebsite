import { ArrowLeft } from 'lucide-react';
import { Button } from '../components/common/Button';
import { PageTransition } from '../components/layout/PageTransition';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function NotFound() {
  useDocumentTitle({
    title: '404 — Page Not Found | STACKENZO',
    description: 'The requested page could not be found on Stackenzo.',
  });

  return (
    <PageTransition>
      <section className="min-h-[80vh] flex items-center justify-center px-4 pt-24 pb-20 grid-bg bg-slate-50 dark:bg-[#070B19]">
        <div className="text-center max-w-lg">
          <div className="font-mono text-sm uppercase tracking-[0.25em] text-sky-600 dark:text-teal-400 mb-4">
            Error 404
          </div>
          <h1 className="text-4xl sm:text-6xl font-bold text-slate-900 dark:text-white">Page Not Found</h1>
          <p className="mt-4 text-slate-600 dark:text-slate-300 leading-relaxed">
            The route you navigated to does not exist or has been moved within the Stackenzo website.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button to="/" variant="primary" size="md">
              <ArrowLeft className="h-4 w-4" />
              <span>Return Home</span>
            </Button>
            <Button to="/contact" variant="secondary" size="md">
              <span>Contact Us</span>
            </Button>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
