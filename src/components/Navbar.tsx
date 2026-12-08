import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Briefcase } from 'lucide-react';
import { profileData } from '../data/profile';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'leadership', label: 'Coordination' },
  { id: 'achievements', label: 'Highlights' },
  { id: 'languages', label: 'Languages' },
  { id: 'contact', label: 'Contact' }
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('top');
  const [mobileOpen, setMobileOpen] = useState(false);

  const portfolioHref = profileData.contact.portfolioUrl ?? '#top';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['top', ...NAV_ITEMS.map((i) => i.id)];
    const updateActiveSection = () => {
      const scrollPos = window.scrollY + 140;
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (atBottom) {
        setActiveId('contact');
        return;
      }

      let current = 'top';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveId(current);
    };

    const onHashChange = () => {
      const hashId = window.location.hash.replace('#', '');
      if (hashId && sectionIds.includes(hashId)) {
        setActiveId(hashId);
      }
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('hashchange', onHashChange);
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FFFFFF]/92 backdrop-blur-md border-b border-[#252321]/10 shadow-[0_4px_24px_rgba(37,51,74,0.06)]'
          : 'bg-[#FFFFFF]/75 backdrop-blur-xs border-b border-transparent'
      }`}
    >
      <div className="editorial-container h-16 sm:h-20 flex items-center justify-between gap-3">
        <a
          href="#top"
          className="flex items-center gap-2.5 sm:gap-3 group shrink-0 min-w-0"
          aria-label={`${profileData.personal.fullName} — Back to top`}
        >
          <motion.span
            whileHover={{ scale: 1.05 }}
            className="h-9 w-9 rounded-lg bg-[#252321] text-[#FFFFFF] flex items-center justify-center font-display text-sm font-extrabold tracking-tight group-hover:bg-[#d9a477] group-hover:text-[#252321] transition-colors shrink-0"
          >
            PV
          </motion.span>
          <span className="font-display text-sm sm:text-base font-bold tracking-tight text-[#252321] transition-colors truncate">
            {profileData.personal.fullName}
          </span>
        </a>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-5 xl:gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative py-2 text-[13px] font-medium tracking-wide transition-colors whitespace-nowrap ${
                  isActive
                    ? 'text-[#252321] font-semibold'
                    : 'text-[#252321]/65 hover:text-[#252321]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavUnderline"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#d9a477] rounded-full"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <motion.a
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            href={portfolioHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Pawan Kumar Verma live portfolio website"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#252321]/20 bg-[#FFFFFF] px-3 sm:px-3.5 py-1.5 sm:py-2 text-xs font-semibold tracking-wide text-[#252321] hover:border-[#d9a477] hover:bg-[#d9a477]/25 transition-colors whitespace-nowrap"
          >
            <Briefcase className="h-3.5 w-3.5 text-[#252321] shrink-0" aria-hidden="true" />
            <span>Portfolio</span>
          </motion.a>

          <motion.a
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            href={profileData.contact.resumePdfPath}
            download
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#252321] px-4 py-2 text-xs font-semibold tracking-wide text-[#FFFFFF] hover:bg-[#d9a477] hover:text-[#252321] transition-colors whitespace-nowrap"
          >
            Resume PDF
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </motion.a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center rounded-lg border border-[#252321]/20 bg-[#FFFFFF] p-2 text-[#252321] hover:border-[#252321] transition-colors cursor-pointer"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            aria-label="Mobile Navigation"
            className="lg:hidden overflow-hidden bg-[#FFFFFF] border-b border-[#252321]/10 shadow-lg"
          >
            <div className="editorial-container py-4 flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`py-2.5 px-3 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#d9a477]/30 text-[#252321] font-semibold'
                        : 'text-[#252321]/80 hover:bg-[#d9a477]/15'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <a
                href={portfolioHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full border border-[#252321]/25 bg-[#d9a477]/20 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#252321]"
              >
                <Briefcase className="h-3.5 w-3.5 text-[#252321]" aria-hidden="true" />
                Portfolio
              </a>
              <a
                href={profileData.contact.resumePdfPath}
                download
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#252321] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white"
              >
                Download Resume (PDF)
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
