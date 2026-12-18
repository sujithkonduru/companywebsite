import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { COMPANY_INFO } from '../../data/navigation';

interface ActionLink {
  label: string;
  to: string;
  external?: boolean;
  primary?: boolean;
}

interface StructuredReply {
  badge: string;
  title: string;
  summary: string;
  points?: string[];
  showAddressCard?: boolean;
  actions?: ActionLink[];
}

interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  userText?: string;
  reply?: StructuredReply;
}

const QUICK_PROMPTS = [
  'I am a student / college',
  'Need AI, Vision, or IoT R&D',
  'Build a website, app, or SaaS',
  'Office address & directions',
  'Team & leadership',
  'How Stackenzo works',
];

function resolveStackenzoResponse(rawQuery: string): StructuredReply {
  const q = rawQuery.toLowerCase();

  // 1. Address, Location, Map, Contact
  if (
    /address|location|where|map|direction|nellore|harinath|office|contact|phone|email|call|reach/.test(
      q
    )
  ) {
    return {
      badge: 'Headquarters & Contact',
      title: 'Visit or Contact Stackenzo',
      summary:
        'Our headquarters is located in Harinathpuram, Nellore. Use the directions link below for turn-by-turn navigation.',
      showAddressCard: true,
      actions: [
        {
          label: 'Get Google Maps Directions',
          to: COMPANY_INFO.mapDirectionsUrl,
          external: true,
          primary: true,
        },
        { label: 'Contact Form', to: '/contact' },
      ],
    };
  }

  // 2. Student / EdTech / Workshops / Robotics Labs / Internships
  if (
    /student|college|school|learn|intern|workshop|bootcamp|robot|stem|edtech|lab|training|course|skill/.test(
      q
    )
  ) {
    return {
      badge: 'Recommended · EdTech Wing',
      title: 'Hands-On Learning, Internships & Robotics Labs',
      summary:
        'For students, schools, and colleges, Stackenzo EdTech bridges classroom theory with real engineering.',
      points: [
        'College workshops & intensive technical bootcamps',
        'Mentored real-world project internships',
        'SkillEngine career-readiness assessments',
        'Turnkey School & College Robotic Lab Setups',
      ],
      actions: [
        { label: 'Go to EdTech Wing', to: '/edtech', primary: true },
        { label: 'Robotic Lab Setup', to: '/edtech/robotic-lab-setup' },
      ],
    };
  }

  // 3. R&D / AI / Computer Vision / Embedded / Hardware / EyeVision
  if (
    /r&d|rnd|research|ai|ml|vision|eyevision|embedded|iot|hardware|sensor|esp32|prototype|pcb|automation/.test(
      q
    )
  ) {
    return {
      badge: 'Recommended · R&D Lab',
      title: 'Applied AI, Computer Vision & Hardware R&D',
      summary:
        'Our R&D Lab (led by Charan) builds and validates experimental AI and embedded systems.',
      points: [
        'EyeVision: Real-time computer vision & edge inspection',
        'SkillEngine: AI-powered evaluation intelligence',
        'Embedded & IoT: ESP32, firmware, PCB & sensor integration',
      ],
      actions: [
        { label: 'Explore R&D Lab', to: '/rnd', primary: true },
        { label: 'R&D Case Studies', to: '/projects' },
      ],
    };
  }

  // 4. Business / Startup / IT Services / Web / Mobile / SaaS / ERP / HMS / HRM
  if (
    /business|startup|company|enterprise|industry|website|web|app|mobile|saas|software|cloud|devops|erp|hms|hrm|car24|attendance|it|service|mvp/.test(
      q
    )
  ) {
    return {
      badge: 'Recommended · IT Services Wing',
      title: 'Websites, Mobile Apps & Cloud SaaS Delivery',
      summary:
        'For businesses, startups, and enterprises, our IT Services wing engineers scalable production software.',
      points: [
        'Custom websites, mobile apps & multi-tenant Cloud SaaS',
        'Delivered platforms: HMS, HRM, IRCSAttendance & Car24Travels',
        'Clean architecture, automated QA & CI/CD reliability',
      ],
      actions: [
        { label: 'Explore IT Services', to: '/services', primary: true },
        { label: 'View Case Studies', to: '/projects' },
      ],
    };
  }

  // 5. Team / Leadership / Founders / Org Chart
  if (
    /team|leader|founder|md|ceo|syamanth|thoufiq|cyril|charan|sujith|chaithanya|org|who/.test(q)
  ) {
    return {
      badge: 'Leadership & People',
      title: 'Meet the Team Behind Stackenzo',
      summary:
        'Executive Leadership, Wing Heads, and Core Engineers united across EdTech, R&D, and IT Services.',
      points: [
        'Executive: Syamanth Vishnu (MD) & Shaik Thoufiq (Additional CEO)',
        'Wing Heads: Cyril (EdTech) & Charan (R&D)',
        'Core Engineering: Sujith & Chaithanya (IT Services)',
      ],
      actions: [
        { label: 'Open Team & Org Matrix', to: '/team', primary: true },
        { label: 'About Stackenzo', to: '/about' },
      ],
    };
  }

  // 6. About / Structure / Methodology / Mission / Vision / Benefits
  if (/about|structure|methodology|how|mission|vision|benefit|stackenzo|what is|explain/.test(q)) {
    return {
      badge: 'Company Overview',
      title: 'Closed-Loop Structure & 4-Stage Methodology',
      summary:
        'Stackenzo Private Limited (incorporated Dec 2025, Nellore) connects three wings in a continuous cycle.',
      points: [
        'R&D Invents → IT Services Scales → EdTech Empowers',
        '4-Stage Methodology: Discover, Prototype, Engineer, Deploy & Train',
        'Tailored value for Students, Industries, and Businesses',
      ],
      actions: [
        { label: 'Read Full About Page', to: '/about', primary: true },
        { label: 'Contact Us', to: '/contact' },
      ],
    };
  }

  // Fallback smart routing overview
  return {
    badge: 'Stackenzo Wing Router',
    title: 'Choose Your Destination',
    summary: 'Tell me your goal and I will guide you to the right wing:',
    points: [
      'Students & Colleges → EdTech (Workshops, Internships & Labs)',
      'AI & Hardware Prototypes → R&D Lab (EyeVision & IoT)',
      'Web, Mobile & SaaS → IT Services (Enterprise Delivery)',
    ],
    actions: [
      { label: 'EdTech Wing', to: '/edtech' },
      { label: 'R&D Lab', to: '/rnd' },
      { label: 'IT Services', to: '/services' },
      { label: 'Address & Contact', to: '/contact' },
    ],
  };
}

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  reply: {
    badge: 'Stackenzo AI Guide',
    title: 'How can I route you today?',
    summary:
      'Share your goal—whether you are a student, industry partner, or business—and I will point you to the right wing or share our Nellore office details.',
    actions: [
      { label: 'EdTech (Students)', to: '/edtech', primary: true },
      { label: 'R&D Lab', to: '/rnd' },
      { label: 'IT Services', to: '/services' },
    ],
  },
};

export function AskStackenzoAI() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  const sendPrompt = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      userText: trimmed,
    };
    const botMsg: ChatMessage = {
      id: `bot-${Date.now() + 1}`,
      role: 'assistant',
      reply: resolveStackenzoResponse(trimmed),
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendPrompt(input);
  };

  const handleActionClick = (action: ActionLink) => {
    if (action.external) {
      window.open(action.to, '_blank', 'noopener,noreferrer');
      return;
    }
    navigate(action.to);
    setOpen(false);
  };

  return (
    <>
      {/* Floating Ask AI Trigger Button */}
      <motion.button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? 'Close Stackenzo AI assistant' : 'Ask Stackenzo AI'}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E8450A] to-[#C8963E] px-4 py-3 text-xs sm:text-sm font-semibold text-white shadow-[0_10px_28px_rgba(232,69,10,0.4)] hover:brightness-110 transition-all cursor-pointer"
      >
        {open ? <X className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
        <span>{open ? 'Close AI' : 'Ask AI'}</span>
      </motion.button>

      {/* AI Assistant Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.95 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-label="Ask Stackenzo AI Guide"
            className="fixed bottom-20 right-4 sm:right-5 z-50 w-[calc(100vw-2rem)] sm:w-[420px] max-h-[78vh] flex flex-col rounded-3xl bg-white/95 dark:bg-[#0B1022]/95 backdrop-blur-2xl border border-slate-200 dark:border-slate-800 shadow-[0_24px_70px_-15px_rgba(0,0,0,0.55)] overflow-hidden"
          >
            {/* Header */}
            <div className="px-5 py-3.5 bg-gradient-to-r from-[#0A0E1C] via-[#121933] to-[#1A1320] text-white flex items-center justify-between border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#E8450A] to-[#C8963E] shadow-sm">
                  <Sparkles className="h-4 w-4 text-white" />
                </div>
                <div>
                  <div className="text-sm font-bold leading-tight">Stackenzo AI Guide</div>
                  <div className="text-[10px] font-mono text-[#C8963E] flex items-center gap-1.5 mt-0.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Wing Router &amp; Assistant
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setMessages([INITIAL_MESSAGE])}
                  aria-label="Reset conversation"
                  title="Reset conversation"
                  className="rounded-lg p-1.5 text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close AI panel"
                  className="rounded-lg p-1.5 text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Structured Messages Thread */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg) =>
                msg.role === 'user' ? (
                  <div key={msg.id} className="flex justify-end">
                    <div className="max-w-[82%] rounded-2xl rounded-br-sm bg-gradient-to-r from-[#E8450A] to-[#C8963E] px-3.5 py-2 text-xs sm:text-sm font-medium text-white shadow-xs">
                      {msg.userText}
                    </div>
                  </div>
                ) : (
                  msg.reply && (
                    <div
                      key={msg.id}
                      className="rounded-2xl bg-slate-50 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 p-4 space-y-3 shadow-xs"
                    >
                      {/* Badge */}
                      <span className="inline-block rounded-full bg-[#E8450A]/12 border border-[#E8450A]/30 px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider text-[#E8450A] dark:text-[#FF8A5B]">
                        {msg.reply.badge}
                      </span>

                      {/* Title & Summary */}
                      <div>
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                          {msg.reply.title}
                        </h4>
                        <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                          {msg.reply.summary}
                        </p>
                      </div>

                      {/* Structured Bullet Points */}
                      {msg.reply.points && msg.reply.points.length > 0 && (
                        <ul className="space-y-1.5 pt-1 border-t border-slate-200/70 dark:border-slate-800">
                          {msg.reply.points.map((pt) => (
                            <li
                              key={pt}
                              className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-200"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5 text-[#E8450A] mt-0.5 shrink-0" />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {/* Structured Address Card */}
                      {msg.reply.showAddressCard && (
                        <div className="rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 p-3 space-y-2 text-xs">
                          <div className="flex items-start gap-2 text-slate-700 dark:text-slate-200">
                            <MapPin className="h-3.5 w-3.5 text-[#E8450A] mt-0.5 shrink-0" />
                            <span>{COMPANY_INFO.address}</span>
                          </div>
                          <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
                            <Phone className="h-3.5 w-3.5 text-[#C8963E] shrink-0" />
                            <span>{COMPANY_INFO.phone}</span>
                          </div>
                          <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
                            <Mail className="h-3.5 w-3.5 text-sky-500 shrink-0" />
                            <span>{COMPANY_INFO.email}</span>
                          </div>
                        </div>
                      )}

                      {/* Structured Route Action Buttons */}
                      {msg.reply.actions && msg.reply.actions.length > 0 && (
                        <div className="pt-1 flex flex-wrap gap-2">
                          {msg.reply.actions.map((action) => (
                            <button
                              key={action.label}
                              type="button"
                              onClick={() => handleActionClick(action)}
                              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-[11px] font-semibold transition-all cursor-pointer ${
                                action.primary
                                  ? 'bg-gradient-to-r from-[#E8450A] to-[#C8963E] text-white shadow-xs hover:brightness-110'
                                  : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-[#E8450A]'
                              }`}
                            >
                              <span>{action.label}</span>
                              {action.external ? (
                                <ExternalLink className="h-3 w-3 shrink-0" />
                              ) : (
                                <ArrowRight className="h-3 w-3 shrink-0" />
                              )}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )
                )
              )}
            </div>

            {/* Quick Suggestion Chips */}
            <div className="px-4 py-2 border-t border-slate-200/70 dark:border-slate-800 flex gap-1.5 overflow-x-auto">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendPrompt(prompt)}
                  className="shrink-0 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-[#E8450A]/15 hover:text-[#E8450A] border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-[10px] font-mono text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className="p-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-900/90 flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about EdTech, R&D, IT, or address..."
                aria-label="Ask Stackenzo AI"
                className="flex-1 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#E8450A]"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                aria-label="Send question"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-[#E8450A] to-[#C8963E] text-white disabled:opacity-40 cursor-pointer transition-opacity"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
