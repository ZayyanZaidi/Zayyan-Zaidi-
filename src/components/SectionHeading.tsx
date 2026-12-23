import { motion } from 'motion/react';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  emphasis?: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export default function SectionHeading({
  eyebrow,
  title,
  emphasis,
  subtitle,
  align = 'left',
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-10 sm:mb-12 ${
        align === 'center' ? 'text-center max-w-2xl mx-auto' : 'max-w-2xl'
      }`}
    >
      <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-[#2563EB] dark:text-[#60A5FA] mb-2.5">
        {eyebrow}
      </p>
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#141413] dark:text-[#F3F4F6] leading-[1.1]">
        {title}{' '}
        {emphasis && (
          <span className="font-serif italic font-normal text-[#2563EB] dark:text-[#60A5FA]">
            {emphasis}
          </span>
        )}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm sm:text-[15px] text-[#5C5C57] dark:text-[#9CA3AF] leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
