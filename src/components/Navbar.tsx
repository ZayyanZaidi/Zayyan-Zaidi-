import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { Sun, Moon, Menu, X, Search, Github, Linkedin, MessageSquare } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { ZZMonogram } from './BrandMarks';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  onOpenPalette: () => void;
}

const NAV_ITEMS = [
  { label: 'Work', href: '#work', id: 'work' },
  { label: 'Journey', href: '#journey', id: 'journey' },
  { label: 'Credentials', href: '#credentials', id: 'credentials' },
  { label: 'Capabilities', href: '#skills', id: 'skills' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export default function Navbar({ darkMode, setDarkMode, onOpenPalette }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 260, damping: 32, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const pos = window.scrollY + 150;
      for (const id of ['home', ...NAV_ITEMS.map((n) => n.id)]) {
        const el = document.getElementById(id);
        if (el && pos >= el.offsetTop && pos < el.offsetTop + el.offsetHeight) {
          setActiveSection(id);
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace('#', '');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setActiveSection(id);
    setMenuOpen(false);
  };

  return (
    <>
      <nav
        id="main-nav"
        className={`w-full transition-all duration-300 relative ${
          scrolled
            ? 'bg-[#F8F6F1]/88 dark:bg-[#0B0E14]/88 backdrop-blur-xl border-b border-black/[0.07] dark:border-white/[0.08]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        {/* Multi-tone scroll progress hairline */}
        <motion.div
          style={{ scaleX }}
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#2563EB] via-[#0D9488] to-[#EA580C] origin-left"
        />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <a
            id="nav-logo"
            href="#home"
            onClick={(e) => handleNav(e, '#home')}
            className="flex items-center gap-2.5 shrink-0 group"
          >
            <ZZMonogram className="w-8 h-8 transition-transform duration-300 group-hover:rotate-[-6deg] group-hover:scale-105 shadow-sm rounded-[10px]" />
            <span className="text-sm font-bold tracking-tight text-[#141413] dark:text-white hidden sm:inline">
              {PROFILE.shortName}
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-0.5 p-1 rounded-full bg-white/80 dark:bg-[#131822]/85 border border-black/[0.07] dark:border-white/[0.09] shadow-xs backdrop-blur-md">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  id={`nav-item-desktop-${item.id}`}
                  href={item.href}
                  onClick={(e) => handleNav(e, item.href)}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    isActive
                      ? 'text-[#2563EB] dark:text-[#60A5FA] font-semibold'
                      : 'text-[#52524E] hover:text-[#141413] dark:text-[#9CA3AF] dark:hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-[#2563EB]/[0.09] dark:bg-[#60A5FA]/[0.14] -z-10"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5">
            <motion.button
              whileTap={{ scale: 0.94 }}
              id="nav-command-palette-btn"
              type="button"
              onClick={onOpenPalette}
              className="inline-flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-full border border-black/[0.09] dark:border-white/[0.1] bg-white/75 dark:bg-[#131822]/80 text-[#52524E] dark:text-[#9CA3AF] hover:text-[#141413] dark:hover:text-white text-xs transition-colors cursor-pointer"
              aria-label="Quick search"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden md:inline font-mono text-[11px]">⌘K</span>
            </motion.button>

            <a
              id="nav-github-link"
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex p-2 rounded-full text-[#52524E] dark:text-[#9CA3AF] hover:text-[#2563EB] dark:hover:text-[#60A5FA] hover:bg-black/[0.04] dark:hover:bg-white/[0.06] transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>

            <a
              id="nav-linkedin-link"
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex p-2 rounded-full text-[#52524E] dark:text-[#9CA3AF] hover:text-[#2563EB] dark:hover:text-[#60A5FA] hover:bg-black/[0.04] dark:hover:bg-white/[0.06] transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            <motion.button
              whileTap={{ scale: 0.9, rotate: 15 }}
              id="theme-toggle-desktop"
              type="button"
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full border border-black/[0.09] dark:border-white/[0.1] bg-white/75 dark:bg-[#131822]/80 text-[#141413] dark:text-[#F3F4F6] hover:border-[#2563EB]/40 transition-colors cursor-pointer"
              aria-label="Toggle color theme"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4 text-[#2563EB]" />}
            </motion.button>

            <button
              id="mobile-sidebar-toggle"
              type="button"
              onClick={() => setMenuOpen(true)}
              className="lg:hidden p-2 rounded-full border border-black/[0.09] dark:border-white/[0.1] bg-white/75 dark:bg-[#131822]/80 text-[#141413] dark:text-[#F3F4F6] cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs lg:hidden"
            />
            <motion.aside
              id="sidebar-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 320 }}
              className="fixed inset-y-0 right-0 z-50 w-72 max-w-[85vw] bg-[#F8F6F1] dark:bg-[#0B0E14] border-l border-black/[0.08] dark:border-white/[0.08] shadow-2xl flex flex-col justify-between lg:hidden"
            >
              <div className="p-5 flex items-center justify-between border-b border-black/[0.07] dark:border-white/[0.07]">
                <div className="flex items-center gap-2.5">
                  <ZZMonogram className="w-7 h-7" />
                  <div>
                    <p className="text-sm font-bold text-[#141413] dark:text-white leading-tight">{PROFILE.shortName}</p>
                    <p className="text-[11px] font-mono text-[#52524E] dark:text-[#9CA3AF]">{PROFILE.universityShort}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="p-1.5 rounded-full text-[#52524E] hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 p-4 space-y-1">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleNav(e, item.href)}
                    className={`block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                      activeSection === item.id
                        ? 'btn-accent-gradient'
                        : 'text-[#141413] dark:text-[#F3F4F6] hover:bg-black/[0.04] dark:hover:bg-white/[0.06]'
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
              </div>

              <div className="p-4 border-t border-black/[0.07] dark:border-white/[0.07] space-y-2.5">
                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl btn-accent-gradient text-xs font-semibold"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Message on WhatsApp</span>
                </a>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 py-2 rounded-xl border border-black/[0.1] dark:border-white/[0.12] text-xs font-medium"
                  >
                    <Linkedin className="w-3.5 h-3.5" />
                    LinkedIn
                  </a>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 py-2 rounded-xl border border-black/[0.1] dark:border-white/[0.12] text-xs font-medium"
                  >
                    <Github className="w-3.5 h-3.5" />
                    GitHub
                  </a>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
