import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Full-body articulated humanoid robot displayed in the Home hero
 * whenever the EdTech Wing showcase is active.
 */
export function EdTechHumanoidRobot() {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, x: 40, scale: 0.92 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={reducedMotion ? undefined : { opacity: 0, x: 30, scale: 0.94 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex flex-col items-center justify-center select-none pointer-events-none"
      aria-hidden="true"
    >
      {/* Warm Rim Light Behind Humanoid */}
      <div className="absolute inset-0 -m-6 rounded-full bg-[#E8450A]/20 blur-[90px]" />

      {/* Full-Body Weight Shift & Breathing Container */}
      <motion.div
        animate={
          reducedMotion
            ? undefined
            : {
                y: [0, -6, 0],
                rotate: [-0.8, 0.8, -0.8],
              }
        }
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        className="relative z-10"
      >
        <svg
          width="320"
          height="420"
          viewBox="0 0 260 360"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-56 sm:w-68 lg:w-80 h-auto drop-shadow-[0_24px_40px_rgba(0,0,0,0.65)]"
        >
          <defs>
            <linearGradient id="hum-titanium" x1="60" y1="20" x2="200" y2="330" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F8FAFC" />
              <stop offset="35%" stopColor="#CBD5E1" />
              <stop offset="75%" stopColor="#64748B" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>

            <linearGradient id="hum-carbon" x1="80" y1="40" x2="180" y2="300" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1E293B" />
              <stop offset="55%" stopColor="#0F172A" />
              <stop offset="100%" stopColor="#020617" />
            </linearGradient>

            <linearGradient id="hum-visor" x1="95" y1="30" x2="165" y2="68" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0F172A" />
              <stop offset="50%" stopColor="#050811" />
              <stop offset="100%" stopColor="#1E293B" />
            </linearGradient>

            <radialGradient id="hum-joint" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#94A3B8" />
              <stop offset="60%" stopColor="#334155" />
              <stop offset="100%" stopColor="#0F172A" />
            </radialGradient>

            <radialGradient id="hum-core" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FDF0E6" />
              <stop offset="45%" stopColor="#E8450A" />
              <stop offset="100%" stopColor="#9A2B04" />
            </radialGradient>

            <radialGradient id="hum-eye" cx="40%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#E0F2FE" />
              <stop offset="55%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#0284C7" />
            </radialGradient>

            <linearGradient id="hum-pad" x1="50" y1="335" x2="210" y2="355" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E8450A" stopOpacity="0.15" />
              <stop offset="50%" stopColor="#C8963E" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#E8450A" stopOpacity="0.15" />
            </linearGradient>
          </defs>

          {/* Holographic Floor Projection Pad */}
          <ellipse cx="130" cy="342" rx="76" ry="12" fill="url(#hum-pad)" stroke="#E8450A" strokeOpacity="0.45" strokeWidth="1.2" />
          <ellipse cx="130" cy="342" rx="48" ry="6" fill="#000000" opacity="0.4" />

          {/* LEFT LEG (Hip -> Thigh -> Knee -> Shin -> Boot) */}
          <motion.g
            style={{ transformOrigin: '112px 198px' }}
            animate={reducedMotion ? undefined : { rotate: [0, 1.5, 0, -1.5, 0] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <circle cx="112" cy="198" r="9" fill="url(#hum-joint)" />
            {/* Thigh */}
            <path d="M104 202H120L117 258H105L104 202Z" fill="url(#hum-titanium)" stroke="#F8FAFC" strokeOpacity="0.4" />
            <rect x="108" y="212" width="6" height="36" rx="3" fill="url(#hum-carbon)" />
            {/* Knee Actuator */}
            <circle cx="111" cy="260" r="8" fill="url(#hum-joint)" />
            <circle cx="111" cy="260" r="3" fill="#C8963E" />
            {/* Shin */}
            <path d="M104 266H118L115 324H105L104 266Z" fill="url(#hum-titanium)" stroke="#F8FAFC" strokeOpacity="0.4" />
            <line x1="111" y1="274" x2="111" y2="314" stroke="#E8450A" strokeWidth="2" strokeLinecap="round" />
            {/* Articulated Foot */}
            <path d="M96 326C96 322 101 320 110 320H118C121 320 123 324 123 328V336H94V330C94 328 95 327 96 326Z" fill="url(#hum-carbon)" stroke="#94A3B8" strokeWidth="1.2" />
          </motion.g>

          {/* RIGHT LEG */}
          <motion.g
            style={{ transformOrigin: '148px 198px' }}
            animate={reducedMotion ? undefined : { rotate: [0, -1.5, 0, 1.5, 0] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <circle cx="148" cy="198" r="9" fill="url(#hum-joint)" />
            {/* Thigh */}
            <path d="M140 202H156L155 258H143L140 202Z" fill="url(#hum-titanium)" stroke="#F8FAFC" strokeOpacity="0.4" />
            <rect x="146" y="212" width="6" height="36" rx="3" fill="url(#hum-carbon)" />
            {/* Knee Actuator */}
            <circle cx="149" cy="260" r="8" fill="url(#hum-joint)" />
            <circle cx="149" cy="260" r="3" fill="#C8963E" />
            {/* Shin */}
            <path d="M142 266H156L155 324H145L142 266Z" fill="url(#hum-titanium)" stroke="#F8FAFC" strokeOpacity="0.4" />
            <line x1="149" y1="274" x2="149" y2="314" stroke="#E8450A" strokeWidth="2" strokeLinecap="round" />
            {/* Articulated Foot */}
            <path d="M137 328C137 324 139 320 142 320H150C159 320 164 322 164 326C165 327 166 328 166 330V336H137V328Z" fill="url(#hum-carbon)" stroke="#94A3B8" strokeWidth="1.2" />
          </motion.g>

          {/* PELVIS & WAIST HYDRAULIC */}
          <path d="M101 182H159L152 204H108L101 182Z" fill="url(#hum-carbon)" stroke="#64748B" strokeWidth="1.2" />
          <rect x="114" y="166" width="32" height="18" rx="4" fill="url(#hum-carbon)" />
          <line x1="122" y1="168" x2="122" y2="182" stroke="#475569" strokeWidth="2" />
          <line x1="138" y1="168" x2="138" y2="182" stroke="#475569" strokeWidth="2" />

          {/* LEFT ARM (Gesturing / Balancing) */}
          <motion.g
            style={{ transformOrigin: '86px 102px' }}
            animate={reducedMotion ? undefined : { rotate: [4, -6, 4] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
          >
            {/* Shoulder */}
            <circle cx="86" cy="102" r="10.5" fill="url(#hum-joint)" />
            <circle cx="86" cy="102" r="4" fill="#E8450A" />
            {/* Upper Arm */}
            <path d="M80 108L66 150" stroke="url(#hum-titanium)" strokeWidth="13" strokeLinecap="round" />
            {/* Elbow + Forearm */}
            <motion.g
              style={{ transformOrigin: '66px 150px' }}
              animate={reducedMotion ? undefined : { rotate: [-12, 6, -12] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <circle cx="66" cy="150" r="7.5" fill="url(#hum-joint)" />
              <path d="M66 150L54 188" stroke="url(#hum-titanium)" strokeWidth="11" strokeLinecap="round" />
              <circle cx="54" cy="188" r="5.5" fill="url(#hum-joint)" />
              {/* Hand */}
              <rect x="46" y="191" width="14" height="15" rx="4" fill="url(#hum-carbon)" stroke="#94A3B8" strokeWidth="1" />
              <line x1="49" y1="206" x2="48" y2="214" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="53" y1="207" x2="53" y2="216" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="57" y1="206" x2="58" y2="214" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" />
            </motion.g>
          </motion.g>

          {/* RIGHT ARM (Raised & Waving Greeting) */}
          <motion.g
            style={{ transformOrigin: '174px 102px' }}
            animate={reducedMotion ? undefined : { rotate: [-10, 14, -10] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          >
            {/* Shoulder */}
            <circle cx="174" cy="102" r="10.5" fill="url(#hum-joint)" />
            <circle cx="174" cy="102" r="4" fill="#C8963E" />
            {/* Upper Arm Raised */}
            <path d="M178 98L204 72" stroke="url(#hum-titanium)" strokeWidth="13" strokeLinecap="round" />
            {/* Elbow + Forearm Wave */}
            <motion.g
              style={{ transformOrigin: '204px 72px' }}
              animate={reducedMotion ? undefined : { rotate: [-16, 18, -16] }}
              transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
            >
              <circle cx="204" cy="72" r="7.5" fill="url(#hum-joint)" />
              <path d="M204 72L212 36" stroke="url(#hum-titanium)" strokeWidth="11" strokeLinecap="round" />
              <circle cx="212" cy="36" r="5.5" fill="url(#hum-joint)" />
              {/* Articulated Waving Hand */}
              <rect x="204" y="20" width="16" height="15" rx="4.5" fill="url(#hum-carbon)" stroke="#CBD5E1" strokeWidth="1.2" />
              <line x1="207" y1="20" x2="205" y2="11" stroke="#E2E8F0" strokeWidth="2.6" strokeLinecap="round" />
              <line x1="211" y1="19" x2="211" y2="9" stroke="#F8FAFC" strokeWidth="2.6" strokeLinecap="round" />
              <line x1="215" y1="20" x2="217" y2="11" stroke="#E2E8F0" strokeWidth="2.6" strokeLinecap="round" />
              <line x1="219" y1="23" x2="224" y2="17" stroke="#CBD5E1" strokeWidth="2.4" strokeLinecap="round" />
              <circle cx="212" cy="27" r="2.6" fill="#E8450A" />
            </motion.g>
          </motion.g>

          {/* SCULPTED HUMANOID TORSO */}
          <path
            d="M88 94C88 86 96 82 106 82H154C164 82 172 86 172 94L163 164C162 170 156 174 148 174H112C104 174 98 170 97 164L88 94Z"
            fill="url(#hum-titanium)"
            stroke="#F8FAFC"
            strokeOpacity="0.55"
            strokeWidth="1.4"
          />
          {/* Carbon Chest Insert */}
          <path
            d="M98 94H162L157 148C156 153 152 156 146 156H114C108 156 104 153 103 148L98 94Z"
            fill="url(#hum-carbon)"
          />
          {/* Chest Energy Core */}
          <circle cx="130" cy="118" r="14" fill="#020617" stroke="#475569" strokeWidth="2" />
          <circle cx="130" cy="118" r="9.5" fill="url(#hum-core)" />
          <circle cx="130" cy="118" r="3.5" fill="#FFFFFF" opacity="0.9" />
          {/* Rib LED Strips */}
          <line x1="106" y1="138" x2="118" y2="138" stroke="#C8963E" strokeWidth="2" strokeLinecap="round" />
          <line x1="142" y1="138" x2="154" y2="138" stroke="#C8963E" strokeWidth="2" strokeLinecap="round" />

          {/* NECK & ARTICULATED HEAD */}
          <rect x="119" y="68" width="22" height="16" rx="4" fill="url(#hum-carbon)" />
          <motion.g
            style={{ transformOrigin: '130px 70px' }}
            animate={reducedMotion ? undefined : { rotate: [-3.5, 3.5, -3.5] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            {/* Ear Sensors */}
            <rect x="94" y="39" width="7" height="18" rx="3.5" fill="url(#hum-joint)" />
            <rect x="159" y="39" width="7" height="18" rx="3.5" fill="url(#hum-joint)" />
            <circle cx="96.5" cy="48" r="2" fill="#E8450A" />
            <circle cx="163.5" cy="48" r="2" fill="#C8963E" />

            {/* Antenna */}
            <rect x="128.5" y="13" width="3" height="13" rx="1.5" fill="#94A3B8" />
            <circle cx="130" cy="11" r="4.2" fill="url(#hum-core)" />

            {/* Sculpted Head */}
            <rect
              x="99"
              y="24"
              width="62"
              height="46"
              rx="20"
              fill="url(#hum-titanium)"
              stroke="#F8FAFC"
              strokeOpacity="0.6"
              strokeWidth="1.4"
            />
            {/* Glass Visor */}
            <rect
              x="105"
              y="32"
              width="50"
              height="27"
              rx="12"
              fill="url(#hum-visor)"
              stroke="#334155"
              strokeWidth="1.6"
            />
            {/* Visor Reflection */}
            <path
              d="M110 35C120 33 138 33 149 37C136 39 120 40 109 42C108 39 108.5 36.5 110 35Z"
              fill="#FFFFFF"
              opacity="0.16"
            />

            {/* Optical Eyes */}
            <circle cx="118" cy="45" r="5.5" fill="#020617" stroke="#1E293B" strokeWidth="1" />
            <circle cx="118" cy="45" r="4" fill="url(#hum-eye)" />
            <circle cx="116.8" cy="43.8" r="1.2" fill="#FFFFFF" opacity="0.9" />

            <circle cx="142" cy="45" r="5.5" fill="#020617" stroke="#1E293B" strokeWidth="1" />
            <circle cx="142" cy="45" r="4" fill="url(#hum-eye)" />
            <circle cx="140.8" cy="43.8" r="1.2" fill="#FFFFFF" opacity="0.9" />

            {/* Voice Equalizer Smile */}
            <path
              d="M122 53.5C126 56 134 56 138 53.5"
              stroke="#C8963E"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </motion.g>
        </svg>
      </motion.div>
    </motion.div>
  );
}
