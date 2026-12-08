import { useState } from 'react';
import { AnimatedNumber } from '../components/AnimatedNumber';
import { motion } from 'framer-motion';
import { Award, CalendarCheck2, CheckCircle2, Users } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { profileData } from '../data/profile';
import { EDITORIAL_EASE, VIEWPORT_ONCE, fadeSlideUp, staggerContainer } from '../utils/motion';

function getBrandLogo(brand: string): { src: string; alt: string } | null {
  const b = brand.toLowerCase();
  if (b.includes('pepsi')) return { src: '/logos/pepsico.svg', alt: 'PepsiCo logo' };
  if (b.includes('nykaa')) return { src: '/logos/nykaa.svg', alt: 'Nykaa logo' };
  if (b.includes('lakm')) return { src: '/logos/lakme.png', alt: 'Lakmé logo' };
  if (b.includes('samsung')) return { src: '/logos/samsung.svg', alt: 'Samsung logo' };
  if (b.includes('hdfc')) return { src: '/logos/hdfc-mf.svg', alt: 'HDFC Mutual Fund logo' };
  return null;
}

export function LeadershipSection() {
  const { universityLeadership } = profileData;
  const [activeCampaignId, setActiveCampaignId] = useState<string>(
    universityLeadership.campaigns[0]?.id ?? ''
  );
  const activeCampaign =
    universityLeadership.campaigns.find((c) => c.id === activeCampaignId) ??
    universityLeadership.campaigns[0];
  const activeLogo = activeCampaign ? getBrandLogo(activeCampaign.brand) : null;

  return (
    <section id="leadership" className="bg-[#252321] text-[#FFFFFF] py-20 sm:py-28 border-b border-white/10">
      <div className="editorial-container">
        <SectionHeading
          indexNumber="05"
          eyebrow="University-Level Leadership"
          title="Campaign Operations, Talent Identification & Event Coordination"
          subtitle={universityLeadership.overview}
          dark
        />

        {/* University-Level Campaign Operations Metrics */}
        <Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {universityLeadership.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-xl bg-[#FFFFFF] text-[#252321] border-b-4 border-[#d9a477] p-5 shadow-md"
              >
                <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#252321]">
                  {(() => {
                    const rangeMatch = m.value.match(/^(\D*)(\d+)\s*[–-]\s*(\d+)(\D*)$/);
                    if (rangeMatch) {
                      return (
                        <>
                          {rangeMatch[1]}
                          <AnimatedNumber value={Number(rangeMatch[2])} />
                          –
                          <AnimatedNumber value={Number(rangeMatch[3])} />
                          {rangeMatch[4]}
                        </>
                      );
                    }
                    const singleMatch = m.value.match(/^(\D*)(\d+(?:\.\d+)?)(\D*)$/);
                    if (singleMatch) {
                      return (
                        <AnimatedNumber
                          value={Number(singleMatch[2])}
                          prefix={singleMatch[1]}
                          suffix={singleMatch[3]}
                        />
                      );
                    }
                    return m.value;
                  })()}
                </p>
                <p className="mt-1 text-xs font-bold uppercase tracking-wider text-[#252321]">
                  {m.label}
                </p>
                <p className="mt-0.5 text-xs text-[#252321]/70">{m.context}</p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Team Management & Talent Identification */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-14">
            <div className="rounded-2xl bg-[#FFFFFF] text-[#252321] border-t-4 border-[#d9a477] p-6 sm:p-7 shadow-lg">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#252321]">
                <Users className="h-4 w-4 text-[#d9a477]" aria-hidden="true" />
                <span>Talent Identification & Deployment</span>
              </div>
              <ul className="mt-4 space-y-3">
                {universityLeadership.talentIdentification.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-[#252321]/85 leading-relaxed">
                    <CheckCircle2 className="h-4 w-4 text-[#d9a477] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-[#FFFFFF] text-[#252321] border-t-4 border-[#b85c38] p-6 sm:p-7 shadow-lg">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#252321]">
                <Award className="h-4 w-4 text-[#b85c38]" aria-hidden="true" />
                <span>Operations, Reviews & Faculty Collaboration</span>
              </div>
              <ul className="mt-4 space-y-3">
                {universityLeadership.operationsManagement.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-[#252321]/85 leading-relaxed">
                    <CheckCircle2 className="h-4 w-4 text-[#d9a477] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        {/* Two-Column Master-Detail Campaign Case Studies */}
        <Reveal>
          <div className="mb-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#d9a477]">
                  Campaign Case Studies
                </p>
                <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#FFFFFF]">
                  University-Level Campaigns Coordinated
                </h3>
              </div>
              <p className="text-xs text-[#d9a477]/80">
                Select any brand tile to inspect full campaign scope &amp; coordination details
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* LEFT SIDE: Vertically stacked list of 5 large rectangular brand tiles */}
              <div className="lg:col-span-5 flex flex-col gap-3.5">
                {universityLeadership.campaigns.map((camp) => {
                  const isSelected = activeCampaign?.id === camp.id;
                  const logo = getBrandLogo(camp.brand);
                  return (
                    <button
                      key={camp.id}
                      type="button"
                      onClick={() => setActiveCampaignId(camp.id)}
                      aria-pressed={isSelected}
                      className={`group relative w-full text-left rounded-2xl border p-4 sm:p-5 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d9a477] cursor-pointer ${
                        isSelected
                          ? 'bg-[#FFFFFF] text-[#252321] border-[#d9a477] shadow-[0_10px_30px_-10px_rgba(233,177,141,0.45)] ring-2 ring-[#d9a477]'
                          : 'bg-[#FFFFFF]/90 hover:bg-[#FFFFFF] text-[#252321] border-white/20 hover:border-[#d9a477]/60'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        {logo && (
                          <div className="h-14 w-28 sm:h-16 sm:w-32 rounded-xl bg-[#f4f0e8] border border-[#252321]/10 px-3 py-2 flex items-center justify-center shrink-0">
                            <img
                              src={logo.src}
                              alt={logo.alt}
                              className="max-h-full max-w-full object-contain"
                              loading="lazy"
                            />
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <h4 className="font-display text-base sm:text-lg font-bold text-[#252321] truncate">
                              {camp.brand}
                            </h4>
                            <span className="inline-block rounded-full bg-[#d9a477]/40 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#252321] shrink-0">
                              {camp.teamSize}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-[#252321]/75 line-clamp-1">
                            {camp.label}
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* RIGHT SIDE: Large rectangular campaign information panel */}
              {activeCampaign && (
                <motion.div
                  key={activeCampaign.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                  className="lg:col-span-7 rounded-2xl bg-[#FFFFFF] text-[#252321] border-2 border-[#d9a477] p-6 sm:p-8 shadow-xl flex flex-col justify-between"
                >
                  <div>
                    {/* Panel Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#252321]/10">
                      <div className="flex items-center gap-4">
                        {activeLogo && (
                          <div className="h-16 w-36 sm:h-20 sm:w-44 rounded-xl bg-[#f4f0e8] border border-[#252321]/10 px-4 py-2.5 flex items-center justify-center shrink-0">
                            <img
                              src={activeLogo.src}
                              alt={activeLogo.alt}
                              className="max-h-full max-w-full object-contain"
                            />
                          </div>
                        )}
                        <div>
                          <span className="inline-block rounded-full bg-[#d9a477]/35 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#252321]">
                            {activeCampaign.teamSize}
                          </span>
                          <h4 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#252321]">
                            {activeCampaign.brand}
                          </h4>
                          <p className="text-sm font-medium text-[#252321]/70">
                            {activeCampaign.label}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Role & Campaign Context */}
                    <div className="mt-6 space-y-4">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#b85c38]">
                          Role &amp; Responsibilities
                        </p>
                        <p className="mt-1.5 text-base font-semibold text-[#252321]">
                          {activeCampaign.role}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#252321]/60">
                          Campaign Context &amp; Execution
                        </p>
                        <p className="mt-1.5 text-sm sm:text-base text-[#252321]/85 leading-relaxed">
                          {activeCampaign.summary}
                        </p>
                      </div>

                      {'details' in activeCampaign && Array.isArray(activeCampaign.details) && (
                        <div>
                          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#252321]/60 mb-2">
                            Detailed Execution Breakdown
                          </p>
                          <ul className="space-y-2">
                            {activeCampaign.details.map((item: string) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 text-sm text-[#252321]/85 leading-relaxed"
                              >
                                <CheckCircle2
                                  className="h-4 w-4 text-[#b85c38] shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Focus Areas */}
                      <div className="pt-2">
                        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#252321]/60 mb-2.5">
                          Key Coordination &amp; Focus Areas
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {activeCampaign.focusAreas.map((area) => (
                            <span
                              key={area}
                              className="rounded-full bg-[#d9a477]/25 px-3.5 py-1.5 text-xs font-semibold text-[#252321] border border-[#252321]/10"
                            >
                              {area}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Execution Oversight Footer */}
                  <div className="mt-8 pt-5 border-t border-[#252321]/10 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#252321]/80">
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#b85c38] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>Student selection, task allocation &amp; team deployment</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#b85c38] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>Execution oversight &amp; output quality monitoring</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </Reveal>

        {profileData.leadership.map((item) => (
          <div key={item.id} className="space-y-10">
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border-t-2 border-[#d9a477] pt-8">
                <div className="lg:col-span-7">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#b85c38]">
                    <motion.span whileHover={{ scale: 1.12, rotate: 4 }} className="inline-flex">
                      <CalendarCheck2 className="h-4 w-4" aria-hidden="true" />
                    </motion.span>
                    <span>{item.mode}</span>
                  </div>
                  <h3 className="mt-2.5 font-display text-2xl sm:text-3xl font-bold text-[#FFFFFF]">
                    {item.title} — {item.organization}
                  </h3>
                  <p className="mt-4 text-base text-[#d9a477]/90 leading-relaxed">{item.summary}</p>
                </div>

                <div className="lg:col-span-5 rounded-2xl bg-[#FFFFFF] p-6 text-[#252321]">
                  <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#252321] mb-4">
                    Coordination Competencies
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {item.competencies.map((comp) => (
                      <motion.span
                        key={comp}
                        whileHover={{ y: -2 }}
                        transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                        className="rounded-full bg-[#d9a477]/25 px-3.5 py-1.5 text-xs font-semibold text-[#252321] border border-[#252321]/10 hover:border-[#d9a477] transition-colors"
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
                className="hidden lg:block absolute top-10 left-0 right-0 h-0.5 bg-white/15"
              />
              <motion.div
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
                style={{ transformOrigin: 'left' }}
                className="hidden lg:block absolute top-10 left-0 right-0 h-0.5 bg-[#d9a477]"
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
                    className="rounded-2xl bg-[#FFFFFF] text-[#252321] p-6 relative shadow-md"
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#252321] text-xs font-display font-bold text-[#FFFFFF] border-4 border-[#d9a477] shadow-xs">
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
