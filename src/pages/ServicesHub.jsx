import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SERVICE_PILLARS, SERVICES } from '../data/services';
import { SERVICE_SHOWCASES } from '../data/showcases';
import { CmyDots } from '../components/GremlinMarks';

export default function ServicesHub() {
  const [activePillar, setActivePillar] = useState('all');
  const visiblePillars =
    activePillar === 'all'
      ? SERVICE_PILLARS
      : SERVICE_PILLARS.filter((p) => p.id === activePillar);

  return (
    <div className="bg-paper text-ink">
      <section className="pt-[142px] sm:pt-[156px] pb-14 border-b border-[var(--line)]">
        <div className="max-w-[1680px] mx-auto px-[var(--gutter)]">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6 font-mono text-[12px] uppercase tracking-[0.08em] text-mute">
            <span>All Services · {SERVICES.length} Capabilities</span>
            <span className="inline-flex items-center gap-2 text-ink">
              <CmyDots size={8} /> WORLDWIDE REMOTE
            </span>
          </div>
          <h1 className="mg-disp text-[clamp(3.2rem,10vw,10rem)] leading-[0.84]">
            EVERYTHING WE BUILD<span className="text-pink">.</span>
          </h1>
          <p className="text-[19px] text-mute mt-6 max-w-[700px] leading-relaxed">
            Full-spectrum digital capabilities across Code, Creativity, Conversion, and Consulting—each page opens a detailed breakdown of offerings, 7-step process, stack, FAQs, and real proof.
          </p>

          <div className="mt-9 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActivePillar('all')}
              className={`px-4 py-2 rounded-full font-mono text-[12px] uppercase tracking-[0.06em] cursor-pointer transition-colors ${
                activePillar === 'all'
                  ? 'bg-ink text-paper'
                  : 'border border-[var(--line-strong)] bg-white hover:bg-paper-2'
              }`}
            >
              All ({SERVICES.length})
            </button>
            {SERVICE_PILLARS.map((p) => {
              const count = SERVICES.filter((s) => s.pillarId === p.id).length;
              const active = activePillar === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActivePillar(p.id)}
                  className={`px-4 py-2 rounded-full font-mono text-[12px] uppercase tracking-[0.06em] cursor-pointer transition-colors ${
                    active
                      ? 'bg-ink text-paper'
                      : 'border border-[var(--line-strong)] bg-white hover:bg-paper-2'
                  }`}
                >
                  {p.num} {p.label.split(' ')[0]} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="max-w-[1680px] mx-auto px-[var(--gutter)] py-16 space-y-20">
        {visiblePillars.map((pillar) => {
          const items = SERVICES.filter((s) => s.pillarId === pillar.id);
          return (
            <section key={pillar.id}>
              <div className="flex flex-wrap items-end justify-between gap-4 pb-6 mb-8 border-b border-[var(--line)]">
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-[14px] text-pink-text font-medium">
                    {pillar.num}
                  </span>
                  <h2 className="mg-cond-72 text-[clamp(2.4rem,5vw,4.6rem)]">
                    {pillar.label}
                  </h2>
                </div>
                <span className="font-mono text-[12px] uppercase text-mute">
                  {items.length} Detailed {items.length === 1 ? 'Service' : 'Services'}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {items.map((svc, idx) => {
                  const sc = SERVICE_SHOWCASES[svc.slug];
                  return (
                    <Link
                      key={svc.slug}
                      to={`/services/${svc.slug}`}
                      style={{ backgroundColor: pillar.tint }}
                      className="group rounded-[22px] border border-ink/20 overflow-hidden flex flex-col justify-between hover:-translate-y-0.5 transition-transform"
                    >
                      <div
                        className="h-[6px] w-full"
                        style={{
                          backgroundColor: ['#ff4f1f', '#2952ff', '#c8f031'][idx % 3],
                        }}
                      />
                      {sc && (
                        <div className="aspect-[16/10] w-full bg-[#151515] border-b border-ink/15 overflow-hidden relative">
                          <img
                            src={sc.image}
                            alt={sc.title}
                            className={`w-full h-full group-hover:scale-[1.03] transition-transform duration-500 ${
                              sc.fit === 'contain' ? 'object-contain p-3 bg-[#f2f1ec]' : 'object-cover object-top'
                            }`}
                          />
                          <span
                            className={`absolute top-2.5 left-2.5 font-mono text-[9px] uppercase tracking-[0.08em] px-2.5 py-0.5 rounded-full ${
                              sc.badgeTone === 'real' ? 'bg-ink text-yellow' : 'bg-pink text-white'
                            }`}
                          >
                            {sc.badge}
                          </span>
                        </div>
                      )}
                      <div className="p-6 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between font-mono text-[11px] uppercase text-ink/70 mb-3">
                            <span>{svc.number}</span>
                            <span>{sc ? sc.title : `${svc.relatedProjects.length} linked builds`}</span>
                          </div>
                          <h3 className="mg-cond-72 text-[30px] leading-[0.9] text-ink">
                            {svc.title}
                          </h3>
                          <p className="text-[14px] font-semibold text-ink/85 mt-2.5">
                            {svc.shortTitle}
                          </p>
                          <p className="text-[13.5px] text-ink/75 mt-2 leading-relaxed">
                            {svc.tagline}
                          </p>
                        </div>
                        <span className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-ink text-paper text-[12.5px] font-medium w-fit group-hover:bg-pink transition-colors">
                          Explore details <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <section className="bg-ink text-paper py-20">
        <div className="max-w-[1680px] mx-auto px-[var(--gutter)] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <div className="font-mono text-[11px] uppercase text-yellow mb-2">
              Not sure which service fits?
            </div>
            <h2 className="mg-disp text-[clamp(2.2rem,5vw,4.6rem)]">
              Let’s map your plan<span className="text-pink">.</span>
            </h2>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-paper text-ink font-semibold hover:bg-yellow transition-colors w-fit shrink-0"
          >
            Get a quote <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
