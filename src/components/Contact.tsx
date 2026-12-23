import React, { useState } from 'react';
import {
  Mail,
  MessageSquare,
  Send,
  Copy,
  Check,
  Linkedin,
  Github,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [copied, setCopied] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const handleCopy = (val: string, key: string) => {
    navigator.clipboard?.writeText(val);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    const subject = encodeURIComponent(form.subject || `Portfolio Inquiry from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setForm({ name: '', email: '', subject: '', message: '' });
    }, 3500);
  };

  const handleWhatsApp = () => {
    const msg = form.message
      ? `Hi Zayyan, I'm ${form.name || 'a visitor'}.${form.email ? ` (${form.email})` : ''}\n${
          form.subject ? `Re: ${form.subject}\n` : ''
        }\n${form.message}`
      : 'Hi Zayyan, I saw your portfolio and would love to connect!';
    window.open(`${PROFILE.whatsappUrl}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-24 border-t border-black/[0.06] dark:border-white/[0.07]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let’s work"
          emphasis="together."
          subtitle="Open to Software Project Management, Full-Stack internships, and meaningful collaborations."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-5 space-y-3">
            <div className="studio-card rounded-2xl p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-[#F4F3EE] dark:bg-white/[0.06] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-[#141413] dark:text-white" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-[#5C5C57] dark:text-[#9CA3AF]">
                    Email
                  </p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-sm font-semibold text-[#141413] dark:text-white hover:text-[#2563EB] truncate block"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(PROFILE.email, 'email')}
                className="p-2 rounded-lg text-[#5C5C57] hover:bg-black/[0.05] dark:hover:bg-white/[0.08] cursor-pointer shrink-0"
                aria-label="Copy email"
              >
                {copied === 'email' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            <div className="studio-card rounded-2xl p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-[#F4F3EE] dark:bg-white/[0.06] flex items-center justify-center shrink-0">
                  <MessageSquare className="w-4 h-4 text-[#141413] dark:text-white" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-[#5C5C57] dark:text-[#9CA3AF]">
                    WhatsApp
                  </p>
                  <a
                    href={PROFILE.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-[#141413] dark:text-white hover:text-[#2563EB] truncate block"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(PROFILE.phone, 'phone')}
                className="p-2 rounded-lg text-[#5C5C57] hover:bg-black/[0.05] dark:hover:bg-white/[0.08] cursor-pointer shrink-0"
                aria-label="Copy phone number"
              >
                {copied === 'phone' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="studio-card studio-card-hover rounded-2xl p-4 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-[#F4F3EE] dark:bg-white/[0.06] flex items-center justify-center shrink-0">
                  <Linkedin className="w-4 h-4 text-[#141413] dark:text-white" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-[#5C5C57] dark:text-[#9CA3AF]">
                    LinkedIn
                  </p>
                  <p className="text-sm font-semibold text-[#141413] dark:text-white truncate">
                    {PROFILE.linkedinDisplay}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#5C5C57] shrink-0" />
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="studio-card studio-card-hover rounded-2xl p-4 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-[#F4F3EE] dark:bg-white/[0.06] flex items-center justify-center shrink-0">
                  <Github className="w-4 h-4 text-[#141413] dark:text-white" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-[#5C5C57] dark:text-[#9CA3AF]">
                    GitHub
                  </p>
                  <p className="text-sm font-semibold text-[#141413] dark:text-white truncate">
                    github.com/{PROFILE.githubUsername}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#5C5C57] shrink-0" />
            </a>
          </div>

          <div className="lg:col-span-7 studio-card rounded-3xl p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-[11px] font-mono uppercase tracking-wider text-[#5C5C57] dark:text-[#9CA3AF] mb-1.5">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                    placeholder="Your name"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAF9F6] dark:bg-black/30 border border-black/[0.09] dark:border-white/[0.1] text-sm text-[#141413] dark:text-white placeholder:text-[#5C5C57]/60 focus:outline-none focus:border-[#2563EB]"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-[11px] font-mono uppercase tracking-wider text-[#5C5C57] dark:text-[#9CA3AF] mb-1.5">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                    placeholder="you@company.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAF9F6] dark:bg-black/30 border border-black/[0.09] dark:border-white/[0.1] text-sm text-[#141413] dark:text-white placeholder:text-[#5C5C57]/60 focus:outline-none focus:border-[#2563EB]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-[11px] font-mono uppercase tracking-wider text-[#5C5C57] dark:text-[#9CA3AF] mb-1.5">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))}
                  placeholder="Role, project, or collaboration"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FAF9F6] dark:bg-black/30 border border-black/[0.09] dark:border-white/[0.1] text-sm text-[#141413] dark:text-white placeholder:text-[#5C5C57]/60 focus:outline-none focus:border-[#2563EB]"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-[11px] font-mono uppercase tracking-wider text-[#5C5C57] dark:text-[#9CA3AF] mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                  placeholder="Share a short note about what you're hiring for or building..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FAF9F6] dark:bg-black/30 border border-black/[0.09] dark:border-white/[0.1] text-sm text-[#141413] dark:text-white placeholder:text-[#5C5C57]/60 focus:outline-none focus:border-[#2563EB] resize-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#141413] hover:bg-[#2a2a28] dark:bg-white dark:hover:bg-zinc-200 text-[#FAF9F6] dark:text-[#0E1012] text-sm font-semibold transition-colors cursor-pointer"
                >
                  {sent ? <CheckCircle2 className="w-4 h-4" /> : <Send className="w-4 h-4" />}
                  <span>{sent ? 'Opening Mail App' : 'Send Email'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleWhatsApp}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-black/[0.12] dark:border-white/[0.14] text-sm font-medium text-[#141413] dark:text-white hover:border-[#2563EB]/50 transition-colors cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
