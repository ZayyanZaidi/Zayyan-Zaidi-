import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, Sparkles } from 'lucide-react';
import { SKILL_CATEGORIES, SkillEntry } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

export default function Skills() {
  const [selectedCat, setSelectedCat] = useState<string>('all');
  const [activeSkill, setActiveSkill] = useState<SkillEntry & { categoryTitle: string }>({
    ...SKILL_CATEGORIES[2].skills[0], // Oracle Cloud (OCI) default
    categoryTitle: SKILL_CATEGORIES[2].title,
  });

  const visibleSkills = useMemo(() => {
    const cats =
      selectedCat === 'all'
        ? SKILL_CATEGORIES
        : SKILL_CATEGORIES.filter((c) => c.id === selectedCat);
    return cats.flatMap((c) => c.skills.map((s) => ({ ...s, categoryTitle: c.title })));
  }, [selectedCat]);

  return (
    <section id="skills" className="py-16 sm:py-24 border-t border-black/[0.06] dark:border-white/[0.07]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Capabilities"
          title="Tools & practical"
          emphasis="scope."
          subtitle="Select any capability to see where I applied it in shipped work or certifications."
        />

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-2 mb-6">
          <button
            type="button"
            onClick={() => setSelectedCat('all')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium shrink-0 transition-colors cursor-pointer border ${
              selectedCat === 'all'
                ? 'bg-[#141413] dark:bg-white text-white dark:text-[#0E1012] border-transparent'
                : 'bg-white dark:bg-[#16191D] text-[#5C5C57] dark:text-[#9CA3AF] border-black/[0.08] dark:border-white/[0.08]'
            }`}
          >
            All
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCat(cat.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium shrink-0 transition-colors cursor-pointer border ${
                selectedCat === cat.id
                  ? 'bg-[#141413] dark:bg-white text-white dark:text-[#0E1012] border-transparent'
                  : 'bg-white dark:bg-[#16191D] text-[#5C5C57] dark:text-[#9CA3AF] border-black/[0.08] dark:border-white/[0.08]'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-7 studio-card rounded-3xl p-5 sm:p-6">
            <div className="flex flex-wrap gap-2">
              {visibleSkills.map((skill) => {
                const active = activeSkill.name === skill.name;
                const certified = skill.tag === 'Certified';
                return (
                  <button
                    key={skill.name}
                    type="button"
                    onMouseEnter={() => setActiveSkill(skill)}
                    onClick={() => setActiveSkill(skill)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs sm:text-[13px] font-medium transition-all cursor-pointer border ${
                      active
                        ? 'bg-[#141413] dark:bg-white text-white dark:text-[#0E1012] border-transparent shadow-xs'
                        : certified
                        ? 'bg-orange-500/[0.08] text-orange-800 dark:text-orange-200 border-orange-500/25 hover:border-orange-500/55'
                        : 'bg-[#FAF9F6] dark:bg-white/[0.04] text-[#141413] dark:text-[#E5E7EB] border-black/[0.08] dark:border-white/[0.08] hover:border-[#2563EB]/40'
                    }`}
                  >
                    {certified && !active && <Sparkles className="w-3 h-3 shrink-0" />}
                    <span>{skill.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 studio-card rounded-3xl p-6 flex flex-col justify-between min-h-[210px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSkill.name}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#2563EB] dark:text-[#60A5FA]">
                    {activeSkill.categoryTitle}
                  </span>
                  <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#F4F3EE] dark:bg-white/[0.06] text-[#5C5C57] dark:text-[#D1D5DB]">
                    {activeSkill.tag}
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl font-bold tracking-tight text-[#141413] dark:text-white">
                    {activeSkill.name}
                  </h3>
                  <p className="text-sm text-[#5C5C57] dark:text-[#9CA3AF] leading-relaxed mt-2">
                    {activeSkill.scope}
                  </p>
                </div>

                <div className="pt-3 border-t border-black/[0.06] dark:border-white/[0.07] flex items-start gap-2 text-xs text-[#5C5C57] dark:text-[#9CA3AF]">
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#141413] dark:text-white font-semibold">Applied in:</strong>{' '}
                    {activeSkill.usedIn}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
