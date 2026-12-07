import { motion } from 'framer-motion';
import { BookOpen, Briefcase, Users, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { JellyCard } from '../components/EditorialMotion';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { profileData } from '../data/profile';
import { EDITORIAL_EASE, VIEWPORT_ONCE, fadeSlideUp, staggerContainer } from '../utils/motion';

export function AboutSection() {
  const { personal, leadership } = profileData;
  const primaryLeadership = leadership[0];

  return (
    <section id="about" className="bg-[#252321] text-[#FFFFFF] py-20 sm:py-28 border-b border-white/10">
      <div className="editorial-container">
        <SectionHeading
          indexNumber="01"
          eyebrow="About"
          title="Business fundamentals built on structured analysis and coordination."
          subtitle="Academic grounding in management, empirical research, and organizational support."
          dark
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {/* Tile 1: Business Fundamentals */}
          <Reveal delay={0.05} className="h-full">
            <JellyCard className="h-full">
              <div className="h-full flex flex-col justify-between rounded-2xl border-t-4 border-[#b85c38] bg-[#FFFFFF]/[0.04] border-x border-b border-white/10 p-7 sm:p-8">
                <div>
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <BookOpen className="h-4 w-4 text-[#d9a477] shrink-0" aria-hidden="true" />
                      <h3 className="font-display text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-[#FFFFFF]">
                        Business Fundamentals
                      </h3>
                    </div>
                    <span className="rounded-full bg-[#b85c38]/20 px-3 py-1 text-[11px] font-semibold text-[#d9a477] whitespace-nowrap">
                      BBA · 2023–2026
                    </span>
                  </div>

                  <motion.div
                    variants={staggerContainer(0.08, 0.04)}
                    initial="hidden"
                    whileInView="visible"
                    viewport={VIEWPORT_ONCE}
                    className="space-y-4"
                  >
                    {personal.aboutParagraphs.map((paragraph, idx) => (
                      <div key={idx}>
                        <p className="text-sm sm:text-[15px] text-[#f4f0e8]/90 leading-[1.7]">
                          {paragraph}
                        </p>
                      </div>
                    ))}
                  </motion.div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap gap-2">
                  {['Marketing Management', 'Business Research', 'Organizational Support'].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-[#252321] border border-[#d9a477]/20 px-2.5 py-1 text-xs font-medium text-[#d9a477]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </JellyCard>
          </Reveal>

          {/* Tile 2: Career Interests */}
          <Reveal delay={0.1} className="h-full">
            <JellyCard className="h-full">
              <div className="h-full flex flex-col justify-between rounded-2xl border-t-4 border-[#d9a477] bg-[#FFFFFF] text-[#252321] p-7 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.18)]">
                <div>
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 text-[#252321]">
                      <Briefcase className="h-4 w-4 text-[#b85c38] shrink-0" aria-hidden="true" />
                      <h3 className="font-display text-xs sm:text-sm font-bold uppercase tracking-[0.16em]">
                        Career Interests
                      </h3>
                    </div>
                    <span className="rounded-full bg-[#d9a477]/40 px-3 py-1 text-[11px] font-semibold text-[#252321] whitespace-nowrap">
                      BBA · Oct 2026
                    </span>
                  </div>

                  <motion.ul
                    variants={staggerContainer(0.05, 0.08)}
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
                          <span className="text-xs font-bold text-[#b85c38] tabular-nums">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span>{role}</span>
                        </span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 text-[#252321]/40 group-hover:text-[#b85c38] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                          aria-hidden="true"
                        />
                      </motion.li>
                    ))}
                  </motion.ul>
                </div>

                <div className="mt-6 pt-4 border-t border-[#252321]/10 flex items-center justify-between text-xs text-[#252321]/70">
                  <span>Open to entry-level &amp; graduate trainee roles</span>
                  <span className="font-semibold text-[#b85c38]">Immediate / 2026</span>
                </div>
              </div>
            </JellyCard>
          </Reveal>

          {/* Tile 3: Leadership & Coordination */}
          <Reveal delay={0.15} className="h-full">
            <JellyCard className="h-full">
              <div className="h-full flex flex-col justify-between rounded-2xl border-t-4 border-[#d9a477] bg-[#FFFFFF]/[0.04] border-x border-b border-white/10 p-7 sm:p-8">
                <div>
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <Users className="h-4 w-4 text-[#d9a477] shrink-0" aria-hidden="true" />
                      <h3 className="font-display text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-[#FFFFFF]">
                        Leadership &amp; Coordination
                      </h3>
                    </div>
                    <span className="rounded-full bg-[#d9a477]/15 px-3 py-1 text-[11px] font-semibold text-[#d9a477] whitespace-nowrap">
                      {primaryLeadership ? primaryLeadership.mode : 'Student Coordinator'}
                    </span>
                  </div>

                  <p className="text-sm sm:text-[15px] text-[#f4f0e8]/90 leading-[1.7] mb-5">
                    {primaryLeadership
                      ? primaryLeadership.summary
                      : 'Coordinated student initiatives, academic events, and cross-functional team workflows with structured communication.'}
                  </p>

                  {primaryLeadership && (
                    <ul className="space-y-2.5">
                      {primaryLeadership.resumeBullets.slice(0, 3).map((bullet, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm text-[#d9a477] leading-relaxed">
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#b85c38] shrink-0" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {primaryLeadership && (
                  <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap gap-2">
                    {primaryLeadership.competencies.slice(0, 3).map((comp) => (
                      <span
                        key={comp}
                        className="rounded-md bg-[#252321] border border-[#d9a477]/25 px-2.5 py-1 text-xs font-medium text-[#d9a477]"
                      >
                        {comp}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </JellyCard>
          </Reveal>

          {/* Tile 4: Career Readiness */}
          <Reveal delay={0.2} className="h-full">
            <JellyCard className="h-full">
              <div className="h-full flex flex-col justify-between rounded-2xl border-t-4 border-[#b85c38] bg-[#f4f0e8] text-[#252321] p-7 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.18)]">
                <div>
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 text-[#252321]">
                      <CheckCircle2 className="h-4 w-4 text-[#b85c38] shrink-0" aria-hidden="true" />
                      <h3 className="font-display text-xs sm:text-sm font-bold uppercase tracking-[0.16em]">
                        Career Readiness
                      </h3>
                    </div>
                    <span className="rounded-full bg-[#b85c38]/15 px-3 py-1 text-[11px] font-semibold text-[#b85c38] whitespace-nowrap">
                      Verified Profile
                    </span>
                  </div>

                  <p className="text-sm sm:text-[15px] text-[#252321]/90 leading-[1.7] mb-5">
                    {personal.workExperienceNote}
                  </p>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-[#FFFFFF] border border-[#d9a477] p-3.5">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#252321]/60">
                        Location
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#252321]">
                        {personal.location}
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#FFFFFF] border border-[#d9a477] p-3.5">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#252321]/60">
                        Languages
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#252321]">
                        English, Hindi
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#252321]/10 flex items-center justify-between text-xs text-[#252321]/75">
                  <span>Structured reporting &amp; office workflows</span>
                  <span className="font-semibold text-[#b85c38]">Ready to Contribute</span>
                </div>
              </div>
            </JellyCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
