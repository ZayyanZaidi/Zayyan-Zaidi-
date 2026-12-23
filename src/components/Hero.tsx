import { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { ArrowRight, ArrowUpRight, Download, Github, Linkedin, Mail, Check } from 'lucide-react';
import { GitHubUser } from '../types';
import { PROFILE, ROLE_LENSES, generateResumeText } from '../data/portfolioData';
import InteractiveCard from './InteractiveCard';
import { OracleEmblem, GoogleCloudEmblem } from './BrandMarks';

interface HeroProps {
  githubUser: GitHubUser | null;
  loading: boolean;
  onOpenProject: (projectId: string) => void;
  onJump: (id: string) => void;
}

const LENS_ACCENT = {
  fullstack: {
    dot: 'bg-[#2563EB]',
    text: 'text-[#2563EB] dark:text-[#60A5FA]',
    spot: 'rgba(37, 99, 235, 0.14)',
  },
  pm: {
    dot: 'bg-[#0D9488]',
    text: 'text-[#0D9488] dark:text-[#2DD4BF]',
    spot: 'rgba(13, 148, 136, 0.14)',
  },
  'cloud-ai': {
    dot: 'bg-[#EA580C]',
    text: 'text-[#EA580C] dark:text-[#FB923C]',
    spot: 'rgba(234, 88, 12, 0.15)',
  },
} as const;

export default function Hero({ githubUser, loading, onOpenProject, onJump }: HeroProps) {
  const [lensId, setLensId] = useState<'fullstack' | 'pm' | 'cloud-ai'>('fullstack');
  const [resumeSaved, setResumeSaved] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 22]);

  const activeLens = ROLE_LENSES.find((l) => l.id === lensId) || ROLE_LENSES[0];
  const accent = LENS_ACCENT[lensId];

  const handleDownloadResume = () => {
    const blob = new Blob([generateResumeText()], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Syed_Zayyan_Zaidi_Resume.txt';
    a.click();
    URL.revokeObjectURL(url);
    setResumeSaved(true);
    setTimeout(() => setResumeSaved(false), 2600);
  };

  return (
    <section ref={sectionRef} id="home" className="pt-8 sm:pt-14 lg:pt-16 pb-12 sm:pb-16 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Editorial Intro with subtle scroll parallax */}
          <motion.div style={{ y: textY }} className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3.5"
            >
              <div className="relative shrink-0">
                <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-tr from-[#2563EB] via-[#0D9488] to-[#EA580C] opacity-70 blur-[1px]" />
                <img
                  id="hero-profile-picture"
                  src={githubUser?.avatar_url || PROFILE.avatarFallback}
                  alt={PROFILE.name}
                  className="relative w-13 h-13 sm:w-14 sm:h-14 rounded-2xl object-cover border-2 border-[#F8F6F1] dark:border-[#0B0E14]"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <p className="text-sm font-bold text-[#141413] dark:text-white leading-tight">
                  {PROFILE.name}
                </p>
                <p className="text-xs text-[#52524E] dark:text-[#9CA3AF] flex items-center gap-1.5 mt-0.5">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500" />
                  </span>
                  <span>Available for roles · {PROFILE.location}</span>
                </p>
              </div>
            </motion.div>

            <motion.h1
              id="hero-heading"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="text-[2.7rem] sm:text-6xl lg:text-[4.25rem] font-extrabold tracking-[-0.032em] leading-[1.02] text-[#141413] dark:text-white"
            >
              Building software that calmly{' '}
              <span className="font-serif italic font-normal bg-gradient-to-r from-[#2563EB] via-[#0D9488] to-[#EA580C] bg-clip-text text-transparent pr-1">
                ships.
              </span>
            </motion.h1>

            <motion.p
              id="hero-description"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="text-base sm:text-lg text-[#52524E] dark:text-[#9CA3AF] leading-relaxed max-w-xl"
            >
              {PROFILE.bio} Backed by{' '}
              <span className="text-[#EA580C] dark:text-[#FB923C] font-semibold">Oracle Cloud</span>{' '}
              &amp;{' '}
              <span className="text-[#0D9488] dark:text-[#2DD4BF] font-semibold">Google Cloud</span>{' '}
              certifications — focused on Software Project Management &amp; Full-Stack roles.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <motion.button
                whileTap={{ scale: 0.96 }}
                whileHover={{ y: -1 }}
                id="hero-cta-work"
                type="button"
                onClick={() => onJump('work')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full btn-accent-gradient text-sm font-semibold transition-all cursor-pointer group"
              >
                <span>Explore Work</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </motion.button>

              <motion.button
                whileTap={{ scale: 0.96 }}
                id="hero-cta-resume"
                type="button"
                onClick={handleDownloadResume}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full studio-card hover:border-[#2563EB]/40 text-[#141413] dark:text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                {resumeSaved ? <Check className="w-4 h-4 text-teal-600" /> : <Download className="w-4 h-4" />}
                <span>{resumeSaved ? 'Resume Saved' : 'Download Resume'}</span>
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="flex flex-wrap items-center gap-5 pt-2 text-xs font-semibold text-[#52524E] dark:text-[#9CA3AF]"
            >
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 hover:text-[#EA580C] dark:hover:text-[#FB923C] transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>{PROFILE.email}</span>
              </a>
            </motion.div>
          </motion.div>

          {/* Right: 3D Tilt Interactive Role Lens Card */}
          <motion.div
            style={{ y: cardY }}
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <InteractiveCard
              spotlightColor={accent.spot}
              className="rounded-3xl p-5 sm:p-6 space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#52524E] dark:text-[#9CA3AF]">
                    Hiring Lens
                  </p>
                  <span className={`w-2 h-2 rounded-full ${accent.dot} transition-colors`} />
                </div>

                <div className="grid grid-cols-3 gap-1 p-1 rounded-2xl bg-black/[0.04] dark:bg-black/35 border border-black/[0.05] dark:border-white/[0.06]">
                  {ROLE_LENSES.map((lens) => {
                    const active = lens.id === lensId;
                    return (
                      <button
                        key={lens.id}
                        id={`lens-${lens.id}`}
                        type="button"
                        onClick={() => setLensId(lens.id)}
                        className={`relative py-2 px-1.5 rounded-xl text-[11px] sm:text-xs font-semibold transition-colors cursor-pointer ${
                          active
                            ? 'text-[#141413] dark:text-white'
                            : 'text-[#52524E] dark:text-[#9CA3AF] hover:text-[#141413] dark:hover:text-white'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="role-lens-active"
                            className="absolute inset-0 rounded-xl bg-white dark:bg-[#232A38] shadow-xs"
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          />
                        )}
                        <span className="relative z-10">{lens.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeLens.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-4"
                >
                  <div>
                    <h3 className="text-lg font-bold text-[#141413] dark:text-white tracking-tight">
                      {activeLens.headline}
                    </h3>
                    <p className="text-sm text-[#52524E] dark:text-[#9CA3AF] leading-relaxed mt-1.5">
                      {activeLens.summary}
                    </p>
                  </div>

                  <div className="divide-y divide-black/[0.06] dark:divide-white/[0.07] border-y border-black/[0.06] dark:border-white/[0.07]">
                    {activeLens.proofPoints.map((pt) => (
                      <div key={pt.label} className="py-2.5 flex items-center justify-between gap-3 text-xs">
                        <span className="font-mono text-[#52524E] dark:text-[#9CA3AF] shrink-0">
                          {pt.label}
                        </span>
                        <span className="font-semibold text-[#141413] dark:text-white text-right truncate">
                          {pt.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenProject(activeLens.topProjectId)}
                    className="w-full flex items-center justify-between px-4 py-3 rounded-2xl bg-black/[0.035] dark:bg-white/[0.05] hover:bg-black/[0.06] dark:hover:bg-white/[0.09] transition-colors cursor-pointer group"
                  >
                    <div className="text-left min-w-0">
                      <span className={`block text-[10px] font-mono font-semibold uppercase tracking-wider ${accent.text}`}>
                        Recommended Case Study
                      </span>
                      <span className="block text-sm font-bold text-[#141413] dark:text-white truncate">
                        {activeLens.topProjectTitle}
                      </span>
                    </div>
                    <ArrowUpRight className={`w-4 h-4 ${accent.text} group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0`} />
                  </button>
                </motion.div>
              </AnimatePresence>
            </InteractiveCard>
          </motion.div>
        </div>

        {/* Rich Editorial Proof Bar with Bespoke Emblems & Numbered Indexes */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.28 }}
          className="mt-12 sm:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-3.5"
        >
          <button
            type="button"
            onClick={() => onJump('github-stats')}
            className="studio-card studio-card-hover rounded-2xl p-4 flex items-center gap-3.5 text-left cursor-pointer"
          >
            <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] text-white font-serif italic text-lg flex items-center justify-center shrink-0">
              {loading ? '17' : githubUser?.public_repos ?? 17}
            </span>
            <div className="min-w-0">
              <p className="text-[10px] font-mono uppercase tracking-wider text-[#52524E] dark:text-[#9CA3AF]">
                Open Source
              </p>
              <p className="text-sm font-bold text-[#141413] dark:text-white truncate">Public Repos</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onJump('journey')}
            className="studio-card studio-card-hover rounded-2xl p-4 flex items-center gap-3.5 text-left cursor-pointer"
          >
            <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0D9488] to-[#0F766E] text-white font-mono text-xs font-bold flex items-center justify-center shrink-0">
              FT
            </span>
            <div className="min-w-0">
              <p className="text-[10px] font-mono uppercase tracking-wider text-[#52524E] dark:text-[#9CA3AF]">
                Experience
              </p>
              <p className="text-sm font-bold text-[#141413] dark:text-white truncate">Farokht Tech</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onJump('credentials')}
            className="studio-card studio-card-hover rounded-2xl p-4 flex items-center gap-3.5 text-left cursor-pointer"
          >
            <OracleEmblem className="w-10 h-10 shrink-0 rounded-xl" />
            <div className="min-w-0">
              <p className="text-[10px] font-mono uppercase tracking-wider text-[#EA580C] dark:text-[#FB923C]">
                Oracle Cloud
              </p>
              <p className="text-sm font-bold text-[#141413] dark:text-white truncate">OCI Associate</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onJump('credentials')}
            className="studio-card studio-card-hover rounded-2xl p-4 flex items-center gap-3.5 text-left cursor-pointer"
          >
            <GoogleCloudEmblem className="w-10 h-10 shrink-0 rounded-xl" />
            <div className="min-w-0">
              <p className="text-[10px] font-mono uppercase tracking-wider text-[#0D9488] dark:text-[#2DD4BF]">
                Google Cloud
              </p>
              <p className="text-sm font-bold text-[#141413] dark:text-white truncate">AI Agents (ADK)</p>
            </div>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
