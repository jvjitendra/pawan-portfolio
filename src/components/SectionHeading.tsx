import { motion } from 'framer-motion';
import { EDITORIAL_EASE, VIEWPORT_ONCE } from '../utils/motion';

interface SectionHeadingProps {
  indexNumber: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  dark?: boolean;
}

export function SectionHeading({
  indexNumber,
  eyebrow,
  title,
  subtitle,
  dark = false
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
      className="mb-10 sm:mb-14"
    >
      <div className="flex items-center gap-3 mb-3.5">
        <span
          className={`font-display text-xs font-bold tracking-[0.18em] ${
            dark ? 'text-[#d9a477]' : 'text-[#252321]'
          }`}
        >
          {indexNumber}
        </span>
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.5, delay: 0.1, ease: EDITORIAL_EASE }}
          style={{ transformOrigin: 'left' }}
          className={`h-px w-10 ${dark ? 'bg-[#d9a477]/70' : 'bg-[#252321]/30'}`}
          aria-hidden="true"
        />
        <span
          className={`text-xs font-semibold uppercase tracking-[0.2em] ${
            dark ? 'text-[#d9a477]/85' : 'text-[#252321]/70'
          }`}
        >
          {eyebrow}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-end">
        <h2
          className={`lg:col-span-7 font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-bold tracking-[-0.025em] leading-[1.1] ${
            dark ? 'text-[#f4f0e8]' : 'text-[#252321]'
          }`}
        >
          {title}
        </h2>
        {subtitle && (
          <p
            className={`lg:col-span-5 text-sm sm:text-base leading-relaxed ${
              dark ? 'text-[#d9a477]/85' : 'text-[#252321]/75'
            }`}
          >
            {subtitle}
          </p>
        )}
      </div>
    </motion.div>
  );
}
