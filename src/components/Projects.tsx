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
import InteractiveCard from './InteractiveCard';
import { ProjectArtwork } from './BrandMarks';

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

const SPOTLIGHT_MAP: Record<ProjectItem['visualTone'], string> = {
  blue: 'rgba(37, 99, 235, 0.13)',
  teal: 'rgba(13, 148, 136, 0.14)',
  amber: 'rgba(234, 88, 12, 0.14)',
  slate: 'rgba(71, 85, 105, 0.14)',
};

const BADGE_MAP: Record<ProjectItem['category'], string> = {
  'Full-Stack': 'bg-[#2563EB]/10 text-[#1D4ED8] dark:text-[#93C5FD] border-[#2563EB]/20',
  'AI & Systems': 'bg-[#EA580C]/10 text-[#C2410C] dark:text-[#FDBA74] border-[#EA580C]/20',
  'Software Design': 'bg-[#0D9488]/10 text-[#0F766E] dark:text-[#5EEAD4] border-[#0D9488]/20',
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
    <section id="work" className="py-16 sm:py-24 relative z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45 }}
            className="max-w-xl"
          >
            <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-[#2563EB] dark:text-[#60A5FA] mb-2.5">
              01 · Selected Work
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#141413] dark:text-white leading-[1.08]">
              Projects built to{' '}
              <span className="font-serif italic font-normal bg-gradient-to-r from-[#2563EB] to-[#0D9488] bg-clip-text text-transparent pr-1">
                last.
              </span>
            </h2>
            <p className="mt-2.5 text-sm sm:text-[15px] text-[#52524E] dark:text-[#9CA3AF]">
              Hover to tilt, click any card to slide open the full problem, approach, and system flow.
            </p>
          </motion.div>

          {/* Segmented Mode Switch */}
          <div className="inline-flex p-1 rounded-full bg-white/80 dark:bg-[#131822]/85 border border-black/[0.08] dark:border-white/[0.1] self-start md:self-auto shadow-xs backdrop-blur-md">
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
                      ? 'text-white'
                      : 'text-[#52524E] dark:text-[#9CA3AF] hover:text-[#141413] dark:hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="work-mode-pill"
                      className="absolute inset-0 rounded-full btn-accent-gradient"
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
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryFilter(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold shrink-0 transition-all cursor-pointer border ${
                      categoryFilter === cat
                        ? 'bg-[#141413] dark:bg-white text-white dark:text-[#0B0E14] border-transparent shadow-xs'
                        : 'bg-white/75 dark:bg-[#131822]/75 text-[#52524E] dark:text-[#9CA3AF] border-black/[0.08] dark:border-white/[0.08] hover:border-[#2563EB]/40'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredFeatured.map((project, idx) => (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.42, delay: idx * 0.05 }}
                  >
                    <InteractiveCard
                      id={`project-featured-${project.id}`}
                      spotlightColor={SPOTLIGHT_MAP[project.visualTone]}
                      onClick={() => setActiveProject(project)}
                      className="rounded-3xl flex flex-col h-full cursor-pointer group hover:border-[#2563EB]/35 dark:hover:border-[#60A5FA]/40"
                    >
                      {/* Bespoke SVG Artwork Header */}
                      <div className="h-32 relative overflow-hidden border-b border-black/[0.06] dark:border-white/[0.07]">
                        <div className="w-full h-full transition-transform duration-500 group-hover:scale-105">
                          <ProjectArtwork id={project.id} />
                        </div>
                        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                          <span
                            className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border backdrop-blur-md bg-white/80 dark:bg-black/40 ${BADGE_MAP[project.category]}`}
                          >
                            {project.category}
                          </span>
                          <span className="w-8 h-8 rounded-full bg-white/85 dark:bg-black/45 border border-black/[0.06] dark:border-white/[0.1] flex items-center justify-center text-[#141413] dark:text-white group-hover:bg-[#2563EB] group-hover:text-white group-hover:border-transparent transition-all">
                            <ArrowUpRight className="w-4 h-4" />
                          </span>
                        </div>
                        <span className="absolute bottom-2.5 left-3.5 text-[10px] font-mono font-semibold text-[#141413]/75 dark:text-white/75 bg-white/65 dark:bg-black/35 px-2 py-0.5 rounded-full backdrop-blur-sm">
                          0{idx + 1} · {project.status}
                        </span>
                      </div>

                      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                        <div className="space-y-1.5">
                          <h3 className="text-base font-bold text-[#141413] dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] transition-colors">
                            {project.title}
                          </h3>
                          <p className="text-xs font-mono text-[#52524E] dark:text-[#9CA3AF]">
                            {project.roleSubtitle}
                          </p>
                          <p className="text-sm text-[#52524E] dark:text-[#9CA3AF] leading-relaxed line-clamp-2 pt-1">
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
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#52524E] dark:text-[#9CA3AF] hover:text-[#141413] dark:hover:text-white transition-colors"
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
                              className="text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF] hover:underline cursor-pointer"
                            >
                              Case Study →
                            </button>
                          )}
                        </div>
                      </div>
                    </InteractiveCard>
                  </motion.div>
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
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#52524E] dark:text-[#9CA3AF]" />
                  <input
                    id="repo-search-input"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search repositories..."
                    className="w-full pl-9 pr-3 py-2 rounded-xl bg-white/70 dark:bg-black/30 border border-black/[0.08] dark:border-white/[0.08] text-xs text-[#141413] dark:text-white placeholder:text-[#52524E]/60 focus:outline-none focus:border-[#2563EB]"
                  />
                </div>
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                  {gitHubLanguages.map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => setSelectedLanguage(lang)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold shrink-0 transition-colors cursor-pointer border ${
                        selectedLanguage === lang
                          ? 'bg-[#2563EB] text-white border-transparent'
                          : 'bg-transparent text-[#52524E] dark:text-[#9CA3AF] border-black/[0.08] dark:border-white/[0.1] hover:border-[#2563EB]/40'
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
                <div className="studio-card rounded-2xl py-12 text-center text-sm text-[#52524E] dark:text-[#9CA3AF]">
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
                          <ArrowUpRight className="w-4 h-4 text-[#52524E] group-hover:text-[#2563EB] shrink-0" />
                        </div>
                        <p className="text-xs text-[#52524E] dark:text-[#9CA3AF] line-clamp-2 leading-relaxed">
                          {repo.description || 'Public GitHub repository by Syed Zayyan Hussain Zaidi.'}
                        </p>
                      </div>
                      <div className="flex items-center justify-between mt-4 pt-3 border-t border-black/[0.06] dark:border-white/[0.07] text-[11px] font-mono text-[#52524E] dark:text-[#9CA3AF]">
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

      {/* Slide-Over Case Study Drawer with Artwork Header */}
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
              className="w-full max-w-lg h-full bg-[#F8F6F1] dark:bg-[#0B0E14] border-l border-black/[0.08] dark:border-white/[0.08] shadow-2xl overflow-y-auto flex flex-col justify-between"
            >
              <div>
                <div className="relative h-48 overflow-hidden border-b border-black/[0.06] dark:border-white/[0.07]">
                  <ProjectArtwork id={activeProject.id} />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#F8F6F1] dark:from-[#0B0E14] via-transparent to-transparent" />
                  <div className="absolute top-4 left-5 right-5 flex items-center justify-between">
                    <span className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border backdrop-blur-md bg-white/80 dark:bg-black/40 ${BADGE_MAP[activeProject.category]}`}>
                      {activeProject.category} · {activeProject.status}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveProject(null)}
                      className="p-2 rounded-full bg-white/85 dark:bg-black/45 text-[#141413] dark:text-white hover:scale-105 transition-transform cursor-pointer"
                      aria-label="Close case study"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="absolute bottom-4 left-6 right-6">
                    <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#141413] dark:text-white">
                      {activeProject.title}
                    </h3>
                    <p className="text-xs font-mono text-[#52524E] dark:text-[#9CA3AF] mt-1">
                      {activeProject.roleSubtitle}
                    </p>
                  </div>
                </div>

                <div className="p-6 sm:p-8 space-y-6">
                  <div className="space-y-4">
                    <div>
                      <p className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#EA580C] dark:text-[#FB923C] mb-1">
                        The Problem
                      </p>
                      <p className="text-sm text-[#141413] dark:text-[#E5E7EB] leading-relaxed">
                        {activeProject.problem}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#0D9488] dark:text-[#2DD4BF] mb-1">
                        Approach
                      </p>
                      <p className="text-sm text-[#141413] dark:text-[#E5E7EB] leading-relaxed">
                        {activeProject.approach}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <p className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#52524E] dark:text-[#9CA3AF]">
                      Key Highlights
                    </p>
                    {activeProject.bulletHighlights.map((b) => (
                      <div key={b} className="flex items-start gap-2.5 text-sm text-[#141413] dark:text-[#E5E7EB]">
                        <CheckCircle2 className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>

                  <div className="p-4 rounded-2xl studio-card">
                    <p className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#52524E] dark:text-[#9CA3AF] mb-1.5">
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
                        className="px-3 py-1 rounded-full text-xs font-mono studio-card text-[#141413] dark:text-[#E5E7EB]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 border-t border-black/[0.07] dark:border-white/[0.07] bg-white/75 dark:bg-[#131822]/85 backdrop-blur-md flex flex-wrap gap-3">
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
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full btn-accent-gradient text-sm font-semibold transition-all"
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
