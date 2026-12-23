import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  Download,
  Award,
  Code2,
  Briefcase,
  Layers,
  MessageSquare,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import { PROFILE, generateResumeText } from '../data/portfolioData';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  onJump: (sectionId: string) => void;
}

interface PaletteAction {
  id: string;
  label: string;
  hint: string;
  group: 'Jump' | 'Actions' | 'Links';
  icon: React.ReactNode;
  run: () => void;
}

export default function CommandPalette({
  open,
  onClose,
  darkMode,
  setDarkMode,
  onJump,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIdx(0);
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  const actions = useMemo<PaletteAction[]>(
    () => [
      { id: 'work', label: 'Selected Work & Case Studies', hint: 'Projects & GitHub repos', group: 'Jump', icon: <Layers className="w-4 h-4" />, run: () => onJump('work') },
      { id: 'journey', label: 'Experience & Education', hint: 'Farokht Tech & NED UET', group: 'Jump', icon: <Briefcase className="w-4 h-4" />, run: () => onJump('journey') },
      { id: 'credentials', label: 'Oracle Cloud & Google Cloud Certs', hint: 'OCI Foundations Associate', group: 'Jump', icon: <Award className="w-4 h-4" />, run: () => onJump('credentials') },
      { id: 'skills', label: 'Capabilities & Stack', hint: 'Applied tools & domains', group: 'Jump', icon: <Code2 className="w-4 h-4" />, run: () => onJump('skills') },
      { id: 'contact', label: 'Contact', hint: 'Email, WhatsApp, form', group: 'Jump', icon: <MessageSquare className="w-4 h-4" />, run: () => onJump('contact') },
      { id: 'home', label: 'Back to Top', hint: 'Hero & Hiring Lens', group: 'Jump', icon: <ArrowRight className="w-4 h-4" />, run: () => onJump('home') },
      {
        id: 'resume',
        label: 'Download Resume (TXT)',
        hint: 'Updated with OCI certification',
        group: 'Actions',
        icon: <Download className="w-4 h-4" />,
        run: () => {
          const blob = new Blob([generateResumeText()], { type: 'text/plain' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = 'Syed_Zayyan_Zaidi_Resume.txt';
          a.click();
          URL.revokeObjectURL(url);
        },
      },
      {
        id: 'copy-email',
        label: 'Copy Email Address',
        hint: PROFILE.email,
        group: 'Actions',
        icon: <Mail className="w-4 h-4" />,
        run: () => navigator.clipboard?.writeText(PROFILE.email),
      },
      {
        id: 'theme',
        label: darkMode ? 'Switch to Light Theme' : 'Switch to Dark Theme',
        hint: 'Toggle appearance',
        group: 'Actions',
        icon: darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />,
        run: () => setDarkMode(!darkMode),
      },
      { id: 'gh', label: 'Open GitHub', hint: `github.com/${PROFILE.githubUsername}`, group: 'Links', icon: <Github className="w-4 h-4" />, run: () => window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer') },
      { id: 'li', label: 'Open LinkedIn', hint: PROFILE.linkedinDisplay, group: 'Links', icon: <Linkedin className="w-4 h-4" />, run: () => window.open(PROFILE.linkedinUrl, '_blank', 'noopener,noreferrer') },
    ],
    [darkMode, setDarkMode, onJump]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter((a) => `${a.label} ${a.hint} ${a.group}`.toLowerCase().includes(q));
  }, [actions, query]);

  useEffect(() => setActiveIdx(0), [query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIdx((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[activeIdx]) {
        e.preventDefault();
        filtered[activeIdx].run();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, filtered, activeIdx, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 bg-black/45 backdrop-blur-xs"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Quick search"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl bg-[#FAF9F6] dark:bg-[#16191D] border border-black/[0.1] dark:border-white/[0.1] shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-black/[0.07] dark:border-white/[0.08]">
              <Search className="w-4 h-4 text-[#5C5C57] dark:text-[#9CA3AF]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a section, certification, or action..."
                className="flex-1 bg-transparent text-sm text-[#141413] dark:text-white placeholder:text-[#5C5C57]/60 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="p-1 rounded-full text-[#5C5C57] hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2 space-y-0.5">
              {filtered.length === 0 ? (
                <p className="py-8 text-center text-xs text-[#5C5C57]">No matches found.</p>
              ) : (
                filtered.map((a, idx) => (
                  <button
                    key={a.id}
                    type="button"
                    onMouseEnter={() => setActiveIdx(idx)}
                    onClick={() => {
                      a.run();
                      onClose();
                    }}
                    className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                      idx === activeIdx
                        ? 'bg-[#141413] text-white dark:bg-white dark:text-[#0E1012]'
                        : 'text-[#141413] dark:text-[#E5E7EB]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="shrink-0 opacity-75">{a.icon}</span>
                      <div className="min-w-0">
                        <div className="text-sm font-medium truncate">{a.label}</div>
                        <div className="text-[11px] font-mono opacity-65 truncate">{a.hint}</div>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-wider opacity-50 shrink-0">
                      {a.group}
                    </span>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
