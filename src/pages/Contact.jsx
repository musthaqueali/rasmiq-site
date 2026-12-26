import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check, Mail, Phone, MessageCircle, ArrowUpRight } from 'lucide-react';
import { CmyDots } from '../components/GremlinMarks';
import { SERVICES } from '../data/services';
import { SOCIAL_LINKS } from '../data/social';

export default function Contact() {
  const [params] = useSearchParams();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    pkg: params.get('service') || 'Shopify & Web Renovation',
    billing: 'One-off sprint',
    message: '',
  });
  const [sent, setSent] = useState(false);

  const mailto = `mailto:musthaqueali42@gmail.com?subject=${encodeURIComponent(
    `RASMIQ Quote: ${form.pkg}`
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nService: ${form.pkg}\nBilling: ${form.billing}\n\n${form.message}`
  )}`;

  const wa = `https://wa.me/917012318459?text=${encodeURIComponent(
    `Hi Rasmiq, I'm ${form.name}. Interested in: ${form.pkg} (${form.billing}). ${form.message}`
  )}`;

  return (
    <div className="bg-paper text-ink">
      <section className="pt-[142px] sm:pt-[156px] pb-14 border-b border-[var(--line)]">
        <div className="max-w-[1680px] mx-auto px-[var(--gutter)]">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6 font-mono text-[12px] uppercase tracking-[0.08em] text-mute">
            <span>07 / Contact Rasmiq</span>
            <span className="inline-flex items-center gap-2 text-ink">
              <CmyDots size={8} /> WORLDWIDE SERVICE
            </span>
          </div>
          <h1 className="mg-disp text-[clamp(3.6rem,11vw,11rem)] leading-[0.82]">
            LET’S TALK<span className="text-pink">.</span>
          </h1>
        </div>
      </section>

      <section className="max-w-[1680px] mx-auto px-[var(--gutter)] py-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-[24px] border border-ink/20 bg-[#eff7ce] p-7 space-y-4">
            <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink/70">
              Direct Contact
            </div>
            <a href="tel:+917012318459" className="flex items-center gap-3 font-display font-bold text-[24px] hover:text-pink-text">
              <Phone className="w-5 h-5" /> +91 7012318459
            </a>
            <a href="mailto:musthaqueali42@gmail.com" className="flex items-center gap-3 text-[16px] font-medium hover:text-pink-text break-all">
              <Mail className="w-5 h-5 shrink-0" /> musthaqueali42@gmail.com
            </a>
            <a
              href={SOCIAL_LINKS.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-ink text-paper font-medium text-[14px] hover:bg-[#25D366] hover:text-ink transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp directly
            </a>
            <div className="pt-3 flex flex-wrap gap-2">
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-ink/25 bg-white font-mono text-[11px] uppercase tracking-[0.06em] hover:bg-ink hover:text-paper transition-colors"
              >
                LinkedIn <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-ink/25 bg-white font-mono text-[11px] uppercase tracking-[0.06em] hover:bg-pink hover:text-white hover:border-pink transition-colors"
              >
                Instagram <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
          <div className="rounded-[24px] border border-ink/20 bg-[#e1e7ff] p-7">
            <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink/70 mb-2">
              Worldwide Service
            </div>
            <p className="text-[15.5px] text-ink/85 leading-relaxed">
              100% remote studio working with founders and businesses worldwide. Reply within 24 hours.
            </p>
          </div>
        </div>

        {/* 6-Field Clean MediaGremlin Quote Form */}
        <div className="lg:col-span-7 rounded-[26px] border-[1.5px] border-ink bg-white p-7 sm:p-10">
          {!sent ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[11px] uppercase text-mute mb-1.5">Name *</label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-ink/25 bg-paper focus:border-pink focus:outline-none"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[11px] uppercase text-mute mb-1.5">Email *</label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-ink/25 bg-paper focus:border-pink focus:outline-none"
                    placeholder="you@brand.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[11px] uppercase text-mute mb-1.5">Phone / WhatsApp</label>
                  <input
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-ink/25 bg-paper focus:border-pink focus:outline-none"
                    placeholder="+91..."
                  />
                </div>
                <div>
                  <label className="block font-mono text-[11px] uppercase text-mute mb-1.5">Package / Service</label>
                  <select
                    value={form.pkg}
                    onChange={(e) => setForm({ ...form, pkg: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-ink/25 bg-paper focus:border-pink focus:outline-none"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.slug} value={s.title}>{s.title}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase text-mute mb-1.5">How would you like to pay?</label>
                <select
                  value={form.billing}
                  onChange={(e) => setForm({ ...form, billing: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-ink/25 bg-paper focus:border-pink focus:outline-none"
                >
                  <option>One-off sprint</option>
                  <option>Monthly care retainer</option>
                  <option>Not sure yet</option>
                </select>
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase text-mute mb-1.5">Tell me about your project *</label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-ink/25 bg-paper focus:border-pink focus:outline-none resize-none"
                  placeholder="Website link, Instagram, or what you want to build..."
                />
              </div>

              <button
                type="submit"
                className="px-8 py-3.5 rounded-full bg-pink text-white font-semibold text-[15px] hover:bg-pink-hover transition-colors cursor-pointer"
              >
                Prepare quote request →
              </button>
            </form>
          ) : (
            <div className="py-10 text-center">
              <span className="w-14 h-14 rounded-full bg-yellow text-ink inline-flex items-center justify-center mb-4">
                <Check className="w-7 h-7" />
              </span>
              <h2 className="mg-cond-72 text-[42px]">Ready to send, {form.name}!</h2>
              <p className="text-[15.5px] text-mute mt-3 max-w-[440px] mx-auto">
                Choose WhatsApp or email to send your pre-filled quote straight to Rasmiq.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <a href={wa} target="_blank" rel="noreferrer" className="px-6 py-3 rounded-full bg-[#25D366] text-ink font-semibold text-[14px]">
                  Send on WhatsApp
                </a>
                <a href={mailto} className="px-6 py-3 rounded-full bg-ink text-paper font-semibold text-[14px]">
                  Send via Email
                </a>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
