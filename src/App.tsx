import { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StackMarquee from './components/StackMarquee';
import Projects from './components/Projects';
import Journey from './components/Journey';
import Credentials from './components/Credentials';
import Skills from './components/Skills';
import Stats from './components/Stats';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CommandPalette from './components/CommandPalette';
import MotionBackground from './components/MotionBackground';
import { GitHubUser, GitHubRepo } from './types';
import { PROFILE, FEATURED_PROJECTS, ProjectItem } from './data/portfolioData';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('studio-theme');
    if (saved) return saved === 'dark';
    return false;
  });

  const [paletteOpen, setPaletteOpen] = useState(false);
  const [workTab, setWorkTab] = useState<'featured' | 'github'>('featured');
  const [selectedLanguage, setSelectedLanguage] = useState<string>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const [githubUser, setGithubUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('studio-theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('studio-theme', 'light');
    }
  }, [darkMode]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const fetchGitHub = async () => {
      setLoading(true);
      try {
        const [uRes, rRes] = await Promise.all([
          fetch(`https://api.github.com/users/${PROFILE.githubUsername}`),
          fetch(`https://api.github.com/users/${PROFILE.githubUsername}/repos?sort=updated&per_page=100`),
        ]);
        if (uRes.ok) setGithubUser(await uRes.json());
        if (rRes.ok) {
          const data = await rRes.json();
          setRepos(data.filter((r: { fork: boolean }) => !r.fork));
        }
      } catch (err) {
        console.error('GitHub sync error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchGitHub();
  }, []);

  const handleJump = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleOpenProject = useCallback((projectId: string) => {
    const found = FEATURED_PROJECTS.find((p) => p.id === projectId);
    if (found) {
      setWorkTab('featured');
      setActiveProject(found);
    }
  }, []);

  const handleSelectLanguage = useCallback((lang: string) => {
    setSelectedLanguage(lang);
    setWorkTab('github');
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <div
      id="app-container"
      className="min-h-screen bg-[#F8F6F1] dark:bg-[#0B0E14] text-[#141413] dark:text-[#F3F4F6] transition-colors duration-300 overflow-x-clip relative"
    >
      <MotionBackground />

      <header className="sticky top-0 z-40 w-full">
        <Navbar
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          onOpenPalette={() => setPaletteOpen(true)}
        />
      </header>

      <main className="relative z-10">
        <Hero
          githubUser={githubUser}
          loading={loading}
          onOpenProject={handleOpenProject}
          onJump={handleJump}
        />

        <StackMarquee />

        <Projects
          repos={repos}
          loading={loading}
          activeTab={workTab}
          setActiveTab={setWorkTab}
          selectedLanguage={selectedLanguage}
          setSelectedLanguage={setSelectedLanguage}
          activeProject={activeProject}
          setActiveProject={setActiveProject}
        />

        <Journey />

        <Credentials />

        <Skills />

        <Stats
          githubUser={githubUser}
          repos={repos}
          loading={loading}
          onSelectLanguage={handleSelectLanguage}
        />

        <Contact />
      </main>

      <Footer />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onJump={handleJump}
      />
    </div>
  );
}
