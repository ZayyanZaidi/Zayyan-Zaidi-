import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Briefcase, GraduationCap, ChevronDown } from 'lucide-react';
import { TIMELINE } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

export default function Journey() {
  const [openId, setOpenId] = useState<string>('farokht-intern');

  return (
    <section id="journey" className="py-16 sm:py-24 border-t border-black/[0.06] dark:border-white/[0.07]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Journey"
          title="Experience &"
          emphasis="education."
          subtitle="Tap any milestone to expand key deliverables or coursework."
        />

        <div className="relative space-y-3 before:absolute before:left-[19px] before:top-4 before:bottom-4 before:w-px before:bg-black/[0.09] dark:before:bg-white/[0.1] hidden sm:block">
          {TIMELINE.map((item) => {
            const isOpen = openId === item.id;
            const isExp = item.kind === 'Experience';
            return (
              <div key={item.id} className="relative pl-12">
                <span
                  className={`absolute left-2.5 top-5 w-5 h-5 rounded-full flex items-center justify-center border ${
                    isExp
                      ? 'bg-[#2563EB] dark:bg-[#60A5FA] text-white dark:text-[#0E1012] border-transparent'
                      : 'bg-[#FAF9F6] dark:bg-[#0E1012] text-[#5C5C57] dark:text-[#9CA3AF] border-black/15 dark:border-white/20'
                  }`}
                >
                  {isExp ? <Briefcase className="w-2.5 h-2.5" /> : <GraduationCap className="w-2.5 h-2.5" />}
                </span>

                <div className="studio-card rounded-2xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? '' : item.id)}
                    className="w-full p-5 text-left flex items-start justify-between gap-4 cursor-pointer"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-mono text-[#2563EB] dark:text-[#60A5FA] font-semibold">
                          {item.period}
                        </span>
                        <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#F4F3EE] dark:bg-white/[0.06] text-[#5C5C57] dark:text-[#9CA3AF]">
                          {item.kind}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-[#141413] dark:text-white">{item.title}</h3>
                      <p className="text-xs font-mono text-[#5C5C57] dark:text-[#9CA3AF]">{item.org}</p>
                      <p className="text-sm text-[#5C5C57] dark:text-[#9CA3AF] pt-1 leading-relaxed">
                        {item.summary}
                      </p>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-[#5C5C57] shrink-0 mt-1 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 pt-2 border-t border-black/[0.06] dark:border-white/[0.07] space-y-3">
                          <ul className="space-y-1.5 text-sm text-[#141413] dark:text-[#E5E7EB]">
                            {item.details.map((d) => (
                              <li key={d} className="flex gap-2">
                                <span className="text-[#2563EB] dark:text-[#60A5FA]">•</span>
                                <span>{d}</span>
                              </li>
                            ))}
                          </ul>
                          <div className="flex flex-wrap gap-1.5">
                            {item.tags.map((t) => (
                              <span
                                key={t}
                                className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[#F4F3EE] dark:bg-white/[0.06] text-[#5C5C57] dark:text-[#D1D5DB]"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            );
          })}
        </div>

        {/* Clean stacked mobile timeline (zero cramped left gutters) */}
        <div className="space-y-3 sm:hidden">
          {TIMELINE.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={`m-${item.id}`} className="studio-card rounded-2xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? '' : item.id)}
                  className="w-full p-4 text-left flex items-start justify-between gap-3 cursor-pointer"
                >
                  <div className="space-y-1 min-w-0">
                    <p className="text-[11px] font-mono text-[#2563EB] dark:text-[#60A5FA] font-semibold">
                      {item.period} · {item.kind}
                    </p>
                    <h3 className="text-base font-bold text-[#141413] dark:text-white">{item.title}</h3>
                    <p className="text-xs font-mono text-[#5C5C57] dark:text-[#9CA3AF]">{item.org}</p>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-[#5C5C57] shrink-0 mt-1 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4 pt-2 border-t border-black/[0.06] dark:border-white/[0.07] space-y-2.5 text-xs text-[#141413] dark:text-[#E5E7EB]">
                        <p className="text-[#5C5C57] dark:text-[#9CA3AF]">{item.summary}</p>
                        {item.details.map((d) => (
                          <p key={d}>• {d}</p>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
