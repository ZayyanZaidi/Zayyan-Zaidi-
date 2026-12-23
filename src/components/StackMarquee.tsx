const ITEMS = [
  { label: 'Full-Stack MERN', color: 'bg-[#2563EB]' },
  { label: 'Oracle Cloud (OCI)', color: 'bg-[#EA580C]' },
  { label: 'Google ADK Agents', color: 'bg-[#0D9488]' },
  { label: 'TypeScript & React', color: 'bg-[#2563EB]' },
  { label: 'Software Project Mgmt', color: 'bg-[#EA580C]' },
  { label: 'Python & SQL Systems', color: 'bg-[#0D9488]' },
  { label: 'SQA & ER Modeling', color: 'bg-[#2563EB]' },
  { label: 'Cloud Run & Vercel', color: 'bg-[#EA580C]' },
];

export default function StackMarquee() {
  const repeated = [...ITEMS, ...ITEMS];

  return (
    <div
      className="relative py-5 border-y border-black/[0.06] dark:border-white/[0.07] overflow-hidden bg-white/45 dark:bg-white/[0.02] backdrop-blur-xs"
      aria-label="Core disciplines ticker"
    >
      {/* Edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#F8F6F1] dark:from-[#0B0E14] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#F8F6F1] dark:from-[#0B0E14] to-transparent z-10" />

      <div className="marquee-track flex w-max items-center gap-8 sm:gap-12">
        {repeated.map((item, idx) => (
          <span
            key={`${item.label}-${idx}`}
            className="inline-flex items-center gap-3 text-sm sm:text-base font-medium tracking-tight text-[#141413]/80 dark:text-white/80 whitespace-nowrap select-none"
          >
            <span className={`w-2 h-2 rounded-full ${item.color} opacity-85`} />
            <span className="font-serif italic text-lg sm:text-xl font-normal">{item.label}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
