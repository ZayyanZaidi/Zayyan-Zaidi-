import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import SectionHeading from './SectionHeading';
import InteractiveCard from './InteractiveCard';
import { OracleEmblem, GoogleCloudEmblem } from './BrandMarks';

export default function Credentials() {
  const [expandedId, setExpandedId] = useState<string>('cert-oci-foundations');

  const oracleCert = CERTIFICATIONS.find((c) => c.accent === 'oracle')!;
  const googleCerts = CERTIFICATIONS.filter((c) => c.accent === 'google');

  return (
    <section
      id="credentials"
      className="py-16 sm:py-24 border-t border-black/[0.06] dark:border-white/[0.07] relative z-10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="03 · Credentials"
          title="Cloud & AI"
          emphasis="certifications."
          subtitle="Verified foundations spanning Oracle Cloud Infrastructure and Google Cloud AI Agents."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Featured Associate Credential: Oracle Cloud Infrastructure */}
          <div className="lg:col-span-6">
            <InteractiveCard
              spotlightColor="rgba(234, 88, 12, 0.16)"
              className="rounded-3xl p-6 sm:p-7 h-full flex flex-col justify-between border-orange-500/25 dark:border-orange-400/25 bg-gradient-to-br from-[#FFF7ED]/95 via-white/90 to-white/85 dark:from-[#431407]/40 dark:via-[#121721]/85 dark:to-[#121721]/85"
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#EA580C]/12 text-[#C2410C] dark:text-[#FDBA74] border border-[#EA580C]/20">
                    Associate Certification
                  </span>
                  <span className="text-xs font-mono text-[#52524E] dark:text-[#9CA3AF]">
                    {oracleCert.date}
                  </span>
                </div>

                <div className="flex items-start gap-4">
                  <OracleEmblem className="w-12 h-12 shrink-0 shadow-md rounded-[14px]" />
                  <div>
                    <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#141413] dark:text-white leading-snug">
                      {oracleCert.title}
                    </h3>
                    <p className="text-xs font-mono text-[#EA580C] dark:text-[#FB923C] mt-1">
                      {oracleCert.issuer} · {oracleCert.badgeId}
                    </p>
                  </div>
                </div>

                <p className="text-sm text-[#52524E] dark:text-[#D1D5DB] leading-relaxed">
                  {oracleCert.summary}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-5 mt-6 border-t border-orange-500/15">
                {oracleCert.tags.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-full text-[11px] font-mono bg-white/90 dark:bg-black/35 border border-orange-500/20 text-[#141413] dark:text-orange-100"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </InteractiveCard>
          </div>

          {/* Google Cloud Skill Badges */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            {googleCerts.map((cert) => {
              const isOpen = expandedId === cert.id;
              return (
                <InteractiveCard
                  key={cert.id}
                  id={cert.id}
                  tilt={false}
                  spotlightColor="rgba(13, 148, 136, 0.14)"
                  className="rounded-3xl flex-1 flex flex-col justify-center"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? '' : cert.id)}
                    className="w-full p-5 sm:p-6 flex items-start justify-between gap-4 text-left cursor-pointer"
                  >
                    <div className="flex items-start gap-3.5 min-w-0">
                      <GoogleCloudEmblem className="w-11 h-11 shrink-0 rounded-xl shadow-sm" />
                      <div className="min-w-0">
                        <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#0D9488] dark:text-[#2DD4BF]">
                          {cert.provider} · {cert.date}
                        </p>
                        <h4 className="text-base sm:text-lg font-bold text-[#141413] dark:text-white leading-snug mt-0.5">
                          {cert.title}
                        </h4>
                        <p className="text-xs font-mono text-[#52524E] dark:text-[#9CA3AF] mt-0.5">
                          {cert.issuer} · {cert.badgeId}
                        </p>
                      </div>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-[#52524E] shrink-0 mt-1 transition-transform ${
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
                          <p className="text-sm text-[#52524E] dark:text-[#9CA3AF] leading-relaxed">
                            {cert.summary}
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {cert.tags.map((t) => (
                              <span
                                key={t}
                                className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-black/[0.04] dark:bg-white/[0.06] text-[#141413] dark:text-[#E5E7EB]"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </InteractiveCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
