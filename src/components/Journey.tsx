import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { TIMELINE } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

export default function Journey() {
  const [openId, setOpenId] = useState<string>('farokht-intern');

  return (
    <section
      id="journey"
      className="py-16 sm:py-24 border-t border-black/[0.06] dark:border-white/[0.07] relative z-10"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="02 · Journey"
          title="Experience &"
          emphasis="education."
          subtitle="Tap any milestone to expand deliverables and coursework."
        />

        <div className="relative space-y-4 sm:before:absolute sm:before:left-[18px] sm:before:top-6 sm:before:bottom-6 sm:before:w-[2px] sm:before:bg-gradient-to-b sm:before:from-[#2563EB] sm:before:via-[#0D9488] sm:before:to-[#EA580C]/40">
          {TIMELINE.map((item, idx) => {
            const isOpen = openId === item.id;
            const isExp = item.kind === 'Experience';
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="relative sm:pl-12"
              >
                {/* Colorful numbered / live-pulse timeline node */}
                <span
                  className={`hidden sm:flex absolute left-1.5 top-5 w-7 h-7 rounded-full items-center justify-center font-mono text-[10px] font-bold shadow-sm ${
                    isExp
                      ? 'bg-gradient-to-br from-[#2563EB] to-[#0D9488] text-white'
                      : 'bg-white dark:bg-[#131822] text-[#141413] dark:text-white border border-black/[0.12] dark:border-white/[0.15]'
                  }`}
                >
                  {isExp && (
                    <span className="absolute inset-0 rounded-full bg-[#2563EB] opacity-30 animate-ping" />
                  )}
                  <span className="relative z-10">0{idx + 1}</span>
                </span>

                <div className="studio-card rounded-2xl overflow-hidden transition-colors hover:border-[#2563EB]/30">
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? '' : item.id)}
                    className="w-full p-5 text-left flex items-start justify-between gap-4 cursor-pointer"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`text-[11px] font-mono font-bold ${
                            isExp
                              ? 'text-[#2563EB] dark:text-[#60A5FA]'
                              : 'text-[#0D9488] dark:text-[#2DD4BF]'
                          }`}
                        >
                          {item.period}
                        </span>
                        <span
                          className={`text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full font-semibold ${
                            isExp
                              ? 'bg-[#2563EB]/10 text-[#1D4ED8] dark:text-[#93C5FD]'
                              : 'bg-black/[0.045] dark:bg-white/[0.07] text-[#52524E] dark:text-[#D1D5DB]'
                          }`}
                        >
                          {item.kind}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-[#141413] dark:text-white">{item.title}</h3>
                      <p className="text-xs font-mono text-[#52524E] dark:text-[#9CA3AF]">{item.org}</p>
                      <p className="text-sm text-[#52524E] dark:text-[#9CA3AF] pt-1 leading-relaxed">
                        {item.summary}
                      </p>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-[#52524E] shrink-0 mt-1 transition-transform ${
                        isOpen ? 'rotate-180 text-[#2563EB]' : ''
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
                              <li key={d} className="flex gap-2.5">
                                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#0D9488] shrink-0" />
                                <span>{d}</span>
                              </li>
                            ))}
                          </ul>
                          <div className="flex flex-wrap gap-1.5">
                            {item.tags.map((t) => (
                              <span
                                key={t}
                                className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-black/[0.04] dark:bg-white/[0.06] text-[#52524E] dark:text-[#D1D5DB]"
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
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
