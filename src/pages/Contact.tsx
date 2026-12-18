import { AlertCircle, CheckCircle2, Mail, MapPin, Navigation, Phone, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Button } from '../components/common/Button';
import { Cinematic360Hero } from '../components/common/Cinematic360Hero';
import { GitHubIcon, InstagramIcon, LinkedInIcon } from '../components/common/SocialIcons';
import { PageTransition } from '../components/layout/PageTransition';
import { COMPANY_INFO } from '../data/navigation';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

interface ContactFormState {
  name: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

type SubmissionState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'sent'; message: string }
  | { status: 'unconfigured'; message: string }
  | { status: 'error'; message: string };

export default function Contact() {
  useDocumentTitle({
    title: 'Contact Us | STACKENZO',
    description:
      'Reach out to Stackenzo for IT Services, EdTech & Robotic Lab Setups, or Research & Development collaborations.',
  });

  const [form, setForm] = useState<ContactFormState>({
    name: '',
    email: '',
    phone: '',
    interest: 'EdTech',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submission, setSubmission] = useState<SubmissionState>({ status: 'idle' });

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.phone.trim() || form.phone.trim().length < 7) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!form.message.trim() || form.message.trim().length < 15) {
      nextErrors.message = 'Please enter a message (at least 15 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const apiEndpoint = import.meta.env.VITE_CONTACT_API_URL as string | undefined;
    if (!apiEndpoint) {
      setSubmission({
        status: 'unconfigured',
        message:
          'Form validation succeeded. Configure VITE_CONTACT_API_URL in .env to dispatch inquiries to your backend.',
      });
      return;
    }

    setSubmission({ status: 'submitting' });
    try {
      const response = await fetch(apiEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      setSubmission({
        status: 'sent',
        message: 'Thank you! Your inquiry has been received by the Stackenzo team.',
      });
      setForm({ name: '', email: '', phone: '', interest: 'IT Services', message: '' });
    } catch (err) {
      setSubmission({
        status: 'error',
        message: err instanceof Error ? err.message : 'Unable to send inquiry right now.',
      });
    }
  };

  return (
    <PageTransition>
      <Cinematic360Hero
        variant="stackenzo"
        layout="split"
        badge="Contact Us"
        badgeClass="border-[#E8450A]/45 bg-[#E8450A]/20 text-[#FDF0E6]"
        title="Let’s Build Something Meaningful."
        description="Connect with our EdTech, R&D, or IT Services teams to start a project, workshop, or robotic lab setup."
        posterSrc="/images/hero/hero-main.webp"
        rightSlot={
          <div className="rounded-3xl bg-white/10 backdrop-blur-2xl border border-white/20 p-6 space-y-4">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#C8963E]">
              Direct Channels
            </div>
            <div>
              <div className="text-[11px] font-mono text-slate-400">Email</div>
              <div className="text-sm sm:text-base font-semibold text-white">{COMPANY_INFO.email}</div>
            </div>
            <div>
              <div className="text-[11px] font-mono text-slate-400">Phone</div>
              <div className="text-sm sm:text-base font-semibold text-white">{COMPANY_INFO.phone}</div>
            </div>
            <div>
              <div className="text-[11px] font-mono text-slate-400">Headquarters</div>
              <div className="text-xs sm:text-sm text-slate-200">{COMPANY_INFO.address}</div>
            </div>
          </div>
        }
      />

      <section className="py-16 sm:py-24 bg-white dark:bg-[#070B19]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 p-7 sm:p-10 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                    Name *
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your full name"
                    className="w-full rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 px-4 py-3 text-sm text-slate-900 dark:text-white focus:border-sky-500 focus:outline-none"
                  />
                  {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                    Email *
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@organization.com"
                    className="w-full rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 px-4 py-3 text-sm text-slate-900 dark:text-white focus:border-sky-500 focus:outline-none"
                  />
                  {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="phone" className="block text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                    Phone *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 px-4 py-3 text-sm text-slate-900 dark:text-white focus:border-sky-500 focus:outline-none"
                  />
                  {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone}</p>}
                </div>

                <div>
                  <label htmlFor="interest" className="block text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                    Interest *
                  </label>
                  <select
                    id="interest"
                    value={form.interest}
                    onChange={(e) => setForm({ ...form, interest: e.target.value })}
                    className="w-full rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 px-4 py-3 text-sm text-slate-900 dark:text-white focus:border-sky-500 focus:outline-none"
                  >
                    <option value="EdTech">EdTech</option>
                    <option value="R&D">R&amp;D</option>
                    <option value="IT Services">IT Services</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us about your project, workshop, lab setup, or R&D idea..."
                  className="w-full rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 px-4 py-3 text-sm text-slate-900 dark:text-white focus:border-sky-500 focus:outline-none resize-y"
                />
                {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message}</p>}
              </div>

              {submission.status === 'sent' && (
                <div className="rounded-lg border border-emerald-400/50 bg-emerald-50 dark:bg-emerald-950/40 p-4 flex items-start gap-3 text-sm text-emerald-800 dark:text-emerald-200">
                  <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
                  <span>{submission.message}</span>
                </div>
              )}
              {submission.status === 'unconfigured' && (
                <div className="rounded-lg border border-amber-400/50 bg-amber-50 dark:bg-amber-950/40 p-4 flex items-start gap-3 text-sm text-amber-800 dark:text-amber-200">
                  <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
                  <span>{submission.message}</span>
                </div>
              )}
              {submission.status === 'error' && (
                <div className="rounded-lg border border-red-400/50 bg-red-50 dark:bg-red-950/40 p-4 flex items-start gap-3 text-sm text-red-800 dark:text-red-200">
                  <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
                  <span>{submission.message}</span>
                </div>
              )}

              <Button type="submit" variant="primary" size="lg" disabled={submission.status === 'submitting'}>
                <Send className="h-4 w-4" />
                <span>{submission.status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
              </Button>
            </form>
          </div>

          {/* Info & Embedded Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 p-7 space-y-5">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Direct Channels</h2>
              <div className="space-y-4 text-sm text-slate-700 dark:text-slate-300">
                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-sky-500 mt-0.5 shrink-0" />
                  <span>{COMPANY_INFO.email}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-teal-500 mt-0.5 shrink-0" />
                  <span>{COMPANY_INFO.phone}</span>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-indigo-500 mt-0.5 shrink-0" />
                  <a
                    href={COMPANY_INFO.mapDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#E8450A] transition-colors"
                  >
                    {COMPANY_INFO.address}
                  </a>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center gap-3">
                <a
                  href={COMPANY_INFO.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-sky-600"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
                <a
                  href={COMPANY_INFO.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-orange-500"
                >
                  <InstagramIcon className="h-4 w-4" />
                </a>
                <a
                  href={COMPANY_INFO.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-purple-500"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 overflow-hidden">
              <div className="h-64 bg-slate-100 dark:bg-slate-900">
                <iframe
                  title="Stackenzo Office Location Map — Harinathpuram, Nellore, Andhra Pradesh"
                  src={COMPANY_INFO.mapEmbedUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-slate-200 dark:border-slate-800">
                <div className="text-xs text-slate-600 dark:text-slate-300">
                  <span className="font-semibold text-slate-900 dark:text-white block">
                    Stackenzo Office — Harinathpuram
                  </span>
                  <span>No. 5, 16-13-228, 5th Line (1st St), Nellore 524003</span>
                </div>
                <a
                  href={COMPANY_INFO.mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#E8450A] to-[#C8963E] px-4 py-2 text-xs font-semibold text-white shadow-sm hover:brightness-110 transition-all shrink-0"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  <span>Get Directions</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
