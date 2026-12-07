import { Briefcase, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { profileData } from '../data/profile';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#252321] text-[#FFFFFF]/85 border-t border-white/10 pt-10 pb-24 sm:pb-12">
      <div className="editorial-container flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p className="font-display text-lg font-bold text-[#FFFFFF]">
            {profileData.personal.fullName}
          </p>
          <p className="mt-1 text-xs text-[#FFFFFF]/75">
            {profileData.personal.headline} · {profileData.personal.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
          <a
            href={`mailto:${profileData.contact.email}`}
            className="inline-flex items-center gap-1.5 hover:text-[#d9a477] transition-colors"
          >
            <Mail className="h-3.5 w-3.5 text-[#d9a477]" aria-hidden="true" />
            {profileData.contact.email}
          </a>
          <a
            href={`tel:${profileData.contact.phone}`}
            className="inline-flex items-center gap-1.5 hover:text-[#d9a477] transition-colors"
          >
            <Phone className="h-3.5 w-3.5 text-[#d9a477]" aria-hidden="true" />
            {profileData.contact.phoneFormatted}
          </a>
          <a
            href={profileData.contact.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[#d9a477] transition-colors"
          >
            <Linkedin className="h-3.5 w-3.5 text-[#d9a477]" aria-hidden="true" />
            LinkedIn
          </a>
          {profileData.contact.githubUrl && (
            <a
              href={profileData.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#d9a477] transition-colors"
            >
              <Github className="h-3.5 w-3.5 text-[#d9a477]" aria-hidden="true" />
              GitHub
            </a>
          )}
          {profileData.contact.portfolioUrl && (
            <a
              href={profileData.contact.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#d9a477] transition-colors"
            >
              <Briefcase className="h-3.5 w-3.5 text-[#d9a477]" aria-hidden="true" />
              Portfolio
            </a>
          )}
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-[#d9a477]" aria-hidden="true" />
            Ranchi, Jharkhand
          </span>
        </div>
      </div>

      <div className="editorial-container mt-8 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] text-[#FFFFFF]/65">
        <p>© {year} {profileData.personal.fullName}. Business Administration Portfolio.</p>
        <p>KAIRO Portfolio Assistant · Manipal University Jaipur BBA (2023–2026)</p>
      </div>
    </footer>
  );
}
