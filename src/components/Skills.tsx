import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { SKILL_CATEGORIES, SkillEntry } from '../data/portfolioData';
import SectionHeading from './SectionHeading';
import InteractiveCard from './InteractiveCard';

const CAT_ACCENT: Record<string, { dot: string; text: string; active: string; spot: string }> = {
  languages: {
    dot: 'bg-[#2563EB]',
    text: 'text-[#2563EB] dark:text-[#60A5FA]',
    active: 'bg-[#2563EB] text-white border-transparent',
    spot: 'rgba(37, 99, 235, 0.14)',
  },
  web: {
    dot: 'bg-[#0D9488]',
    text: 'text-[#0D9488] dark:text-[#2DD4BF]',
    active: 'bg-[#0D9488] text-white border-transparent',
    spot: 'rgba(13, 148, 136, 0.14)',
  },
  'cloud-ai': {
    dot: 'bg-[#EA580C]',
    text: 'text-[#EA580C] dark:text-[#FB923C]',
    active: 'bg-[#EA580C] text-white border-transparent',
    spot: 'rgba(234, 88, 12, 0.15)',
  },
  'pm-qa': {
    dot: 'bg-[#1D4ED8]',
    text: 'text-[#1D4ED8] dark:text-[#93C5FD]',
    active: 'bg-[#1D4ED8] text-white border-transparent',
    spot: 'rgba(29, 78, 216, 0.14)',
  },
};

export default function Skills() {
  const [selectedCat, setSelectedCat] = useState<string>('all');
  const [activeSkill, setActiveSkill] = useState<
    SkillEntry & { categoryTitle: string; categoryId: string }
  >({
    ...SKILL_CATEGORIES[2].skills[0], // Oracle Cloud (OCI)
    categoryTitle: SKILL_CATEGORIES[2].title,
    categoryId: SKILL_CATEGORIES[2].id,
  });

  const visibleSkills = useMemo(() => {
    const cats =
      selectedCat === 'all'
        ? SKILL_CATEGORIES
        : SKILL_CATEGORIES.filter((c) => c.id === selectedCat);
    return cats.flatMap((c) =>
      c.skills.map((s) => ({ ...s, categoryTitle: c.title, categoryId: c.id }))
    );
  }, [selectedCat]);

  const accent = CAT_ACCENT[activeSkill.categoryId] || CAT_ACCENT.languages;

  return (
    <section
      id="skills"
      className="py-16 sm:py-24 border-t border-black/[0.06] dark:border-white/[0.07] relative z-10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="04 · Capabilities"
          title="Tools & practical"
          emphasis="scope."
          subtitle="Hover or tap any capability to see where it shows up in real builds and certifications."
        />

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-2 mb-6">
          <button
            type="button"
            onClick={() => setSelectedCat('all')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold shrink-0 transition-colors cursor-pointer border ${
              selectedCat === 'all'
                ? 'bg-[#141413] dark:bg-white text-white dark:text-[#0B0E14] border-transparent'
                : 'bg-white/75 dark:bg-[#131822]/75 text-[#52524E] dark:text-[#9CA3AF] border-black/[0.08] dark:border-white/[0.08]'
            }`}
          >
            All Domains
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCat(cat.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold shrink-0 transition-colors cursor-pointer border ${
                selectedCat === cat.id
                  ? CAT_ACCENT[cat.id].active
                  : 'bg-white/75 dark:bg-[#131822]/75 text-[#52524E] dark:text-[#9CA3AF] border-black/[0.08] dark:border-white/[0.08]'
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  selectedCat === cat.id ? 'bg-white' : CAT_ACCENT[cat.id].dot
                }`}
              />
              <span>{cat.title}</span>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-7 studio-card rounded-3xl p-5 sm:p-6">
            <div className="flex flex-wrap gap-2">
              {visibleSkills.map((skill) => {
                const active = activeSkill.name === skill.name;
                const skAccent = CAT_ACCENT[skill.categoryId] || CAT_ACCENT.languages;
                return (
                  <motion.button
                    whileTap={{ scale: 0.96 }}
                    key={skill.name}
                    type="button"
                    onMouseEnter={() => setActiveSkill(skill)}
                    onClick={() => setActiveSkill(skill)}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs sm:text-[13px] font-semibold transition-all cursor-pointer border ${
                      active
                        ? `${skAccent.active} shadow-sm`
                        : 'bg-white/80 dark:bg-white/[0.04] text-[#141413] dark:text-[#E5E7EB] border-black/[0.08] dark:border-white/[0.08] hover:border-black/25 dark:hover:border-white/25'
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                        active ? 'bg-white' : skAccent.dot
                      }`}
                    />
                    <span>{skill.name}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <InteractiveCard
              tilt={false}
              spotlightColor={accent.spot}
              className="rounded-3xl p-6 h-full flex flex-col justify-between min-h-[210px]"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSkill.name}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-[11px] font-mono font-bold uppercase tracking-wider ${accent.text}`}>
                      {activeSkill.categoryTitle}
                    </span>
                    <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-black/[0.045] dark:bg-white/[0.07] text-[#52524E] dark:text-[#D1D5DB]">
                      {activeSkill.tag}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-2xl font-extrabold tracking-tight text-[#141413] dark:text-white">
                      {activeSkill.name}
                    </h3>
                    <p className="text-sm text-[#52524E] dark:text-[#9CA3AF] leading-relaxed mt-2">
                      {activeSkill.scope}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-black/[0.06] dark:border-white/[0.07] flex items-start gap-2 text-xs text-[#52524E] dark:text-[#9CA3AF]">
                    <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${accent.text}`} />
                    <span>
                      <strong className="text-[#141413] dark:text-white font-semibold">Applied in:</strong>{' '}
                      {activeSkill.usedIn}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </InteractiveCard>
          </div>
        </div>
      </div>
    </section>
  );
}
