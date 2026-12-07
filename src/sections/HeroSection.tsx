import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Download, GraduationCap, Linkedin, MapPin } from 'lucide-react';
import { AnimatedNumber } from '../components/AnimatedNumber';
import { KineticText, MagneticButton, ParticleScatter } from '../components/EditorialMotion';
import { profileData } from '../data/profile';
import { EDITORIAL_EASE, maskLineReveal } from '../utils/motion';

const HERO_STATS = [
  {
    label: 'BBA SGPA',
    value: 8.32,
    decimals: 2,
    suffix: '/10',
    sublabel: 'Cumulative · 6 Semesters'
  },
  {
    label: 'SEMESTERS',
    value: 6,
    decimals: 0,
    suffix: '/6',
    sublabel: 'Completed Oct 2026'
  },
  {
    label: 'CLASS XII (JAC)',
    value: 68.4,
    decimals: 1,
    suffix: '%',
    sublabel: 'First Division · 2023'
  },
  {
    label: 'CLASS X (CBSE)',
    value: 62.8,
    decimals: 1,
    suffix: '%',
    sublabel: 'Secondary · 2020'
  }
];

export function HeroSection() {
  const { personal, contact } = profileData;
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-br from-[#FFFFFF] via-[#d9a477]/22 to-[#d9a477]/18 pt-24 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24 border-b border-[#252321]/10"
    >
      {/* Soft gradient composition & particle scatter */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#d9a477]/28 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#b85c38]/32 blur-3xl"
      />
      <ParticleScatter />

      <div className="editorial-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
              className="inline-flex items-center gap-2.5 rounded-2xl sm:rounded-full border border-[#252321]/15 bg-[#FFFFFF]/90 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#252321] shadow-xs mb-5"
            >
              <motion.span
                animate={shouldReduceMotion ? undefined : { rotate: [-8, 8, -8] }}
                transition={
                  shouldReduceMotion
                    ? undefined
                    : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }
                }
                style={{ transformOrigin: 'top center' }}
                className="h-2.5 w-2.5 rounded-full bg-[#d9a477] ring-2 ring-[#b85c38] shrink-0"
                aria-hidden="true"
              />
              <span>{personal.positioningBadge}</span>
            </motion.div>

            {/* Cinematic Kinetic Typography Title Reveal */}
            <div className="overflow-hidden">
              <motion.h1
                variants={maskLineReveal}
                initial="hidden"
                animate="visible"
                className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] xl:text-[4.1rem] font-extrabold tracking-[-0.03em] text-[#252321] leading-[1.06]"
                aria-label={personal.fullName}
              >
                <KineticText text={personal.fullName} />
              </motion.h1>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12, ease: EDITORIAL_EASE }}
              className="mt-4 space-y-1.5"
            >
              <p className="font-display text-lg sm:text-xl font-bold text-[#252321]">
                {personal.headline}
              </p>
              <p className="text-sm sm:text-base font-medium text-[#252321]/75">
                {personal.subHeadline}
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease: EDITORIAL_EASE }}
              className="mt-5 max-w-2xl text-sm sm:text-base text-[#252321]/85 leading-relaxed"
            >
              {personal.heroSummary}
            </motion.p>

            {/* Primary Actions with Magnetic CTA */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: EDITORIAL_EASE }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <MagneticButton>
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  href={contact.resumePdfPath}
                  download
                  className="inline-flex items-center gap-2 rounded-full bg-[#252321] px-6 py-3 text-sm font-semibold text-[#FFFFFF] shadow-sm hover:bg-[#d9a477] hover:text-[#252321] transition-colors"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download Resume
                </motion.a>
              </MagneticButton>

              <MagneticButton>
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#d9a477] px-6 py-3 text-sm font-semibold text-[#252321] hover:bg-[#b85c38] transition-colors"
                >
                  Contact Me
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </motion.a>
              </MagneticButton>

              <MagneticButton strength={0.16}>
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  href={contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#252321]/20 bg-[#FFFFFF] px-5 py-3 text-sm font-semibold text-[#252321] hover:border-[#d9a477] hover:bg-[#d9a477]/15 transition-colors"
                >
                  <Linkedin className="h-4 w-4 text-[#252321]" aria-hidden="true" />
                  LinkedIn
                </motion.a>
              </MagneticButton>
            </motion.div>

            {/* 4 Equal-Width Aligned Verified Statistics Columns */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.22, ease: EDITORIAL_EASE }}
              className="mt-10 pt-7 border-t border-[#252321]/12 grid grid-cols-2 sm:grid-cols-4 gap-5 sm:gap-6 items-start"
            >
              {HERO_STATS.map((stat, idx) => (
                <div key={stat.label} className="flex flex-col">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#252321]/65 whitespace-nowrap">
                    {stat.label}
                  </p>
                  <p className="mt-1.5 font-display text-2xl sm:text-[1.75rem] font-extrabold text-[#252321] leading-none">
                    <AnimatedNumber
                      value={stat.value}
                      decimals={stat.decimals}
                      suffix={stat.suffix}
                      durationMs={850}
                      delayMs={idx * 75}
                    />
                  </p>
                  <p className="mt-1.5 text-xs font-medium text-[#252321]/70 whitespace-nowrap">
                    {stat.sublabel}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column — Layered Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.14, ease: EDITORIAL_EASE }}
            className="lg:col-span-5 order-1 lg:order-2 flex flex-col items-center justify-center"
          >
            <div className="relative">
              {/* Layered depth ring */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-full border-2 border-dashed border-[#d9a477]/70"
              />
              <div className="relative w-60 h-60 sm:w-76 sm:h-76 lg:w-[360px] lg:h-[360px] xl:w-[390px] xl:h-[390px] rounded-full overflow-hidden border-[5px] border-[#FFFFFF] shadow-[0_22px_55px_rgba(37,51,74,0.14)] bg-[#d9a477]/40">
                <img
                  src={personal.portraitPath}
                  alt={`Portrait of ${personal.fullName}`}
                  className="h-full w-full object-cover object-top"
                  loading="eager"
                />
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.34, ease: EDITORIAL_EASE }}
              className="mt-7 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 rounded-full border border-[#252321]/15 bg-[#FFFFFF]/90 px-5 py-2.5 text-xs text-[#252321] shadow-xs"
            >
              <span className="inline-flex items-center gap-1.5 font-medium whitespace-nowrap">
                <MapPin className="h-3.5 w-3.5 text-[#d9a477] shrink-0" aria-hidden="true" />
                {personal.location}
              </span>
              <span className="hidden sm:inline text-[#252321]/25" aria-hidden="true">
                |
              </span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#252321] whitespace-nowrap">
                <GraduationCap className="h-3.5 w-3.5 text-[#252321] shrink-0" aria-hidden="true" />
                BBA (Completed Oct 2026) · Manipal University Jaipur
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
