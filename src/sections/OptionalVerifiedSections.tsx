import { motion } from 'framer-motion';
import { Award, CheckCircle2, ExternalLink, Globe2, Sparkles } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import {
  getVerifiedAchievements,
  getVerifiedCertifications,
  getVerifiedHobbies,
  getVerifiedLanguages
} from '../utils/completeness';
import { EDITORIAL_EASE, VIEWPORT_ONCE, fadeSlideUp, staggerContainer } from '../utils/motion';

export function OptionalVerifiedSections() {
  const certs = getVerifiedCertifications();
  const achievements = getVerifiedAchievements();
  const hobbies = getVerifiedHobbies();
  const languages = getVerifiedLanguages();

  return (
    <>
      {/* CERTIFICATIONS — Rendered only when actual credentials exist */}
      {certs.length > 0 && (
        <section id="certifications" className="bg-[#f4f0e8] py-16 sm:py-22 border-b border-[#252321]/10">
          <div className="editorial-container">
            <SectionHeading
              indexNumber="06"
              eyebrow="Credentials"
              title="Certifications"
              subtitle="Completed certifications with issuing institution and completion date."
            />

            <motion.div
              variants={staggerContainer(0.08)}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {certs.map((cert) => (
                <motion.article
                  key={cert.id}
                  variants={fadeSlideUp(16, 0.45)}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                  className="bg-white p-6 border-t-2 border-[#b85c38] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-[#b85c38]">
                      <Award className="h-4 w-4" aria-hidden="true" />
                      {cert.completionDate && <span>{cert.completionDate}</span>}
                    </div>
                    <h3 className="mt-3 font-display text-xl font-bold text-[#252321]">
                      {cert.name}
                    </h3>
                    <p className="mt-1 text-sm text-[#252321]/72">{cert.issuer}</p>
                  </div>
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#b85c38] hover:underline"
                    >
                      View Credential <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* 06 — ACADEMIC & RESEARCH HIGHLIGHTS */}
      <section id="achievements" className="bg-[#f4f0e8] py-16 sm:py-24 border-b border-[#252321]/10">
        <div className="editorial-container">
          <SectionHeading
            indexNumber="06"
            eyebrow="Highlights"
            title="Academic & Co-Curricular Highlights"
            subtitle="Key empirical studies, strategic coursework, and university coordination contributions."
          />

          <motion.div
            variants={staggerContainer(0.08)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {achievements.map((ach) => (
              <motion.article
                key={ach.id}
                variants={fadeSlideUp(16, 0.5)}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                className="h-full bg-white p-6 sm:p-7 border-t-2 border-[#252321] hover:border-[#b85c38] transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 min-h-[2.25rem]">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#252321]/68 leading-snug">
                      {ach.context}
                    </span>
                    <motion.span whileHover={{ scale: 1.15 }} className="shrink-0">
                      <CheckCircle2 className="h-4 w-4 text-[#b85c38]" aria-hidden="true" />
                    </motion.span>
                  </div>

                  <p className="mt-3 font-display text-xl sm:text-2xl font-extrabold text-[#b85c38]">
                    {ach.metric}
                  </p>

                  <h3 className="mt-2 font-display text-lg font-bold text-[#252321]">
                    {ach.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm text-[#252321]/75 leading-relaxed">{ach.description}</p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* HOBBIES (only when populated) + 07 — LANGUAGES */}
      <section id="languages" className="bg-[#FFFFFF] py-16 sm:py-22 border-b border-[#252321]/10">
        <div className="editorial-container space-y-16">
          {hobbies.length > 0 && (
            <div id="hobbies">
              <SectionHeading
                indexNumber="07"
                eyebrow="Interests"
                title="Interests & Activities"
                subtitle="Personal interests outside coursework."
              />

              <motion.div
                variants={staggerContainer(0.06)}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
              >
                {hobbies.map((hobby) => (
                  <motion.div
                    key={hobby.name}
                    variants={fadeSlideUp(12, 0.4)}
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                    className="bg-[#f4f0e8]/60 p-5 border-t-2 border-[#b85c38] flex items-center gap-3"
                  >
                    <Sparkles className="h-4 w-4 text-[#b85c38] shrink-0" aria-hidden="true" />
                    <div>
                      <p className="font-display font-bold text-[#252321]">{hobby.name}</p>
                      <p className="text-xs text-[#252321]/68">{hobby.category}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          )}

          {/* LANGUAGES */}
          <div>
            <Reveal>
              <SectionHeading
                indexNumber={hobbies.length > 0 ? '08' : '07'}
                eyebrow="Communication"
                title="Languages"
                subtitle="Spoken and written language proficiencies."
              />
            </Reveal>

            <motion.div
              variants={staggerContainer(0.1)}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {languages.map((lang, idx) => (
                <motion.div
                  key={lang.language}
                  variants={fadeSlideUp(14, 0.45)}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                  className="bg-[#f4f0e8]/55 p-6 sm:p-7 border-t-2 border-[#b85c38]"
                >
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <span className="h-9 w-9 rounded-full bg-white flex items-center justify-center text-[#b85c38]">
                        <Globe2 className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <h3 className="font-display text-xl font-bold text-[#252321]">
                        {lang.language}
                      </h3>
                    </div>
                    <span className="rounded-full bg-white px-3.5 py-1 text-xs font-semibold text-[#b85c38]">
                      {lang.proficiency}
                    </span>
                  </div>

                  <div className="h-2 w-full rounded-full bg-white overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${lang.levelRatio}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: idx * 0.1, ease: EDITORIAL_EASE }}
                      className="h-full rounded-full bg-[#b85c38]"
                    />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
