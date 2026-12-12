import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Briefcase, Upload, X } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Cinematic360Hero } from '../components/common/Cinematic360Hero';
import { ImageRevealCard } from '../components/common/ImageRevealCard';
import { Reveal } from '../components/common/Reveal';
import { SectionHeading } from '../components/common/SectionHeading';
import { PageTransition } from '../components/layout/PageTransition';
import { COLLEGE_WORKSHOPS, INTERNSHIP_DOMAINS } from '../data/edtech';
import { PROJECT_CASE_STUDIES } from '../data/projects';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function EdTech() {
  useDocumentTitle({
    title: 'EdTech Wing | STACKENZO — School Programs, College Programs & Lab Setup',
    description:
      'Stackenzo EdTech delivers School Robotics Programs, College Workshops & Internships, and turnkey Robotic Lab Setups.',
  });

  const navigate = useNavigate();
  const [applyDomain, setApplyDomain] = useState<string | null>(null);
  const [workshopModalOpen, setWorkshopModalOpen] = useState(false);
  const [internStatus, setInternStatus] = useState<string | null>(null);
  const [workshopStatus, setWorkshopStatus] = useState<string | null>(null);

  const edtechCards = PROJECT_CASE_STUDIES.filter((p) => p.department === 'EdTech');

  const handleInternshipSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setInternStatus(
      'Application validated. Connect VITE_CONTACT_API_URL in .env to transmit internship applications & resumes.'
    );
  };

  const handleWorkshopSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setWorkshopStatus(
      'Workshop request validated. Connect VITE_CONTACT_API_URL in .env to dispatch college workshop inquiries.'
    );
  };

  return (
    <PageTransition>
      {/* Hero: Split Showcase with 3 EdTech Pillars */}
      <Cinematic360Hero
        variant="edtech"
        layout="split"
        badge="EdTech Wing • Robotics, Workshops & Bootcamps"
        badgeClass="border-orange-400/40 bg-orange-500/20 text-orange-200"
        title="Inspiring the Next Generation of Innovators."
        description="Hands-on Robotics programs, College Workshops, and intensive technical Bootcamps empowering future innovators."
        posterSrc="/images/edtech/robotics-bootcamp.webp"
        overlayClassName="bg-gradient-to-r from-[#1A0A04]/90 via-[#070B19]/70 to-[#070B19]/45"
        rightSlot={
          <div className="space-y-3">
            {[
              { num: '01', title: 'Robotics Programs & Lab Setup', detail: 'Turnkey school & college robotics labs' },
              { num: '02', title: 'College Workshops', detail: 'Hands-on IoT, AI, Robotics & Embedded sessions' },
              { num: '03', title: 'Intensive Tech Bootcamps', detail: 'Practical coding & career readiness tracks' },
            ].map((item) => (
              <div
                key={item.num}
                className="rounded-2xl bg-white/10 backdrop-blur-xl border border-orange-400/25 p-4 flex items-start gap-3.5"
              >
                <span className="font-mono text-xs font-bold text-[#E8450A] bg-orange-500/20 rounded-lg px-2.5 py-1">
                  {item.num}
                </span>
                <div>
                  <div className="font-bold text-white text-sm sm:text-base">{item.title}</div>
                  <div className="text-xs text-slate-300 mt-0.5">{item.detail}</div>
                </div>
              </div>
            ))}
          </div>
        }
      />

      {/* Minimal EdTech Program Cards (Hover to reveal content) */}
      <section className="py-20 sm:py-28 bg-white dark:bg-[#070B19]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="EdTech Programs"
            title="School Programs, College Programs & Lab Setup."
            description="Hover over any card to explore program details."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-7">
            {edtechCards.map((card, idx) => (
              <Reveal key={card.id} delay={idx * 0.06}>
                <ImageRevealCard
                  title={card.title}
                  subtitle={card.clientOrIndustry}
                  badge={card.category}
                  description={card.shortDescription}
                  tags={card.technologies}
                  image={card.image}
                  accentColor="orange"
                  actionLabel={
                    card.id === 'edtech-lab-setup'
                      ? 'Explore Lab Setup'
                      : card.id === 'edtech-college-programs'
                      ? 'Request College Workshop'
                      : 'Enquire About School Programs'
                  }
                  onClick={() => {
                    if (card.id === 'edtech-lab-setup') {
                      navigate('/edtech/robotic-lab-setup');
                    } else if (card.id === 'edtech-college-programs') {
                      setWorkshopStatus(null);
                      setWorkshopModalOpen(true);
                    } else {
                      navigate('/contact');
                    }
                  }}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Minimal Internships Section */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900/40 border-t border-slate-200 dark:border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Internships"
              title="Hands-On Student Internships."
              description="Short, project-driven tracks across Web, AI, Robotics & UI/UX."
            />
            <button
              type="button"
              onClick={() => navigate('/edtech/robotic-lab-setup')}
              className="inline-flex items-center gap-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white px-5 py-3 text-sm font-semibold transition-colors cursor-pointer self-start md:self-auto"
            >
              <span>Robotic Lab Setup Details</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {INTERNSHIP_DOMAINS.map((dom) => (
              <div
                key={dom.id}
                className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 flex flex-col justify-between"
              >
                <div>
                  <Briefcase className="h-5 w-5 text-orange-600 dark:text-orange-400 mb-3" />
                  <h3 className="font-bold text-slate-900 dark:text-white">{dom.title}</h3>
                  <p className="text-xs font-mono text-slate-500 mt-1">{dom.duration}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setInternStatus(null);
                    setApplyDomain(dom.title);
                  }}
                  className="mt-5 w-full rounded-xl bg-orange-600 hover:bg-orange-700 text-white py-2 text-xs font-semibold transition-colors cursor-pointer"
                >
                  Apply Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Internship Application Modal */}
      <AnimatePresence>
        {applyDomain && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setApplyDomain(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setApplyDomain(null)}
                aria-label="Close application form"
                className="absolute top-5 right-5 rounded-lg p-2 text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Apply for Internship</h3>
              <p className="text-sm text-orange-600 dark:text-orange-400 mt-1">{applyDomain}</p>

              <form onSubmit={handleInternshipSubmit} className="mt-6 space-y-4">
                <input
                  required
                  type="text"
                  placeholder="Full Name"
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2.5 text-sm text-slate-900 dark:text-white"
                />
                <input
                  required
                  type="email"
                  placeholder="Email Address"
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2.5 text-sm text-slate-900 dark:text-white"
                />
                <input
                  required
                  type="text"
                  placeholder="College / Institution Name"
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2.5 text-sm text-slate-900 dark:text-white"
                />
                <label className="flex items-center gap-3 rounded-lg border border-dashed border-slate-300 dark:border-slate-700 p-3 text-xs text-slate-600 dark:text-slate-300 cursor-pointer">
                  <Upload className="h-4 w-4 text-orange-500 shrink-0" />
                  <span>Upload Resume (PDF / DOCX)</span>
                  <input type="file" accept=".pdf,.doc,.docx" className="hidden" />
                </label>

                {internStatus && (
                  <p className="text-xs text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/50 p-3 rounded-lg">
                    {internStatus}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full rounded-xl bg-orange-600 hover:bg-orange-700 text-white py-3 text-sm font-semibold transition-colors cursor-pointer"
                >
                  Submit Application
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Workshop Request Modal */}
      <AnimatePresence>
        {workshopModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setWorkshopModalOpen(false)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setWorkshopModalOpen(false)}
                aria-label="Close workshop form"
                className="absolute top-5 right-5 rounded-lg p-2 text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                Request a College Workshop
              </h3>
              <form onSubmit={handleWorkshopSubmit} className="mt-6 space-y-4">
                <input
                  required
                  type="text"
                  placeholder="Coordinator / Faculty Name"
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2.5 text-sm text-slate-900 dark:text-white"
                />
                <input
                  required
                  type="text"
                  placeholder="College / University Name"
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2.5 text-sm text-slate-900 dark:text-white"
                />
                <input
                  required
                  type="email"
                  placeholder="Official Email"
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2.5 text-sm text-slate-900 dark:text-white"
                />
                <select className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2.5 text-sm text-slate-900 dark:text-white">
                  {COLLEGE_WORKSHOPS.map((w) => (
                    <option key={w.id} value={w.title}>
                      {w.title}
                    </option>
                  ))}
                </select>
                {workshopStatus && (
                  <p className="text-xs text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/50 p-3 rounded-lg">
                    {workshopStatus}
                  </p>
                )}
                <button
                  type="submit"
                  className="w-full rounded-xl bg-orange-600 hover:bg-orange-700 text-white py-3 text-sm font-semibold transition-colors cursor-pointer"
                >
                  Send Workshop Request
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
