import { useState } from 'react';
import { motion } from 'framer-motion';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { profileData, type SkillCategory } from '../data/profile';
import { EDITORIAL_EASE, VIEWPORT_ONCE, fadeSlideUp, staggerContainer } from '../utils/motion';

type SkillFilter = 'all' | SkillCategory['id'];

export function SkillsSection() {
  const [filter, setFilter] = useState<SkillFilter>('all');

  const visibleCategories =
    filter === 'all'
      ? profileData.skills
      : profileData.skills.filter((cat) => cat.id === filter);

  const tabs: { id: SkillFilter; label: string }[] = [
    { id: 'all', label: 'All Capabilities' },
    { id: 'business-management', label: 'Business & Management' },
    { id: 'digital-productivity', label: 'Digital & Office Tools' },
    { id: 'analytical-research', label: 'Analytical & Research' },
    { id: 'professional-competencies', label: 'Core Competencies' }
  ];

  return (
    <section id="skills" className="bg-[#FFFFFF] py-20 sm:py-28 border-b border-[#252321]/10">
      <div className="editorial-container">
        <SectionHeading
          indexNumber="03"
          eyebrow="Capabilities"
          title="Skills & Core Competencies"
          subtitle="Focused combination of management education, office productivity proficiency, analytical research, and team coordination."
        />

        {/* Interactive Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skill categories"
          className="mb-10 flex flex-wrap gap-2 border-b border-[#252321]/10 pb-4"
        >
          {tabs.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  active ? 'text-white' : 'text-[#252321]/70 hover:text-[#252321]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="skillFilterPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#252321]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div
          className={`grid grid-cols-1 gap-10 ${
            visibleCategories.length === 1 ? 'md:grid-cols-1 max-w-2xl' : 'md:grid-cols-2'
          }`}
        >
          {visibleCategories.map((category, index) => (
            <Reveal key={category.id} delay={index * 0.08}>
              <div className="border-t-2 border-[#B85C38] pt-6">
                <span className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] text-[#B85C38]">
                  {category.nature}
                </span>

                <h3 className="mt-2 font-display text-2xl font-bold text-[#252321]">
                  {category.title}
                </h3>

                <p className="mt-2 text-sm text-[#252321]/70 leading-relaxed min-h-[2.75rem]">
                  {category.description}
                </p>

                <motion.ul
                  variants={staggerContainer(0.04, 0.05)}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_ONCE}
                  className="mt-6 divide-y divide-[#252321]/10"
                >
                  {category.items.map((skill) => (
                    <motion.li
                      key={skill.name}
                      variants={fadeSlideUp(10, 0.35)}
                      whileHover={{ x: 4 }}
                      transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                      className="py-3 flex items-center justify-between text-sm font-medium text-[#252321] group"
                    >
                      <span className="flex items-center gap-2.5">
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-[#D9A477] group-hover:bg-[#B85C38] transition-colors"
                          aria-hidden="true"
                        />
                        <span className="group-hover:text-[#B85C38] transition-colors">
                          {skill.name}
                        </span>
                      </span>
                      {skill.level && (
                        <span className="rounded-full bg-[#F4F0E8] px-3 py-0.5 text-xs font-semibold text-[#B85C38]">
                          {skill.level}
                        </span>
                      )}
                    </motion.li>
                  ))}
                </motion.ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
