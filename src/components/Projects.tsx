import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ExternalLink,
  Github,
  Search,
  Star,
  GitFork,
  X,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react';
import { GitHubRepo } from '../types';
import { FEATURED_PROJECTS, ProjectItem } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

interface ProjectsProps {
  repos: GitHubRepo[];
  loading: boolean;
  activeTab: 'featured' | 'github';
  setActiveTab: (tab: 'featured' | 'github') => void;
  selectedLanguage: string;
  setSelectedLanguage: (lang: string) => void;
  activeProject: ProjectItem | null;
  setActiveProject: (project: ProjectItem | null) => void;
}

const TONE_STYLES: Record<ProjectItem['visualTone'], string> = {
  blue: 'from-[#EFF6FF] via-[#E0E7FF] to-[#DBEAFE] dark:from-[#172554]/50 dark:via-[#1E293B] dark:to-[#0F172A]',
  teal: 'from-[#F0FDFA] via-[#CCFBF1] to-[#E0F2FE] dark:from-[#134E4A]/45 dark:via-[#1E293B] dark:to-[#0F172A]',
  amber: 'from-[#FFFBEB] via-[#FEF3C7] to-[#FFEDD5] dark:from-[#78350F]/35 dark:via-[#1F2937] dark:to-[#111827]',
  slate: 'from-[#F4F4F5] via-[#E4E4E7] to-[#F1F5F9] dark:from-[#27272A]/70 dark:via-[#18181B] dark:to-[#111827]',
};

const CATEGORIES = ['All', 'Full-Stack', 'AI & Systems', 'Software Design'] as const;

export default function Projects({
  repos,
  loading,
  activeTab,
  setActiveTab,
  selectedLanguage,
  setSelectedLanguage,
  activeProject,
  setActiveProject,
}: ProjectsProps) {
  const [categoryFilter, setCategoryFilter] = useState<(typeof CATEGORIES)[number]>('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (!activeProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [activeProject, setActiveProject]);

  const filteredFeatured = useMemo(() => {
    if (categoryFilter === 'All') return FEATURED_PROJECTS;
    return FEATURED_PROJECTS.filter((p) => p.category === categoryFilter);
  }, [categoryFilter]);

  const gitHubLanguages = useMemo(() => {
    const langs = new Set<string>();
    repos.forEach((r) => {
      if (r.language) langs.add(r.language);
    });
    return ['All', ...Array.from(langs).sort()];
  }, [repos]);

  const filteredRepos = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return repos.filter((repo) => {
      const matchesSearch =
        !q ||
        repo.name.toLowerCase().includes(q) ||
        (repo.description && repo.description.toLowerCase().includes(q));
      const matchesLang = selectedLanguage === 'All' || repo.language === selectedLanguage;
      return matchesSearch && matchesLang;
    });
  }, [repos, searchQuery, selectedLanguage]);

  return (
    <section id="work" className="py-16 sm:py-24 border-t border-black/[0.06] dark:border-white/[0.07]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-[#2563EB] dark:text-[#60A5FA] mb-2.5">
              Selected Work
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#141413] dark:text-white leading-[1.1]">
              Projects built to{' '}
              <span className="font-serif italic font-normal text-[#2563EB] dark:text-[#60A5FA]">
                last.
              </span>
            </h2>
            <p className="mt-2.5 text-sm sm:text-[15px] text-[#5C5C57] dark:text-[#9CA3AF]">
              Click any card to slide open the problem, approach, and architecture breakdown.
            </p>
          </div>

          {/* Segmented Mode Switch */}
          <div className="inline-flex p-1 rounded-full bg-[#F2F1EC] dark:bg-white/[0.06] border border-black/[0.06] dark:border-white/[0.08] self-start md:self-auto">
            {(['featured', 'github'] as const).map((tab) => {
              const active = activeTab === tab;
              return (
                <button
                  key={tab}
                  id={`tab-${tab}`}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`relative px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'text-[#141413] dark:text-white'
                      : 'text-[#5C5C57] dark:text-[#9CA3AF] hover:text-[#141413] dark:hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="work-mode-pill"
                      className="absolute inset-0 rounded-full bg-white dark:bg-[#23272E] shadow-xs"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">
                    {tab === 'featured'
                      ? `Case Studies (${FEATURED_PROJECTS.length})`
                      : `All Repos (${repos.length || '—'})`}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'featured' ? (
            <motion.div
              key="featured-work"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22 }}
              className="space-y-6"
            >
              {/* Category Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryFilter(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium shrink-0 transition-colors cursor-pointer border ${
                      categoryFilter === cat
                        ? 'bg-[#141413] dark:bg-white text-white dark:text-[#0E1012] border-transparent'
                        : 'bg-white dark:bg-[#16191D] text-[#5C5C57] dark:text-[#9CA3AF] border-black/[0.08] dark:border-white/[0.08] hover:border-black/25 dark:hover:border-white/25'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Editorial Bento Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredFeatured.map((project, idx) => (
                  <motion.article
                    key={project.id}
                    id={`project-featured-${project.id}`}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.4, delay: idx * 0.04 }}
                    onClick={() => setActiveProject(project)}
                    className="studio-card studio-card-hover rounded-3xl overflow-hidden flex flex-col cursor-pointer group"
                  >
                    {/* Crisp Visual Header */}
                    <div
                      className={`h-28 px-5 py-4 bg-gradient-to-br ${TONE_STYLES[project.visualTone]} border-b border-black/[0.05] dark:border-white/[0.06] flex flex-col justify-between relative`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-mono font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/80 dark:bg-black/35 text-[#141413] dark:text-white">
                          {project.category}
                        </span>
                        <span className="w-7 h-7 rounded-full bg-white/80 dark:bg-black/35 flex items-center justify-center text-[#141413] dark:text-white group-hover:scale-110 transition-transform">
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                      <p className="text-[11px] font-mono text-[#141413]/70 dark:text-white/70 truncate">
                        {project.status} · {project.techStack.slice(0, 2).join(' + ')}
                      </p>
                    </div>

                    {/* Minimal Scannable Body */}
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-1.5">
                        <h3 className="text-base font-bold text-[#141413] dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-xs font-mono text-[#5C5C57] dark:text-[#9CA3AF]">
                          {project.roleSubtitle}
                        </p>
                        <p className="text-sm text-[#5C5C57] dark:text-[#9CA3AF] leading-relaxed line-clamp-2 pt-1">
                          {project.tagline}
                        </p>
                      </div>

                      <div
                        className="flex items-center justify-between pt-3 border-t border-black/[0.06] dark:border-white/[0.07]"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5C5C57] dark:text-[#9CA3AF] hover:text-[#141413] dark:hover:text-white transition-colors"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>Source</span>
                        </a>
                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] hover:underline"
                          >
                            <span>{project.liveLabel || 'Live Site'}</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setActiveProject(project)}
                            className="text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] hover:underline cursor-pointer"
                          >
                            Read Case Study
                          </button>
                        )}
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="github-repos"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22 }}
              className="space-y-5"
            >
              <div className="studio-card rounded-2xl p-3 flex flex-col md:flex-row gap-3 md:items-center justify-between">
                <div className="relative w-full md:max-w-xs">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#5C5C57] dark:text-[#9CA3AF]" />
                  <input
                    id="repo-search-input"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search repositories..."
                    className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#FAF9F6] dark:bg-black/30 border border-black/[0.08] dark:border-white/[0.08] text-xs text-[#141413] dark:text-white placeholder:text-[#5C5C57]/70 focus:outline-none focus:border-[#2563EB]"
                  />
                </div>
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                  {gitHubLanguages.map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => setSelectedLanguage(lang)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium shrink-0 transition-colors cursor-pointer border ${
                        selectedLanguage === lang
                          ? 'bg-[#141413] dark:bg-white text-white dark:text-[#0E1012] border-transparent'
                          : 'bg-transparent text-[#5C5C57] dark:text-[#9CA3AF] border-black/[0.08] dark:border-white/[0.1] hover:border-black/25'
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </div>

              {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="studio-card rounded-2xl h-36 animate-pulse" />
                  ))}
                </div>
              ) : filteredRepos.length === 0 ? (
                <div className="studio-card rounded-2xl py-12 text-center text-sm text-[#5C5C57] dark:text-[#9CA3AF]">
                  No repositories match that filter.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredRepos.map((repo) => (
                    <a
                      key={repo.id}
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="studio-card studio-card-hover rounded-2xl p-5 flex flex-col justify-between group"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-sm font-bold text-[#141413] dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] truncate transition-colors">
                            {repo.name}
                          </h4>
                          <ArrowUpRight className="w-4 h-4 text-[#5C5C57] shrink-0" />
                        </div>
                        <p className="text-xs text-[#5C5C57] dark:text-[#9CA3AF] line-clamp-2 leading-relaxed">
                          {repo.description || 'Public GitHub repository by Syed Zayyan Hussain Zaidi.'}
                        </p>
                      </div>
                      <div className="flex items-center justify-between mt-4 pt-3 border-t border-black/[0.06] dark:border-white/[0.07] text-[11px] font-mono text-[#5C5C57] dark:text-[#9CA3AF]">
                        <span>{repo.language || 'Code'}</span>
                        <div className="flex items-center gap-3">
                          <span className="inline-flex items-center gap-1">
                            <Star className="w-3 h-3 text-amber-500" />
                            {repo.stargazers_count}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <GitFork className="w-3 h-3" />
                            {repo.forks_count}
                          </span>
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Slide-Over Case Study Drawer */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeProject.title}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 32, stiffness: 320 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg h-full bg-[#FAF9F6] dark:bg-[#0E1012] border-l border-black/[0.08] dark:border-white/[0.08] shadow-2xl overflow-y-auto flex flex-col justify-between"
            >
              <div>
                <div className={`p-6 sm:p-8 bg-gradient-to-br ${TONE_STYLES[activeProject.visualTone]} border-b border-black/[0.06] dark:border-white/[0.06]`}>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <span className="text-[11px] font-mono font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/85 dark:bg-black/35 text-[#141413] dark:text-white">
                      {activeProject.category} · {activeProject.status}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveProject(null)}
                      className="p-2 rounded-full bg-white/85 dark:bg-black/35 text-[#141413] dark:text-white hover:scale-105 transition-transform cursor-pointer"
                      aria-label="Close case study"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#141413] dark:text-white">
                    {activeProject.title}
                  </h3>
                  <p className="text-xs font-mono text-[#141413]/70 dark:text-white/70 mt-1.5">
                    {activeProject.roleSubtitle}
                  </p>
                </div>

                <div className="p-6 sm:p-8 space-y-6">
                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <p className="text-[11px] font-mono uppercase tracking-wider text-[#5C5C57] dark:text-[#9CA3AF] mb-1">
                        The Problem
                      </p>
                      <p className="text-sm text-[#141413] dark:text-[#E5E7EB] leading-relaxed">
                        {activeProject.problem}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] font-mono uppercase tracking-wider text-[#5C5C57] dark:text-[#9CA3AF] mb-1">
                        Approach
                      </p>
                      <p className="text-sm text-[#141413] dark:text-[#E5E7EB] leading-relaxed">
                        {activeProject.approach}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-[#5C5C57] dark:text-[#9CA3AF]">
                      Key Highlights
                    </p>
                    {activeProject.bulletHighlights.map((b) => (
                      <div key={b} className="flex items-start gap-2.5 text-sm text-[#141413] dark:text-[#E5E7EB]">
                        <CheckCircle2 className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>

                  <div className="p-4 rounded-2xl bg-white dark:bg-[#16191D] border border-black/[0.07] dark:border-white/[0.08]">
                    <p className="text-[10px] font-mono uppercase tracking-wider text-[#5C5C57] dark:text-[#9CA3AF] mb-1.5">
                      System Flow
                    </p>
                    <p className="text-xs font-mono text-[#2563EB] dark:text-[#60A5FA] leading-relaxed">
                      {activeProject.architectureNote}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {activeProject.techStack.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 rounded-full text-xs font-mono bg-white dark:bg-[#16191D] border border-black/[0.08] dark:border-white/[0.08] text-[#141413] dark:text-[#E5E7EB]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 border-t border-black/[0.07] dark:border-white/[0.07] bg-white/70 dark:bg-[#16191D]/70 flex flex-wrap gap-3">
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-black/[0.12] dark:border-white/[0.14] text-sm font-semibold text-[#141413] dark:text-white hover:bg-black/[0.04] dark:hover:bg-white/[0.06] transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>View Code</span>
                </a>
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#141413] dark:bg-white text-[#FAF9F6] dark:text-[#0E1012] text-sm font-semibold transition-opacity hover:opacity-90"
                  >
                    <span>{activeProject.liveLabel || 'Live Site'}</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
