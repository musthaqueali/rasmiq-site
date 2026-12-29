import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { EyeTrio, CmyDots } from '../components/GremlinMarks';
import { SOCIAL_LINKS } from '../data/social';

export default function About() {
  return (
    <div className="bg-paper text-ink">
      <section className="pt-[142px] sm:pt-[156px] pb-16 border-b border-[var(--line)]">
        <div className="max-w-[1680px] mx-auto px-[var(--gutter)]">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6 font-mono text-[12px] uppercase tracking-[0.08em] text-mute">
            <span>06 / About Rasmiq</span>
            <span className="inline-flex items-center gap-2 text-ink">
              <CmyDots size={8} /> WORLDWIDE REMOTE
            </span>
          </div>
          <h1 className="mg-disp text-[clamp(3.2rem,10vw,10rem)] leading-[0.84]">
            BUILT REMOTE<span className="text-pink">.</span>
          </h1>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <EyeTrio size={42} gap={6} />
            <p className="text-[19px] sm:text-[22px] text-ink max-w-[680px] leading-[1.45] font-medium">
              RASMIQ blends the Arabic roots <strong>Rasm</strong> (design, form) and <strong>Rasmi</strong> (official, built to standard)—one sharp studio for logos, Shopify stores, renovations, ERP dashboards, mobile apps &amp; workflow automation.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-[1680px] mx-auto px-[var(--gutter)] py-20 grid grid-cols-1 md:grid-cols-3 gap-5">
        {[
          { num: '01', bg: '#fbe4dc', title: 'Honest proof only', body: 'No fake office addresses, no stock portraits, no invented numbers. Only real work shipped.' },
          { num: '02', bg: '#eff7ce', title: 'Worldwide remote', body: 'Direct WhatsApp, call & email access with zero agency middle layers or slow office meetings.' },
          { num: '03', bg: '#e1e7ff', title: 'Design + systems', body: 'Every logo ties straight into working stores, mobile apps, dashboards, and workflow automation.' },
        ].map((c) => (
          <div key={c.num} style={{ backgroundColor: c.bg }} className="rounded-[24px] border border-ink/20 p-8">
            <span className="font-mono text-[12px] text-ink/70">{c.num}</span>
            <h2 className="mg-cond-72 text-[36px] mt-4">{c.title}</h2>
            <p className="text-[15.5px] text-ink/80 mt-3 leading-relaxed">{c.body}</p>
          </div>
        ))}
      </section>

      <section className="bg-ink text-paper py-20">
        <div className="max-w-[1680px] mx-auto px-[var(--gutter)] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <h2 className="mg-disp text-[clamp(2.4rem,5vw,4.8rem)]">
            Ready to talk<span className="text-pink">?</span>
          </h2>
          <div className="flex flex-wrap gap-3">
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full border border-[var(--line-dark)] text-paper font-mono text-[11.5px] uppercase tracking-[0.06em] hover:border-cyan hover:text-cyan transition-colors"
            >
              LinkedIn <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full border border-[var(--line-dark)] text-paper font-mono text-[11.5px] uppercase tracking-[0.06em] hover:border-pink hover:text-pink-hover transition-colors"
            >
              Instagram <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-paper text-ink font-semibold hover:bg-yellow transition-colors w-fit"
            >
              Get a quote <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
