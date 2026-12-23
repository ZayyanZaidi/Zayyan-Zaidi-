import { Github, Linkedin, Mail, MessageSquare } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="py-10 border-t border-black/[0.06] dark:border-white/[0.07]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-[#5C5C57] dark:text-[#9CA3AF] text-center sm:text-left">
          © {year} <span className="font-semibold text-[#141413] dark:text-white">{PROFILE.name}</span> · {PROFILE.location}
        </p>

        <div className="flex items-center gap-1.5">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full text-[#5C5C57] dark:text-[#9CA3AF] hover:text-[#141413] dark:hover:text-white hover:bg-black/[0.04] dark:hover:bg-white/[0.06] transition-colors"
            aria-label="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full text-[#5C5C57] dark:text-[#9CA3AF] hover:text-[#141413] dark:hover:text-white hover:bg-black/[0.04] dark:hover:bg-white/[0.06] transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={PROFILE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full text-[#5C5C57] dark:text-[#9CA3AF] hover:text-[#141413] dark:hover:text-white hover:bg-black/[0.04] dark:hover:bg-white/[0.06] transition-colors"
            aria-label="WhatsApp"
          >
            <MessageSquare className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="p-2 rounded-full text-[#5C5C57] dark:text-[#9CA3AF] hover:text-[#141413] dark:hover:text-white hover:bg-black/[0.04] dark:hover:bg-white/[0.06] transition-colors"
            aria-label="Email"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
