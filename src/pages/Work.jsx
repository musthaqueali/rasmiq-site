import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { SERVICE_SHOWCASES } from '../data/showcases';
import { SERVICE_PILLARS, SERVICES } from '../data/services';
import { CmyDots } from '../components/GremlinMarks';

const TINTS = ['#fbe4dc', '#eff7ce', '#e1e7ff', '#e2ece4', '#fbe4dc'];

export default function Work() {
  const [filter, setFilter] = useState('all');
  const visible =
    filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) =>
          p.services.some((slug) => SERVICES.find((s) => s.slug === slug)?.pillarId === filter)
        );

  const labelFor = (slug) => SERVICES.find((s) => s.slug === slug)?.title || slug;

  return (
    <div className="bg-paper text-ink">
      <section className="pt-[142px] sm:pt-[156px] pb-14 border-b border-[var(--line)]">
        <div className="max-w-[1680px] mx-auto px-[var(--gutter)]">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6 font-mono text-[12px] uppercase tracking-[0.08em] text-mute">
            <span>04 / Portfolio</span>
            <span className="inline-flex items-center gap-2 text-ink">
              <CmyDots size={8} /> REAL BUILDS ONLY
            </span>
          </div>
          <h1 className="mg-disp text-[clamp(3.2rem,10vw,10rem)] leading-[0.84]">
            WEBSITES &amp; APPS WE’VE BUILT<span className="text-pink">.</span>
          </h1>
          <div className="mt-10 flex flex-wrap gap-2">
            {[{ id: 'all', label: 'All Projects' }, ...SERVICE_PILLARS.map((p) => ({ id: p.id, label: `${p.num} ${p.label.split(' ')[0]}` }))].map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-4 py-2 rounded-full font-mono text-[12px] uppercase tracking-[0.06em] cursor-pointer transition-colors ${
                    active ? 'bg-ink text-paper' : 'border border-[var(--line-strong)] bg-white hover:bg-paper-2'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="max-w-[1680px] mx-auto px-[var(--gutter)] py-16 space-y-8">
        {visible.map((p, idx) => (
          <article
            key={p.slug}
            style={{ backgroundColor: TINTS[idx % TINTS.length] }}
            className="rounded-[28px] border border-ink/20 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
              <div className="font-mono text-[11.5px] uppercase tracking-[0.08em] text-ink/70 mb-3">
                0{idx + 1} · {p.sector} · {p.status}
              </div>
              <h2 className="mg-cond-72 text-[clamp(2.5rem,5vw,5rem)]">{p.title}</h2>
              <p className="text-[16px] text-ink/80 mt-4 leading-relaxed">{p.summary}</p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {p.services.map((s) => (
                  <Link
                    key={s}
                    to={`/services/${s}`}
                    className="font-mono text-[10px] uppercase px-2.5 py-1 rounded-full border border-ink/25 bg-white/70 hover:bg-ink hover:text-paper transition-colors"
                  >
                    {labelFor(s)}
                  </Link>
                ))}
              </div>
              <Link
                to={`/projects/${p.slug}`}
                data-cur="Click to view"
                className="mt-7 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-ink text-paper text-[14px] font-medium hover:bg-pink transition-colors"
              >
                Read case study <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
              <div className="rounded-2xl overflow-hidden border-[1.5px] border-ink bg-[#151515] aspect-[16/10]">
                {p.coverImage ? (
                  <img
                    src={p.coverImage}
                    alt={p.title}
                    className={`w-full h-full ${p.coverFit === 'contain' ? 'object-contain p-5' : 'object-cover object-top'}`}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center font-mono text-yellow text-[13px] p-6 text-center">
                    MT Traders — Collections Dashboard · PostgreSQL + A4 Bilingual PDF
                  </div>
                )}
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* UNIQUE SHOWCASE GALLERY ACROSS ALL 18 SERVICES */}
      <section className="bg-ink text-paper py-20">
        <div className="max-w-[1680px] mx-auto px-[var(--gutter)]">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <div>
              <div className="font-mono text-[11.5px] uppercase tracking-[0.08em] text-yellow mb-3">
                Service Showcases · 18 / 18 Unique
              </div>
              <h2 className="mg-disp text-[clamp(2.4rem,5.5vw,5.2rem)] leading-[0.86]">
                One dedicated build or concept per service<span className="text-pink">.</span>
              </h2>
            </div>
            <p className="text-[14.5px] text-mute-dark max-w-[420px] leading-relaxed">
              Verified client &amp; studio builds are labeled directly. Additional service mockups are clearly marked <span className="text-paper font-medium">Studio Concept</span> so you always know what is live vs. illustrative.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((svc) => {
              const sc = SERVICE_SHOWCASES[svc.slug];
              if (!sc) return null;
              return (
                <Link
                  key={svc.slug}
                  to={`/services/${svc.slug}`}
                  className="group rounded-2xl border border-[var(--line-dark)] bg-ink-2 overflow-hidden flex flex-col hover:border-pink transition-colors"
                >
                  <div className="aspect-[16/10] bg-[#1a1a19] overflow-hidden relative">
                    <img
                      src={sc.image}
                      alt={sc.title}
                      className={`w-full h-full group-hover:scale-[1.03] transition-transform duration-500 ${
                        sc.fit === 'contain' ? 'object-contain p-4 bg-[#f2f1ec]' : 'object-cover object-top'
                      }`}
                    />
                    <span
                      className={`absolute top-3 left-3 font-mono text-[9.5px] uppercase tracking-[0.08em] px-2.5 py-1 rounded-full ${
                        sc.badgeTone === 'real' ? 'bg-yellow text-ink font-medium' : 'bg-pink text-white'
                      }`}
                    >
                      {sc.badge}
                    </span>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <div className="font-mono text-[10.5px] uppercase text-mute-dark">
                        {svc.number} · {svc.title}
                      </div>
                      <h3 className="font-display font-bold text-[19px] text-paper mt-1.5 group-hover:text-pink-hover transition-colors">
                        {sc.title}
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase text-yellow">
                      Explore service <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
