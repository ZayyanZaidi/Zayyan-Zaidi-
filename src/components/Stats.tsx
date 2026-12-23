import { useMemo } from 'react';
import { ExternalLink } from 'lucide-react';
import { GitHubUser, GitHubRepo } from '../types';
import { PROFILE } from '../data/portfolioData';
import AnimatedCounter from './AnimatedCounter';
import InteractiveCard from './InteractiveCard';

interface StatsProps {
  githubUser: GitHubUser | null;
  repos: GitHubRepo[];
  loading: boolean;
  onSelectLanguage: (lang: string) => void;
}

function getLangColor(lang: string): string {
  const map: Record<string, string> = {
    TypeScript: '#2563EB',
    JavaScript: '#EA580C',
    Python: '#0D9488',
    HTML: '#DC2626',
    CSS: '#0284C7',
    'C++': '#DB2777',
    Java: '#D97706',
    Dart: '#0891B2',
    MATLAB: '#B45309',
  };
  return map[lang] || '#64748B';
}

export default function Stats({ githubUser, repos, loading, onSelectLanguage }: StatsProps) {
  const languages = useMemo(() => {
    if (!repos.length) return [];
    const counts: Record<string, number> = {};
    repos.forEach((r) => {
      if (r.language) counts[r.language] = (counts[r.language] || 0) + 1;
    });
    const total = Object.values(counts).reduce((a, b) => a + b, 0);
    return Object.entries(counts)
      .map(([name, count]) => ({
        name,
        count,
        pct: total > 0 ? Math.round((count / total) * 100) : 0,
        color: getLangColor(name),
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);
  }, [repos]);

  const memberSince = useMemo(() => {
    if (!githubUser?.created_at) return '2023';
    return new Date(githubUser.created_at).toLocaleDateString('en-US', {
      month: 'short',
      year: 'numeric',
    });
  }, [githubUser]);

  return (
    <section
      id="github-stats"
      className="py-12 sm:py-16 border-t border-black/[0.06] dark:border-white/[0.07] relative z-10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <InteractiveCard
          tilt={false}
          spotlightColor="rgba(13, 148, 136, 0.12)"
          className="rounded-3xl p-6 sm:p-8 space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-[#0D9488] dark:text-[#2DD4BF]">
                Open Source
              </p>
              <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#141413] dark:text-white mt-1">
                GitHub Activity{' '}
                <span className="font-serif italic font-normal text-[#52524E] dark:text-[#9CA3AF]">
                  @{PROFILE.githubUsername}
                </span>
              </h3>
            </div>
            <a
              href={PROFILE.githubReposUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] hover:underline self-start sm:self-auto"
            >
              <span>View all repositories</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-5 border-y border-black/[0.06] dark:border-white/[0.07]">
            <div>
              <p className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#2563EB] dark:text-[#60A5FA]">
                {loading ? '—' : <AnimatedCounter value={githubUser?.public_repos ?? repos.length} />}
              </p>
              <p className="text-xs font-mono text-[#52524E] dark:text-[#9CA3AF] mt-1">Public Repos</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0D9488] dark:text-[#2DD4BF]">
                {loading ? '—' : <AnimatedCounter value={githubUser?.followers ?? 0} />}
              </p>
              <p className="text-xs font-mono text-[#52524E] dark:text-[#9CA3AF] mt-1">Followers</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#EA580C] dark:text-[#FB923C]">
                {loading ? '—' : <AnimatedCounter value={githubUser?.following ?? 0} />}
              </p>
              <p className="text-xs font-mono text-[#52524E] dark:text-[#9CA3AF] mt-1">Following</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#141413] dark:text-white pt-1">
                {loading ? '—' : memberSince}
              </p>
              <p className="text-xs font-mono text-[#52524E] dark:text-[#9CA3AF] mt-1">Member Since</p>
            </div>
          </div>

          {languages.length > 0 && (
            <div className="space-y-3">
              <div className="flex h-3 w-full rounded-full overflow-hidden gap-0.5 bg-black/[0.05] dark:bg-black/40">
                {languages.map((lang) => (
                  <button
                    key={lang.name}
                    type="button"
                    onClick={() => onSelectLanguage(lang.name)}
                    style={{ width: `${Math.max(lang.pct, 4)}%`, backgroundColor: lang.color }}
                    title={`Filter repos by ${lang.name} (${lang.pct}%)`}
                    className="h-full hover:opacity-80 transition-opacity cursor-pointer"
                    aria-label={`Filter repositories by ${lang.name}`}
                  />
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                {languages.map((lang) => (
                  <button
                    key={lang.name}
                    type="button"
                    onClick={() => onSelectLanguage(lang.name)}
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs bg-white/80 dark:bg-white/[0.04] border border-black/[0.07] dark:border-white/[0.08] hover:border-[#2563EB]/45 text-[#141413] dark:text-[#E5E7EB] transition-colors cursor-pointer"
                  >
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: lang.color }} />
                    <span className="font-semibold">{lang.name}</span>
                    <span className="font-mono text-[#52524E] dark:text-[#9CA3AF]">{lang.pct}%</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </InteractiveCard>
      </div>
    </section>
  );
}
