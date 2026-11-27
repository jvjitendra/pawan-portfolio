import { motion } from 'framer-motion';
import { CalendarCheck2 } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { profileData } from '../data/profile';
import { EDITORIAL_EASE, VIEWPORT_ONCE, fadeSlideUp, staggerContainer } from '../utils/motion';

export function LeadershipSection() {
  return (
    <section id="leadership" className="bg-[#FFFFFF] py-20 sm:py-28 border-b border-[#252321]/10">
      <div className="editorial-container">
        <SectionHeading
          indexNumber="05"
          eyebrow="University Activities"
          title="Leadership & Event Coordination"
          subtitle="Organizational support across online university event scheduling, participant communication, and structured coordination."
        />

        {profileData.leadership.map((item) => (
          <div key={item.id} className="space-y-10">
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border-t-2 border-[#B85C38] pt-8">
                <div className="lg:col-span-7">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#B85C38]">
                    <motion.span whileHover={{ scale: 1.12, rotate: 4 }} className="inline-flex">
                      <CalendarCheck2 className="h-4 w-4" aria-hidden="true" />
                    </motion.span>
                    <span>{item.mode}</span>
                  </div>
                  <h3 className="mt-2.5 font-display text-2xl sm:text-3xl font-bold text-[#252321]">
                    {item.title} — {item.organization}
                  </h3>
                  <p className="mt-4 text-base text-[#252321]/85 leading-relaxed">{item.summary}</p>
                </div>

                <div className="lg:col-span-5 bg-[#F4F0E8] p-6">
                  <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#252321] mb-4">
                    Coordination Competencies
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {item.competencies.map((comp) => (
                      <motion.span
                        key={comp}
                        whileHover={{ y: -2 }}
                        transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                        className="rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-[#252321] border border-[#252321]/10 hover:border-[#B85C38] transition-colors"
                      >
                        {comp}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>

            {/* 4-Stage Animated Coordination Workflow Timeline */}
            <div className="relative pt-4">
              <div
                aria-hidden="true"
                className="hidden lg:block absolute top-10 left-0 right-0 h-0.5 bg-[#252321]/10"
              />
              <motion.div
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
                style={{ transformOrigin: 'left' }}
                className="hidden lg:block absolute top-10 left-0 right-0 h-0.5 bg-[#B85C38]"
              />

              <motion.div
                variants={staggerContainer(0.1)}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative"
              >
                {item.workflowStages.map((stage) => (
                  <motion.div
                    key={stage.step}
                    variants={fadeSlideUp(16, 0.45)}
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                    className="bg-[#F4F0E8]/75 p-6 relative border-t-2 border-[#252321]/15 lg:border-t-0"
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#252321] text-xs font-display font-bold text-[#F4F0E8] border-4 border-white shadow-xs">
                      {stage.step}
                    </span>
                    <h4 className="mt-4 font-display text-lg font-bold text-[#252321]">
                      {stage.title}
                    </h4>
                    <p className="mt-2 text-sm text-[#252321]/75 leading-relaxed">{stage.detail}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
