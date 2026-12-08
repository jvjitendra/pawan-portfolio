import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart3, BookOpen, ChevronDown, ChevronUp, Table2 } from 'lucide-react';
import { AnimatedNumber } from '../components/AnimatedNumber';
import { JellyCard } from '../components/EditorialMotion';
import { SectionHeading } from '../components/SectionHeading';
import { profileData, type ProjectItem } from '../data/profile';
import { EDITORIAL_EASE, VIEWPORT_ONCE, fadeSlideUp, staggerContainer } from '../utils/motion';

type DetailTab = 'analysis' | 'tables' | 'charts';

function ProjectCard({
  project,
  index,
  defaultExpanded
}: {
  project: ProjectItem;
  index: number;
  defaultExpanded: boolean;
}) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const [tab, setTab] = useState<DetailTab>('analysis');

  return (
    <JellyCard>
      <motion.article
        variants={fadeSlideUp(20, 0.55)}
        whileHover={{ y: -3 }}
        transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
        className="rounded-2xl bg-[#FFFFFF] border border-[#252321]/10 border-t-4 border-t-[#d9a477] hover:border-t-[#252321] transition-colors shadow-[0_10px_32px_rgba(37,51,74,0.06)] p-6 sm:p-9"
      >
      {/* Card Header */}
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-5">
        <div className="max-w-4xl">
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#252321]">
            <BookOpen className="h-4 w-4 text-[#d9a477] shrink-0" aria-hidden="true" />
            <span>Study 0{index + 1}</span>
            <span className="text-[#252321]/30">·</span>
            <span>{project.category}</span>
          </div>

          <h3 className="mt-2.5 font-display text-2xl sm:text-[1.85rem] font-bold text-[#252321] leading-snug">
            {project.title}
          </h3>

          <p className="mt-2 text-sm text-[#252321]/70">
            {project.institution} · {project.courseOrContext}
            {project.guide ? ` · Faculty Guide: ${project.guide}` : ''}
          </p>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className={`shrink-0 self-start inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
            expanded
              ? 'bg-[#d9a477] text-[#252321] hover:bg-[#b85c38]'
              : 'bg-[#252321] text-[#FFFFFF] hover:bg-[#d9a477] hover:text-[#252321]'
          }`}
        >
          {expanded ? (
            <>
              Collapse Details
              <ChevronUp className="h-4 w-4" aria-hidden="true" />
            </>
          ) : (
            <>
              Expand Case Study
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </motion.button>
      </div>

      <p className="mt-4 text-base text-[#252321]/85 leading-relaxed max-w-4xl">{project.summary}</p>

      {/* Metrics Strip with Replaying Counters */}
      <div className="mt-6 pt-6 border-t border-[#252321]/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {project.metrics.map((m, mIdx) => (
          <div key={m.label} className="rounded-xl bg-[#d9a477]/20 p-4 border-l-4 border-[#d9a477]">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#252321]/70">
              {m.label}
            </p>
            <p className="mt-1 font-display text-xl sm:text-2xl font-extrabold text-[#252321]">
              {m.numericValue !== undefined ? (
                <AnimatedNumber
                  value={m.numericValue}
                  decimals={m.decimals ?? 0}
                  prefix={m.prefix ?? ''}
                  suffix={m.suffix ?? ''}
                  durationMs={1050}
                  delayMs={mIdx * 90}
                />
              ) : (() => {
                const rangeMatch = m.value.match(/^(\D*)(\d+)\s*([-–])\s*(\D*)(\d+)(\D*)$/);
                if (rangeMatch) {
                  return (
                    <>
                      {rangeMatch[1]}
                      <AnimatedNumber value={Number(rangeMatch[2])} />
                      {` ${rangeMatch[3]} `}
                      {rangeMatch[4]}
                      <AnimatedNumber value={Number(rangeMatch[5])} />
                      {rangeMatch[6]}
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
            {m.context && <p className="mt-1 text-xs text-[#252321]/70">{m.context}</p>}
          </div>
        ))}
      </div>

      {/* Expandable Detail View */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.38, ease: EDITORIAL_EASE }}
            className="overflow-hidden"
          >
            <div className="mt-7 pt-6 border-t border-[#252321]/12">
              {/* Sub-tabs inside Expanded Project */}
              <div className="flex flex-wrap gap-2 mb-6">
                <button
                  type="button"
                  onClick={() => setTab('analysis')}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    tab === 'analysis'
                      ? 'bg-[#252321] text-white'
                      : 'bg-[#FFFFFF] text-[#252321] hover:bg-[#d9a477]/25'
                  }`}
                >
                  Framework & Findings
                </button>
                {project.tables && project.tables.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setTab('tables')}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      tab === 'tables'
                        ? 'bg-[#252321] text-white'
                        : 'bg-[#FFFFFF] text-[#252321] hover:bg-[#d9a477]/25'
                    }`}
                  >
                    <Table2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Source Data Tables
                  </button>
                )}
                {project.charts && project.charts.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setTab('charts')}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      tab === 'charts'
                        ? 'bg-[#252321] text-white'
                        : 'bg-[#FFFFFF] text-[#252321] hover:bg-[#d9a477]/25'
                    }`}
                  >
                    <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
                    Data Visualizations
                  </button>
                )}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={tab}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                >
                  {tab === 'analysis' && (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                      <div className="lg:col-span-7 space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="bg-[#FFFFFF]/70 p-4 border-t-2 border-[#b85c38]">
                            <h4 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#b85c38] mb-1.5">
                              Project Objective
                            </h4>
                            <p className="text-sm text-[#252321]/82 leading-relaxed">
                              {project.objective}
                            </p>
                          </div>
                          <div className="bg-[#FFFFFF]/70 p-4 border-t-2 border-[#252321]">
                            <h4 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#252321] mb-1.5">
                              Analytical Framework
                            </h4>
                            <p className="text-sm text-[#252321]/82 leading-relaxed">
                              {project.framework}
                            </p>
                          </div>
                        </div>

                        <div>
                          <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#b85c38] mb-3">
                            Key Observations
                          </h4>
                          <ul className="space-y-2.5 text-sm text-[#252321]/85">
                            {project.keyObservations.map((obs, idx) => (
                              <li key={idx} className="flex items-start gap-2.5">
                                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#b85c38] shrink-0" />
                                <span>{obs}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#252321] mb-3">
                            Business Implications
                          </h4>
                          <ul className="space-y-2 text-sm text-[#252321]/80">
                            {project.businessImplications.map((imp, idx) => (
                              <li key={idx} className="flex items-start gap-2.5">
                                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#b85c38] shrink-0" />
                                <span>{imp}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="lg:col-span-5 space-y-6 bg-[#FFFFFF]/70 p-6 self-start">
                        <div>
                          <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#252321] mb-2">
                            Research Approach
                          </h4>
                          <p className="text-sm text-[#252321]/78 leading-relaxed">
                            {project.researchApproach}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-[#252321]/10">
                          <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#252321] mb-3">
                            Methodology Details
                          </h4>
                          <ul className="space-y-2 text-sm text-[#252321]/75">
                            {project.methodology.map((item, i) => (
                              <li key={i} className="flex items-start gap-2.5">
                                <span className="mt-2 h-1 w-1 rounded-full bg-[#b85c38] shrink-0" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="pt-4 border-t border-[#252321]/10">
                          <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#252321] mb-3">
                            Topics Covered
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {project.topics.map((topic) => (
                              <span
                                key={topic}
                                className="rounded-full bg-white px-3 py-1 text-xs font-medium text-[#252321]"
                              >
                                {topic}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {tab === 'tables' && project.tables && (
                    <div className="space-y-8">
                      {project.tables.map((tbl) => (
                        <div key={tbl.id}>
                          <h4 className="font-display text-lg font-bold text-[#252321]">
                            {tbl.title}
                          </h4>
                          <p className="text-xs text-[#252321]/70 mb-3">{tbl.subtitle}</p>
                          <div className="overflow-x-auto border border-[#252321]/12">
                            <table className="w-full text-left border-collapse text-sm">
                              <thead>
                                <tr className="bg-[#252321] text-[#FFFFFF]">
                                  {tbl.headers.map((h) => (
                                    <th
                                      key={h}
                                      className="px-4 py-3 text-xs font-semibold uppercase tracking-wider"
                                    >
                                      {h}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-[#252321]/10 bg-white">
                                {tbl.rows.map((row, rIdx) => (
                                  <tr key={rIdx} className="hover:bg-[#FFFFFF]/60 transition-colors">
                                    {row.map((cell, cIdx) => (
                                      <td
                                        key={cIdx}
                                        className={`px-4 py-3 ${
                                          cIdx === 0
                                            ? 'font-semibold text-[#252321]'
                                            : 'text-[#252321]/78'
                                        }`}
                                      >
                                        {cell}
                                      </td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {tab === 'charts' && project.charts && (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                      {project.charts.map((chart) => (
                        <div key={chart.id} className="bg-[#FFFFFF]/60 p-6 border-t-2 border-[#b85c38]">
                          <h4 className="font-display text-lg font-bold text-[#252321]">
                            {chart.title}
                          </h4>
                          <p className="text-xs text-[#252321]/70 mb-5">{chart.subtitle}</p>
                          <div className="space-y-4">
                            {chart.items.map((item, idx) => (
                              <div key={item.label}>
                                <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm mb-1.5">
                                  <span className="font-medium text-[#252321]">{item.label}</span>
                                  <span className="font-display font-bold text-[#b85c38]">
                                    <AnimatedNumber
                                      value={item.value}
                                      suffix={item.unit}
                                      durationMs={950}
                                      delayMs={idx * 80}
                                    />
                                  </span>
                                </div>
                                <div className="h-2.5 w-full rounded-full bg-white overflow-hidden">
                                  <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{
                                      width: `${Math.min(100, (item.value / item.maxScale) * 100)}%`
                                    }}
                                    viewport={{ once: true }}
                                    transition={{
                                      duration: 0.75,
                                      delay: idx * 0.06,
                                      ease: EDITORIAL_EASE
                                    }}
                                    className="h-full rounded-full bg-[#b85c38]"
                                  />
                                </div>
                                {item.note && (
                                  <p className="mt-1 text-xs text-[#252321]/68">{item.note}</p>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {project.verificationNote && (
                <p className="mt-6 pt-4 border-t border-[#252321]/10 text-xs text-[#252321]/68 italic">
                  {project.verificationNote}
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      </motion.article>
    </JellyCard>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="bg-[#FFFFFF] py-20 sm:py-28 border-b border-[#252321]/12">
      <div className="editorial-container">
        <SectionHeading
          indexNumber="04"
          eyebrow="Academic Research"
          title="Academic Projects"
          subtitle="Research reports and strategic case studies analyzing public-sector banking performance and consumer technology positioning."
        />

        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="space-y-8"
        >
          {profileData.projects.map((proj, idx) => (
            <ProjectCard key={proj.id} project={proj} index={idx} defaultExpanded={idx === 0} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
