import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { COMPANY_INFO, WING_DESTINATIONS } from '../../data/navigation';
import { GitHubIcon, InstagramIcon, LinkedInIcon } from '../common/SocialIcons';
import { StackenzoLogo } from '../common/StackenzoLogo';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#0A0E1C] text-slate-300 border-t border-white/10">
      {/* Subtle Animated Metallic/Glow Background */}
      <div
        aria-hidden="true"
        className="absolute -top-40 right-0 h-96 w-96 rounded-full bg-[#E8450A]/10 blur-[130px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-32 left-10 h-80 w-80 rounded-full bg-[#C8963E]/10 blur-[120px] pointer-events-none"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        {/* Oversized Brand Header */}
        <div className="pb-14 border-b border-white/10 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-4">
            <Link to="/" aria-label="Stackenzo Private Limited">
              <StackenzoLogo lightText />
            </Link>
            {/* <div className="text-2xl sm:text-4xl font-display font-bold tracking-tight text-white">
              {COMPANY_INFO.legalName.toUpperCase()}
            </div> */}
            {/* <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.25em] text-[#C8963E]">
              {COMPANY_INFO.tagline}
            </p> */}
          </div>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-[#E8450A] hover:bg-[#cf3c08] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(232,69,10,0.3)] transition-all self-start md:self-auto"
          >
            <span>Start a Conversation</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Links & Contact Grid */}
        <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Navigation */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-mono uppercase tracking-widest text-white mb-4">Navigation</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/" className="hover:text-[#E8450A] transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-[#E8450A] transition-colors">About</Link></li>
              <li><Link to="/projects" className="hover:text-[#E8450A] transition-colors">Our Work</Link></li>
              <li><Link to="/team" className="hover:text-[#E8450A] transition-colors">Our Team</Link></li>
              <li><Link to="/contact" className="hover:text-[#E8450A] transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Three Division Links (EdTech -> R&D -> IT Solutions) */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-mono uppercase tracking-widest text-white mb-4">
              Business Divisions
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a href={WING_DESTINATIONS.edtech.url} className="inline-flex items-center gap-1.5 hover:text-[#E8450A] transition-colors">
                  <span>01 · EdTech</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#C8963E]" />
                </a>
              </li>
              <li>
                <a href={WING_DESTINATIONS.rnd.url} className="inline-flex items-center gap-1.5 hover:text-[#E8450A] transition-colors">
                  <span>02 · Research &amp; Development</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#C8963E]" />
                </a>
              </li>
              <li>
                <Link to={WING_DESTINATIONS.it.url} className="inline-flex items-center gap-1.5 hover:text-[#E8450A] transition-colors">
                  <span>03 · IT Solutions</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#C8963E]" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Verified Contact Details */}
          <div className="lg:col-span-5">
            <h3 className="text-xs font-mono uppercase tracking-widest text-white mb-4">
              Contact Details
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-[#E8450A] mt-0.5 shrink-0" />
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-white transition-colors">
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-[#C8963E] mt-0.5 shrink-0" />
                <span>{COMPANY_INFO.phone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#E8450A] mt-0.5 shrink-0" />
                <a
                  href={COMPANY_INFO.mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {COMPANY_INFO.address}
                </a>
              </li>
            </ul>

            <div className="flex items-center gap-3 pt-5">
              <a
                href={COMPANY_INFO.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Stackenzo LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 hover:text-white hover:border-[#E8450A] transition-colors"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href={COMPANY_INFO.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Stackenzo Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 hover:text-white hover:border-[#E8450A] transition-colors"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={COMPANY_INFO.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Stackenzo GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 hover:text-white hover:border-[#C8963E] transition-colors"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>&copy; {CURRENT_YEAR} {COMPANY_INFO.legalName}. All rights reserved.</p>
          <p className="font-mono text-[#C8963E]">EdTech &bull; R&amp;D &bull; IT Solutions</p>
        </div>
      </div>
    </footer>
  );
}
