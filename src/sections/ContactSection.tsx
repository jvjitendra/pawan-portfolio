import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, CheckCircle2, Download, FileText, Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { profileData } from '../data/profile';
import { EDITORIAL_EASE } from '../utils/motion';

export function ContactSection() {
  const { contact } = profileData;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${name.trim() || 'Recruiter'}`
    );
    const mailBody = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`
    );
    window.location.href = `mailto:${contact.email}?subject=${mailSubject}&body=${mailBody}`;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="bg-[#252321] text-[#FFFFFF] py-20 sm:py-28">
      <div className="editorial-container">
        <SectionHeading
          dark
          indexNumber="08"
          eyebrow="Get In Touch"
          title="Open to Early-Career Management & Operations Opportunities"
          subtitle="Connect directly for Business Operations, Management Trainee, Business Development, Marketing, HR, or Administration roles."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Direct Channels + Resume Downloads */}
          <Reveal className="lg:col-span-5 space-y-8">
            <div className="space-y-4 border-t border-white/15 pt-6">
              <motion.a
                whileHover={{ x: 4 }}
                transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                href={`mailto:${contact.email}`}
                className="flex items-center gap-3.5 text-sm sm:text-base text-[#FFFFFF] hover:text-[#d9a477] transition-colors group"
              >
                <span className="h-10 w-10 rounded-full bg-white/10 group-hover:bg-[#d9a477]/25 flex items-center justify-center text-[#d9a477] shrink-0 transition-colors">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>{contact.email}</span>
              </motion.a>

              <motion.a
                whileHover={{ x: 4 }}
                transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                href={`tel:${contact.phone}`}
                className="flex items-center gap-3.5 text-sm sm:text-base text-[#FFFFFF] hover:text-[#d9a477] transition-colors group"
              >
                <span className="h-10 w-10 rounded-full bg-white/8 group-hover:bg-[#b85c38]/25 flex items-center justify-center text-[#b85c38] shrink-0 transition-colors">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>{contact.phoneFormatted}</span>
              </motion.a>

              <motion.a
                whileHover={{ x: 4 }}
                transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                href={contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 text-sm sm:text-base text-[#FFFFFF] hover:text-[#b85c38] transition-colors group"
              >
                <span className="h-10 w-10 rounded-full bg-white/8 group-hover:bg-[#b85c38]/25 flex items-center justify-center text-[#b85c38] shrink-0 transition-colors">
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>{contact.linkedinHandle}</span>
              </motion.a>

              {contact.portfolioUrl && (
                <motion.a
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                  href={contact.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 text-sm sm:text-base text-[#FFFFFF] hover:text-[#b85c38] transition-colors group"
                >
                  <span className="h-10 w-10 rounded-full bg-white/8 group-hover:bg-[#b85c38]/25 flex items-center justify-center text-[#b85c38] shrink-0 transition-colors">
                    <Briefcase className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>Live Portfolio</span>
                </motion.a>
              )}

              {contact.githubUrl && (
                <motion.a
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                  href={contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 text-sm sm:text-base text-[#FFFFFF] hover:text-[#b85c38] transition-colors group"
                >
                  <span className="h-10 w-10 rounded-full bg-white/8 group-hover:bg-[#b85c38]/25 flex items-center justify-center text-[#b85c38] shrink-0 transition-colors">
                    <Github className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>github.com/jvjitendra/pawan-portfolio</span>
                </motion.a>
              )}

              <div className="flex items-center gap-3.5 text-sm sm:text-base text-[#FFFFFF]/78">
                <span className="h-10 w-10 rounded-full bg-white/8 flex items-center justify-center text-[#b85c38] shrink-0">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>{contact.location}</span>
              </div>
            </div>

            <div className="bg-white/5 p-6 border-t-2 border-[#b85c38]">
              <h3 className="font-display text-lg font-bold text-[#FFFFFF]">
                Download Resume Documents
              </h3>
              <p className="mt-1.5 text-xs text-[#FFFFFF]/75 leading-relaxed">
                ATS-compatible single-page resume available in PDF and editable Word formats.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  href={contact.resumePdfPath}
                  download
                  className="inline-flex items-center gap-2 rounded-full bg-[#b85c38] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#b85c38] hover:text-[#252321] transition-colors"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Resume PDF
                </motion.a>
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  href={contact.resumeDocxPath}
                  download
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#FFFFFF] hover:border-[#b85c38] hover:text-[#b85c38] transition-colors"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  Editable DOCX
                </motion.a>
              </div>
            </div>
          </Reveal>

          {/* Contact Form */}
          <Reveal delay={0.12} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="bg-[#FFFFFF] text-[#252321] p-6 sm:p-9 space-y-5"
            >
              <h3 className="font-display text-2xl font-bold text-[#252321]">
                Send an Inquiry
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-bold uppercase tracking-wider text-[#252321]/72 mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Priya Nair"
                    className="w-full border border-[#252321]/20 bg-[#FFFFFF]/50 px-4 py-3 text-sm text-[#252321] placeholder:text-[#252321]/40 focus:border-[#b85c38] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-bold uppercase tracking-wider text-[#252321]/72 mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="hr@company.com"
                    className="w-full border border-[#252321]/20 bg-[#FFFFFF]/50 px-4 py-3 text-sm text-[#252321] placeholder:text-[#252321]/40 focus:border-[#b85c38] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-bold uppercase tracking-wider text-[#252321]/72 mb-2"
                >
                  Subject / Role
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Management Trainee / Operations Executive Opportunity"
                  className="w-full border border-[#252321]/20 bg-[#FFFFFF]/50 px-4 py-3 text-sm text-[#252321] placeholder:text-[#252321]/40 focus:border-[#b85c38] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-bold uppercase tracking-wider text-[#252321]/72 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share role details or interview schedule..."
                  className="w-full border border-[#252321]/20 bg-[#FFFFFF]/50 px-4 py-3 text-sm text-[#252321] placeholder:text-[#252321]/40 focus:border-[#b85c38] focus:bg-white focus:outline-none resize-y"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#b85c38] px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#252321] transition-colors cursor-pointer"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Send via Email Client
                </motion.button>

                {submitted && (
                  <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#b85c38]">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    Email draft opened for {contact.email}.
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
