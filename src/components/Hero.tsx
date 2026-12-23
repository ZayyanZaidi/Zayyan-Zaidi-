import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Check,
  Cloud,
  Sparkles,
  Briefcase,
  FolderGit2,
} from 'lucide-react';
import { GitHubUser } from '../types';
import { PROFILE, ROLE_LENSES, generateResumeText } from '../data/portfolioData';

interface HeroProps {
  githubUser: GitHubUser | null;
  loading: boolean;
  onOpenProject: (projectId: string) => void;
  onJump: (id: string) => void;
}

export default function Hero({ githubUser, loading, onOpenProject, onJump }: HeroProps) {
  const [lensId, setLensId] = useState<'fullstack' | 'pm' | 'cloud-ai'>('fullstack');
  const [resumeSaved, setResumeSaved] = useState(false);

  const activeLens = ROLE_LENSES.find((l) => l.id === lensId) || ROLE_LENSES[0];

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

  const proofItems = [
    {
      icon: <FolderGit2 className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA]" />,
      label: 'GitHub Repos',
      value: loading ? '17+' : `${githubUser?.public_repos ?? 17} Public`,
      target: 'github-stats',
    },
    {
      icon: <Briefcase className="w-4 h-4 text-[#141413] dark:text-[#F3F4F6]" />,
      label: 'Experience',
      value: 'Farokht Tech',
      target: 'journey',
    },
    {
      icon: <Cloud className="w-4 h-4 text-orange-600 dark:text-orange-400" />,
      label: 'Oracle Cloud',
      value: 'OCI Foundations',
      target: 'credentials',
    },
    {
      icon: <Sparkles className="w-4 h-4 text-sky-600 dark:text-sky-400" />,
      label: 'Google Cloud',
      value: 'AI Agents (ADK)',
      target: 'credentials',
    },
  ];

  return (
    <section id="home" className="pt-8 sm:pt-14 lg:pt-18 pb-12 sm:pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Editorial Intro */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3.5"
            >
              <img
                id="hero-profile-picture"
                src={githubUser?.avatar_url || PROFILE.avatarFallback}
                alt={PROFILE.name}
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl object-cover border border-black/10 dark:border-white/10 shadow-xs shrink-0"
                referrerPolicy="no-referrer"
              />
              <div>
                <p className="text-sm font-semibold text-[#141413] dark:text-white leading-tight">
                  {PROFILE.name}
                </p>
                <p className="text-xs text-[#5C5C57] dark:text-[#9CA3AF] flex items-center gap-1.5 mt-0.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                  <span>Available for internships &amp; junior roles · {PROFILE.location}</span>
                </p>
              </div>
            </motion.div>

            <motion.h1
              id="hero-heading"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="text-[2.65rem] sm:text-6xl lg:text-[4.1rem] font-bold tracking-[-0.03em] leading-[1.03] text-[#141413] dark:text-white"
            >
              Building software that calmly{' '}
              <span className="font-serif italic font-normal text-[#2563EB] dark:text-[#60A5FA]">
                ships.
              </span>
            </motion.h1>

            <motion.p
              id="hero-description"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="text-base sm:text-lg text-[#5C5C57] dark:text-[#9CA3AF] leading-relaxed max-w-xl"
            >
              {PROFILE.bio} Oracle Cloud &amp; Google Cloud certified — focused on{' '}
              <span className="text-[#141413] dark:text-white font-medium">
                Software Project Management
              </span>{' '}
              and{' '}
              <span className="text-[#141413] dark:text-white font-medium">
                Full-Stack Engineering
              </span>
              .
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <button
                id="hero-cta-work"
                type="button"
                onClick={() => onJump('work')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#141413] hover:bg-[#2a2a28] dark:bg-white dark:hover:bg-zinc-200 text-[#FAF9F6] dark:text-[#0E1012] text-sm font-semibold transition-all cursor-pointer group shadow-sm"
              >
                <span>Explore Work</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>

              <button
                id="hero-cta-resume"
                type="button"
                onClick={handleDownloadResume}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white dark:bg-[#16191D] border border-black/[0.12] dark:border-white/[0.12] hover:border-[#2563EB]/50 dark:hover:border-[#60A5FA]/50 text-[#141413] dark:text-white text-sm font-medium transition-colors cursor-pointer"
              >
                {resumeSaved ? <Check className="w-4 h-4 text-emerald-600" /> : <Download className="w-4 h-4" />}
                <span>{resumeSaved ? 'Resume Saved' : 'Download Resume'}</span>
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="flex flex-wrap items-center gap-5 pt-2 text-xs font-medium text-[#5C5C57] dark:text-[#9CA3AF]"
            >
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#141413] dark:hover:text-white transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#141413] dark:hover:text-white transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 hover:text-[#141413] dark:hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>{PROFILE.email}</span>
              </a>
            </motion.div>
          </div>

          {/* Right: Interactive Role Lens Widget */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="studio-card rounded-3xl p-5 sm:p-6 space-y-5">
              <div className="space-y-3">
                <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#5C5C57] dark:text-[#9CA3AF]">
                  Hiring Lens — choose your focus
                </p>

                <div className="grid grid-cols-3 gap-1 p-1 rounded-2xl bg-[#F4F3EE] dark:bg-black/35 border border-black/[0.05] dark:border-white/[0.06]">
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
                            : 'text-[#5C5C57] dark:text-[#9CA3AF] hover:text-[#141413] dark:hover:text-white'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="role-lens-active"
                            className="absolute inset-0 rounded-xl bg-white dark:bg-[#23272E] shadow-xs"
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
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-4"
                >
                  <div>
                    <h3 className="text-lg font-bold text-[#141413] dark:text-white tracking-tight">
                      {activeLens.headline}
                    </h3>
                    <p className="text-sm text-[#5C5C57] dark:text-[#9CA3AF] leading-relaxed mt-1.5">
                      {activeLens.summary}
                    </p>
                  </div>

                  <div className="divide-y divide-black/[0.06] dark:divide-white/[0.07] border-y border-black/[0.06] dark:border-white/[0.07]">
                    {activeLens.proofPoints.map((pt) => (
                      <div key={pt.label} className="py-2.5 flex items-center justify-between gap-3 text-xs">
                        <span className="font-mono text-[#5C5C57] dark:text-[#9CA3AF] shrink-0">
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
                    className="w-full flex items-center justify-between px-4 py-3 rounded-2xl bg-[#F4F3EE] dark:bg-white/[0.05] hover:bg-[#ECEAE2] dark:hover:bg-white/[0.09] transition-colors cursor-pointer group"
                  >
                    <div className="text-left min-w-0">
                      <span className="block text-[10px] font-mono uppercase tracking-wider text-[#2563EB] dark:text-[#60A5FA]">
                        Recommended Case Study
                      </span>
                      <span className="block text-sm font-semibold text-[#141413] dark:text-white truncate">
                        {activeLens.topProjectTitle}
                      </span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#5C5C57] dark:text-[#9CA3AF] group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                  </button>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* Single-Row Scannable Proof Bar */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.28 }}
          className="mt-12 sm:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-3"
        >
          {proofItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => onJump(item.target)}
              className="studio-card studio-card-hover rounded-2xl px-4 py-3.5 flex items-center gap-3 text-left cursor-pointer"
            >
              <div className="w-9 h-9 rounded-xl bg-[#F4F3EE] dark:bg-white/[0.06] flex items-center justify-center shrink-0">
                {item.icon}
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-mono text-[#5C5C57] dark:text-[#9CA3AF] truncate">
                  {item.label}
                </p>
                <p className="text-sm font-semibold text-[#141413] dark:text-white truncate">
                  {item.value}
                </p>
              </div>
            </button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
