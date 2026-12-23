import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cloud, Sparkles, ChevronDown, Award } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

export default function Credentials() {
  const [expandedId, setExpandedId] = useState<string>('cert-oci-foundations');

  const oracleCert = CERTIFICATIONS.find((c) => c.accent === 'oracle')!;
  const googleCerts = CERTIFICATIONS.filter((c) => c.accent === 'google');

  return (
    <section
      id="credentials"
      className="py-16 sm:py-24 border-t border-black/[0.06] dark:border-white/[0.07]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Credentials"
          title="Cloud & AI"
          emphasis="certifications."
          subtitle="Verified foundations spanning Oracle Cloud Infrastructure and Google Cloud AI Agents."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Featured Associate Certificate: Oracle Cloud Infrastructure */}
          <div className="lg:col-span-6 studio-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between bg-gradient-to-br from-[#FFF7ED] via-white to-white dark:from-[#431407]/35 dark:via-[#16191D] dark:to-[#16191D] border-orange-500/20 dark:border-orange-500/25">
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-orange-500/12 text-orange-700 dark:text-orange-300">
                  <Award className="w-3.5 h-3.5" />
                  <span>Associate Certification</span>
                </span>
                <span className="text-xs font-mono text-[#5C5C57] dark:text-[#9CA3AF]">
                  {oracleCert.date}
                </span>
              </div>

              <div className="space-y-2">
                <div className="w-11 h-11 rounded-2xl bg-orange-500/15 text-orange-600 dark:text-orange-400 flex items-center justify-center">
                  <Cloud className="w-5 h-5" />
                </div>
                <h3 className="text-2xl font-bold tracking-tight text-[#141413] dark:text-white leading-snug pt-1">
                  {oracleCert.title}
                </h3>
                <p className="text-xs font-mono text-orange-700 dark:text-orange-300">
                  {oracleCert.issuer} · ID: {oracleCert.badgeId}
                </p>
              </div>

              <p className="text-sm text-[#5C5C57] dark:text-[#D1D5DB] leading-relaxed">
                {oracleCert.summary}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-5 mt-5 border-t border-black/[0.06] dark:border-white/[0.08]">
              {oracleCert.tags.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-full text-[11px] font-mono bg-white/90 dark:bg-black/30 border border-orange-500/20 text-[#141413] dark:text-orange-100"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Google Cloud Skill Badges */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            {googleCerts.map((cert) => {
              const isOpen = expandedId === cert.id;
              return (
                <div
                  key={cert.id}
                  id={cert.id}
                  className="studio-card rounded-3xl overflow-hidden flex-1 flex flex-col justify-center"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? '' : cert.id)}
                    className="w-full p-5 sm:p-6 flex items-start justify-between gap-4 text-left cursor-pointer"
                  >
                    <div className="flex items-start gap-3.5 min-w-0">
                      <div className="w-10 h-10 rounded-2xl bg-sky-500/12 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                        <Sparkles className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-mono font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-300">
                          {cert.provider} · {cert.date}
                        </p>
                        <h4 className="text-base sm:text-lg font-bold text-[#141413] dark:text-white leading-snug mt-0.5">
                          {cert.title}
                        </h4>
                        <p className="text-xs font-mono text-[#5C5C57] dark:text-[#9CA3AF] mt-0.5">
                          {cert.issuer} · {cert.badgeId}
                        </p>
                      </div>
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
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-6 pb-5 pt-2 border-t border-black/[0.06] dark:border-white/[0.07] space-y-3">
                          <p className="text-sm text-[#5C5C57] dark:text-[#9CA3AF] leading-relaxed">
                            {cert.summary}
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {cert.tags.map((t) => (
                              <span
                                key={t}
                                className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[#F4F3EE] dark:bg-white/[0.06] text-[#141413] dark:text-[#E5E7EB]"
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
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
