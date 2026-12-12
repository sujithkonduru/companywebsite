import { ArrowLeft, CheckCircle2, ChevronDown, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Cinematic360Hero } from '../components/common/Cinematic360Hero';
import { Reveal } from '../components/common/Reveal';
import { SafeImage } from '../components/common/SafeImage';
import { SectionHeading } from '../components/common/SectionHeading';
import { PageTransition } from '../components/layout/PageTransition';
import { LAB_FAQS, LAB_KIT_ITEMS, LAB_PACKAGES, ROBOTIC_LAB_STEPS } from '../data/edtech';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function RoboticLabSetup() {
  useDocumentTitle({
    title: 'Robotic Lab Setup | STACKENZO EdTech',
    description:
      'Turnkey school and college Robotic Lab Setup packages, equipment kits, curriculum, faculty training, FAQs, and enquiry form.',
  });

  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [enquiryStatus, setEnquiryStatus] = useState<string | null>(null);

  const handleEnquiry = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setEnquiryStatus(
      'Enquiry validated. Connect VITE_CONTACT_API_URL in .env to submit lab setup requests to your backend.'
    );
  };

  return (
    <PageTransition>
      <Cinematic360Hero
        variant="edtech"
        badge="EdTech • Turnkey Robotics Lab Setup"
        badgeClass="border-orange-400/40 bg-orange-500/20 text-orange-200"
        title="Turnkey Robotic Lab Setup for Schools & Colleges."
        description="Complete infrastructure planning, hardware kits, semester-wise curriculum, faculty training, and annual support tailored for your institution."
        posterSrc="/images/edtech/coding-workshop.webp"
        topAction={
          <Link
            to="/edtech"
            className="inline-flex items-center gap-2 text-sm font-medium text-orange-300 hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to EdTech Wing</span>
          </Link>
        }
      />

      {/* Packages */}
      <section className="py-20 bg-white dark:bg-[#070B19]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Packages" title="Choose the Right Lab Tier." />

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {LAB_PACKAGES.map((pkg, idx) => (
              <Reveal key={pkg.name} delay={idx * 0.06}>
                <div className="rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 hover:border-orange-500 p-7 h-full flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-xs text-orange-600 dark:text-orange-400">{pkg.target}</span>
                    <h3 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">{pkg.name}</h3>
                    <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">{pkg.capacity}</div>
                    <ul className="mt-6 space-y-2.5">
                      {pkg.features.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                          <CheckCircle2 className="h-4 w-4 text-orange-500 mt-0.5 shrink-0" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6-Step Delivery & Gallery */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900/40 border-y border-slate-200 dark:border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              End-to-End Lab Implementation
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ROBOTIC_LAB_STEPS.map((s) => (
                <div key={s.step} className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4">
                  <div className="font-mono text-xs text-orange-600 dark:text-orange-400">{s.step}</div>
                  <div className="font-bold text-slate-900 dark:text-white mt-1">{s.title}</div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">{s.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 h-64">
              <SafeImage
                src="/images/edtech/coding-workshop.webp"
                alt="Robotic lab setup in action"
                containerClassName="h-full w-full"
              />
            </div>
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6">
              <h3 className="font-bold text-slate-900 dark:text-white mb-3">Included Hardware &amp; Kits</h3>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                {LAB_KIT_ITEMS.map((k) => (
                  <li key={k} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-orange-500 mt-0.5 shrink-0" />
                    <span>{k}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs & Enquiry Form */}
      <section className="py-20 bg-white dark:bg-[#070B19]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-6">
              Frequently Asked Questions
            </h2>
            {LAB_FAQS.map((faq, idx) => (
              <div
                key={faq.q}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-4 text-left font-semibold text-slate-900 dark:text-white cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${openFaq === idx ? 'rotate-180 text-orange-500' : ''}`}
                  />
                </button>
                {openFaq === idx && (
                  <div className="px-4 pb-4 text-sm text-slate-600 dark:text-slate-300">{faq.a}</div>
                )}
              </div>
            ))}
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                Request a Lab Setup Proposal
              </h2>
              <form onSubmit={handleEnquiry} className="mt-6 space-y-4">
                <input
                  required
                  type="text"
                  placeholder="Your Name & Designation"
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2.5 text-sm text-slate-900 dark:text-white"
                />
                <input
                  required
                  type="text"
                  placeholder="School / College Name"
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2.5 text-sm text-slate-900 dark:text-white"
                />
                <input
                  required
                  type="email"
                  placeholder="Email Address"
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2.5 text-sm text-slate-900 dark:text-white"
                />
                <select className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2.5 text-sm text-slate-900 dark:text-white">
                  {LAB_PACKAGES.map((p) => (
                    <option key={p.name} value={p.name}>
                      {p.name}
                    </option>
                  ))}
                </select>
                <textarea
                  rows={3}
                  placeholder="Approximate student count or lab requirements..."
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2.5 text-sm text-slate-900 dark:text-white"
                />
                {enquiryStatus && (
                  <p className="text-xs text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/50 p-3 rounded-lg">
                    {enquiryStatus}
                  </p>
                )}
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 w-full rounded-xl bg-orange-600 hover:bg-orange-700 text-white py-3 text-sm font-semibold transition-colors cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  <span>Submit Lab Enquiry</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
