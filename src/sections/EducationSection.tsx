import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { AnimatedNumber } from '../components/AnimatedNumber';
import { JellyCard } from '../components/EditorialMotion';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { profileData } from '../data/profile';
import { EDITORIAL_EASE, VIEWPORT_ONCE } from '../utils/motion';

export function EducationSection() {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 82%', 'end 65%']
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="education" className="bg-[#FFFFFF] py-20 sm:py-28 border-b border-[#252321]/10">
      <div className="editorial-container">
        <SectionHeading
          indexNumber="02"
          eyebrow="Academic Background"
          title="Education"
          subtitle="Academic progression from CBSE and JAC schooling through a completed BBA in General Management at Manipal University Jaipur."
        />

        <div ref={timelineRef} className="relative pl-6 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute left-2 sm:left-3.5 top-3 bottom-3 w-0.5 bg-[#252321]/12"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
            className="absolute left-2 sm:left-3.5 top-3 bottom-3 w-0.5 bg-[#d9a477]"
          />

          <div className="space-y-8 sm:space-y-10">
            {profileData.education.map((edu, index) => (
              <Reveal key={edu.id} delay={index * 0.08} className="relative">
                <motion.span
                  aria-hidden="true"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.4, delay: index * 0.08, ease: EDITORIAL_EASE }}
                  className="absolute -left-[22px] sm:-left-[34px] top-6 h-3.5 w-3.5 rounded-full border-2 border-[#FFFFFF] bg-[#d9a477]"
                />

                <JellyCard>
                  <motion.article
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                    className="rounded-2xl bg-[#FFFFFF] p-6 sm:p-8 border border-[#252321]/10 border-t-4 border-t-[#d9a477] hover:border-t-[#d9a477] transition-colors shadow-[0_8px_28px_rgba(37,51,74,0.05)]"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                      <div className="lg:col-span-8">
                        <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#252321]">
                          <GraduationCap className="h-4 w-4 text-[#d9a477]" aria-hidden="true" />
                          <span>{edu.period}</span>
                          {edu.mode && (
                            <>
                              <span className="text-[#252321]/30">·</span>
                              <span className="text-[#252321]">{edu.mode}</span>
                            </>
                          )}
                          <span className="text-[#252321]/30">·</span>
                          <span className="text-[#252321]/70">{edu.status}</span>
                        </div>

                        <h3 className="mt-2.5 font-display text-2xl sm:text-[1.7rem] font-bold text-[#252321] leading-snug">
                          {edu.degree}
                          {edu.specialization ? ` — ${edu.specialization}` : ''}
                        </h3>

                        <p className="mt-1 text-base font-semibold text-[#252321]">
                          {edu.institution}
                        </p>
                        <p className="text-sm text-[#252321]/70">{edu.boardOrUniversity}</p>

                        <ul className="mt-5 space-y-2 text-sm text-[#252321]/85">
                          {edu.highlights.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2.5">
                              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#d9a477] shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Score Callout */}
                      <div className="lg:col-span-4 lg:text-right rounded-xl bg-[#d9a477]/22 p-5 border-l-4 border-[#d9a477] self-start">
                        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#252321]/70">
                          {edu.scoreLabel}
                        </p>
                        <p className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-[#252321]">
                          {edu.numericScore !== undefined ? (
                            <AnimatedNumber
                              value={edu.numericScore}
                              decimals={edu.id === 'bba-muj' ? 2 : 1}
                              suffix={` ${edu.scoreSuffix ?? ''}`}
                              durationMs={1150}
                              delayMs={index * 100}
                            />
                          ) : (
                            edu.scoreValue
                          )}
                        </p>
                        {edu.id === 'class-12-jac' && (
                          <p className="text-xs font-bold text-[#F28C28] mt-1">
                            <AnimatedNumber value={342} suffix=" / 500 Marks" durationMs={1100} />
                          </p>
                        )}
                        <p className="mt-1 text-xs text-[#59432F]/75">{edu.divisionOrResult}</p>
                      </div>
                    </div>

                    {edu.coursework && edu.coursework.length > 0 && (
                      <div className="mt-6 pt-5 border-t border-[#59432F]/12">
                        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#59432F]/70 mb-3">
                          Key Areas Studied
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {edu.coursework.map((course) => (
                            <span
                              key={course}
                              className="rounded-full bg-[#F5F0E8] px-3 py-1 text-xs font-medium text-[#59432F] hover:bg-[#075C4B] hover:text-white transition-colors"
                            >
                              {course}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.article>
                </JellyCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
