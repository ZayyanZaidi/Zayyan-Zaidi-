import { useMemo } from 'react';
import { ExternalLink } from 'lucide-react';
import { GitHubUser, GitHubRepo } from '../types';
import { PROFILE } from '../data/portfolioData';

interface StatsProps {
  githubUser: GitHubUser | null;
  repos: GitHubRepo[];
  loading: boolean;
  onSelectLanguage: (lang: string) => void;
}

function getLangColor(lang: string): string {
  const map: Record<string, string> = {
    TypeScript: '#2563EB',
    JavaScript: '#D97706',
    Python: '#0F766E',
    HTML: '#EA580C',
    CSS: '#6366F1',
    'C++': '#DB2777',
    Java: '#9A3412',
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
      className="py-12 sm:py-16 border-t border-black/[0.06] dark:border-white/[0.07]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="studio-card rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-[#2563EB] dark:text-[#60A5FA]">
                Open Source
              </p>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#141413] dark:text-white mt-1">
                GitHub Activity{' '}
                <span className="font-serif italic font-normal text-[#5C5C57] dark:text-[#9CA3AF]">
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

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-4 border-y border-black/[0.06] dark:border-white/[0.07]">
            <div>
              <p className="text-2xl sm:text-3xl font-bold tracking-tight text-[#141413] dark:text-white">
                {loading ? '—' : githubUser?.public_repos ?? repos.length}
              </p>
              <p className="text-xs font-mono text-[#5C5C57] dark:text-[#9CA3AF] mt-0.5">Public Repos</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold tracking-tight text-[#141413] dark:text-white">
                {loading ? '—' : githubUser?.followers ?? 0}
              </p>
              <p className="text-xs font-mono text-[#5C5C57] dark:text-[#9CA3AF] mt-0.5">Followers</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold tracking-tight text-[#141413] dark:text-white">
                {loading ? '—' : githubUser?.following ?? 0}
              </p>
              <p className="text-xs font-mono text-[#5C5C57] dark:text-[#9CA3AF] mt-0.5">Following</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold tracking-tight text-[#141413] dark:text-white">
                {loading ? '—' : memberSince}
              </p>
              <p className="text-xs font-mono text-[#5C5C57] dark:text-[#9CA3AF] mt-0.5">Member Since</p>
            </div>
          </div>

          {languages.length > 0 && (
            <div className="space-y-3">
              <div className="flex h-2.5 w-full rounded-full overflow-hidden gap-0.5 bg-[#F2F1EC] dark:bg-black/40">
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
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs bg-[#FAF9F6] dark:bg-white/[0.04] border border-black/[0.07] dark:border-white/[0.08] hover:border-[#2563EB]/45 text-[#141413] dark:text-[#E5E7EB] transition-colors cursor-pointer"
                  >
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: lang.color }} />
                    <span className="font-medium">{lang.name}</span>
                    <span className="font-mono text-[#5C5C57] dark:text-[#9CA3AF]">{lang.pct}%</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
