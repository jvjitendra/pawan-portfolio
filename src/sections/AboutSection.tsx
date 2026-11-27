import { motion } from 'framer-motion';
import { Briefcase, ArrowUpRight } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { profileData } from '../data/profile';
import { EDITORIAL_EASE, VIEWPORT_ONCE, fadeSlideUp, staggerContainer } from '../utils/motion';

export function AboutSection() {
  const { personal } = profileData;

  return (
    <section id="about" className="bg-[#FFFFFF] py-20 sm:py-28 border-b border-[#252321]/10">
      <div className="editorial-container">
        <SectionHeading
          indexNumber="01"
          eyebrow="About Me"
          title="Business fundamentals built on structured analysis and coordination."
          subtitle="Clear distinction between academic knowledge, practical tools, and entry-level career readiness."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Staggered Narrative */}
          <motion.div
            variants={staggerContainer(0.1, 0.05)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="lg:col-span-7 space-y-6"
          >
            {personal.aboutParagraphs.map((paragraph, idx) => (
              <motion.p
                key={idx}
                variants={fadeSlideUp(16, 0.5)}
                className="text-base sm:text-[17px] text-[#252321]/85 leading-[1.75]"
              >
                {paragraph}
              </motion.p>
            ))}

            <motion.div
              variants={fadeSlideUp(14, 0.5)}
              className="pt-5 border-t border-[#252321]/10 flex items-start gap-3"
            >
              <span className="mt-2 h-2 w-2 rounded-full bg-[#B85C38] shrink-0" />
              <p className="text-sm text-[#252321]/72 leading-relaxed">
                <strong className="font-semibold text-[#252321]">Career Stage Note:</strong>{' '}
                {personal.workExperienceNote}
              </p>
            </motion.div>
          </motion.div>

          {/* Clean Target Entry-Level Roles Column */}
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="border-t-2 border-[#B85C38] bg-[#F4F0E8]/75 p-7 sm:p-8">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-[#B85C38]">
                  <Briefcase className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <h3 className="font-display text-xs sm:text-sm font-bold uppercase tracking-[0.16em]">
                    Target Entry-Level Roles
                  </h3>
                </div>
                <span className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-[#252321]/75 whitespace-nowrap">
                  Entry-Level · BBA
                </span>
              </div>

              <motion.ul
                variants={staggerContainer(0.05, 0.1)}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                className="divide-y divide-[#252321]/10"
              >
                {personal.targetRoles.map((role, index) => (
                  <motion.li
                    key={role}
                    variants={fadeSlideUp(10, 0.4)}
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                    className="py-3 flex items-center justify-between text-sm font-medium text-[#252321] group"
                  >
                    <span className="flex items-center gap-3">
                      <span className="text-xs font-bold text-[#B85C38] tabular-nums">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="group-hover:text-[#B85C38] transition-colors">{role}</span>
                    </span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-[#252321]/45 group-hover:text-[#B85C38] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                      aria-hidden="true"
                    />
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
