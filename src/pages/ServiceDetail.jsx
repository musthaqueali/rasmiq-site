import { useState } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Plus, Minus } from 'lucide-react';
import { getServiceBySlug, SERVICES } from '../data/services';
import { SERVICE_SHOWCASES } from '../data/showcases';
import { getProjectsByService } from '../data/projects';
import { CmyDots } from '../components/GremlinMarks';

const TINTS = ['#fbe4dc', '#eff7ce', '#e1e7ff', '#e2ece4'];

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);
  const [openFaq, setOpenFaq] = useState(0);

  if (!service) return <Navigate to="/services/systems" replace />;

  const showcase = SERVICE_SHOWCASES[service.slug];
  const relatedProjects = getProjectsByService(service.slug);
  const relatedServices = service.relatedServices
    .map((s) => SERVICES.find((item) => item.slug === s))
    .filter(Boolean);

  return (
    <div className="bg-paper text-ink">
      {/* INNER PAGE HEADER (.ph style matching MediaGremlin!) */}
      <section className="pt-[142px] sm:pt-[156px] pb-16 border-b border-[var(--line)]">
        <div className="max-w-[1680px] mx-auto px-[var(--gutter)]">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6 font-mono text-[12px] uppercase tracking-[0.08em] text-mute">
            <span>{service.number} / {service.pillar}</span>
            <span className="inline-flex items-center gap-2 text-ink">
              <CmyDots size={8} /> WORLDWIDE REMOTE
            </span>
          </div>
          <h1 className="mg-disp text-[clamp(3.2rem,9.5vw,9.5rem)] leading-[0.84]">
            {service.title}<span className="text-pink">.</span>
          </h1>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link
              to="/services"
              className="font-mono text-[11.5px] uppercase tracking-[0.08em] underline underline-offset-4 hover:text-pink-text"
            >
              ← All 18 services
            </Link>
          </div>
          <div className="mt-8 pt-8 border-t border-[var(--line)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <p className="lg:col-span-7 text-[19px] sm:text-[22px] text-ink leading-[1.45] font-medium max-w-[700px]">
              {service.summary}
            </p>
            <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
              <Link
                to={`/contact?service=${service.slug}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-ink text-paper font-medium text-[15px] hover:bg-pink transition-colors"
              >
                Get a quote <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#offerings"
                className="inline-flex items-center px-6 py-3.5 rounded-full border border-[var(--line-strong)] text-ink font-medium text-[15px] hover:bg-paper-2"
              >
                See capabilities
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* UNIQUE SERVICE SHOWCASE VISUAL (Real Build OR clearly labeled Studio Concept) */}
      {showcase && (
        <section className="max-w-[1680px] mx-auto px-[var(--gutter)] py-16">
          <div
            className={`rounded-[26px] border border-ink/15 p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${
              showcase.badgeTone === 'real' ? 'bg-[#eff7ce]' : 'bg-[#fbe4dc]'
            }`}
          >
            <div className="lg:col-span-5">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span
                  className={`font-mono text-[10.5px] uppercase tracking-[0.08em] px-3 py-1 rounded-full ${
                    showcase.badgeTone === 'real'
                      ? 'bg-ink text-yellow'
                      : 'bg-pink text-white'
                  }`}
                >
                  {showcase.badge}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink/70">
                  {service.number} · {showcase.sector}
                </span>
              </div>
              <h2 className="mg-cond-72 text-[clamp(2.2rem,4.4vw,4.2rem)] leading-[0.86]">
                {showcase.title}
              </h2>
              <p className="text-[16px] text-ink/80 mt-4 leading-relaxed">{showcase.summary}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                {showcase.projectSlug ? (
                  <Link
                    to={`/projects/${showcase.projectSlug}`}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-ink text-paper text-[14px] font-medium hover:bg-pink transition-colors"
                  >
                    Open case study <ArrowRight className="w-4 h-4" />
                  </Link>
                ) : (
                  <Link
                    to={`/contact?service=${service.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-ink text-paper text-[14px] font-medium hover:bg-pink transition-colors"
                  >
                    Request a build like this <ArrowRight className="w-4 h-4" />
                  </Link>
                )}
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className="aspect-[16/10] rounded-2xl overflow-hidden border-[1.5px] border-ink bg-white shadow-[0_24px_48px_-24px_rgba(14,14,14,0.3)]">
                <img
                  src={showcase.image}
                  alt={showcase.title}
                  className={`w-full h-full ${
                    showcase.fit === 'contain' ? 'object-contain p-4 bg-[#f2f1ec]' : 'object-cover object-top'
                  }`}
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 6 NUMBERED OFFERINGS */}
      <section id="offerings" className="bg-ink text-paper py-20">
        <div className="max-w-[1680px] mx-auto px-[var(--gutter)]">
          <div className="font-mono text-[12px] uppercase tracking-[0.08em] text-yellow mb-3">
            Capabilities
          </div>
          <h2 className="mg-disp text-[clamp(2.6rem,6vw,6rem)] mb-12">What we provide</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {service.offerings.map((o, i) => (
              <div key={o.num} className="rounded-2xl border border-[var(--line-dark)] bg-ink-2 p-7">
                <span className="font-mono text-[12px]" style={{ color: ['#ff4f1f', '#c8f031', '#2952ff'][i % 3] }}>
                  {o.num}
                </span>
                <h3 className="font-display font-bold text-[22px] mt-4">{o.title}</h3>
                <p className="text-[14.5px] text-mute-dark mt-2 leading-relaxed">{o.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7-STEP PROCESS */}
      <section className="max-w-[1680px] mx-auto px-[var(--gutter)] py-20">
        <div className="font-mono text-[12px] uppercase tracking-[0.08em] text-mute mb-3">
          How it works
        </div>
        <h2 className="mg-disp text-[clamp(2.4rem,5.5vw,5.4rem)] mb-10">
          Seven clear steps<span className="text-pink">.</span>
        </h2>
        <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {service.process.map((step) => (
            <div key={step.step} className="py-5 grid grid-cols-12 gap-4 items-baseline">
              <span className="col-span-2 sm:col-span-1 font-mono text-[15px] font-medium text-pink-text">
                {step.step}
              </span>
              <h3 className="col-span-10 sm:col-span-3 font-display font-bold uppercase text-[20px]">
                {step.name}
              </h3>
              <p className="col-span-12 sm:col-span-8 text-[15.5px] text-mute leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-2">
          {service.stack.map((t) => (
            <span key={t} className="font-mono text-[11px] uppercase px-3.5 py-1.5 rounded-full border border-ink/25 bg-white">
              {t}
            </span>
          ))}
        </div>
        <p className="text-[13px] text-mute mt-5 max-w-[700px]">{service.disclaimer}</p>
      </section>

      {/* CONNECTED PROJECTS */}
      <section className="bg-paper-2 border-y border-[var(--line)] py-20">
        <div className="max-w-[1680px] mx-auto px-[var(--gutter)]">
          <h2 className="mg-disp text-[clamp(2.4rem,5vw,5rem)] mb-10">
            Related <span className="text-cyan-deep">work.</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relatedProjects.map((p, idx) => (
              <Link
                key={p.slug}
                to={`/projects/${p.slug}`}
                style={{ backgroundColor: TINTS[idx % TINTS.length] }}
                className="group rounded-2xl border border-ink/20 p-6 flex items-center justify-between gap-4 hover:-translate-y-0.5 transition-transform"
              >
                <div>
                  <div className="font-mono text-[11px] uppercase text-ink/70">{p.sector}</div>
                  <div className="mg-cond-72 text-[34px] mt-1">{p.title}</div>
                </div>
                <span className="w-11 h-11 rounded-full bg-ink text-paper inline-flex items-center justify-center shrink-0">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* BOLD PINK FAQ BAND */}
      <section className="bg-pink text-white py-20">
        <div className="max-w-[1000px] mx-auto px-[var(--gutter)]">
          <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/85 mb-2">
            Questions
          </div>
          <h2 className="mg-disp text-[clamp(2.6rem,6vw,5.4rem)] mb-10 text-white">
            Frequently asked.
          </h2>
          <div className="divide-y divide-white/25 border-y border-white/25">
            {service.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full py-5 flex items-center justify-between gap-6 text-left cursor-pointer"
                  >
                    <span className="font-display font-bold text-[20px] sm:text-[22px]">{faq.q}</span>
                    <span className="w-9 h-9 rounded-full border border-white/40 inline-flex items-center justify-center shrink-0">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 text-[16px] text-white/95 leading-relaxed pr-12">{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* RELATED SERVICES */}
      <section className="max-w-[1680px] mx-auto px-[var(--gutter)] py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {relatedServices.map((rs, i) => (
            <Link
              key={rs.slug}
              to={`/services/${rs.slug}`}
              style={{ backgroundColor: TINTS[(i + 1) % TINTS.length] }}
              className="rounded-2xl border border-ink/20 p-6 hover:-translate-y-0.5 transition-transform"
            >
              <div className="font-mono text-[11px] text-ink/70 mb-2">{rs.number}</div>
              <div className="mg-disp text-[26px]">{rs.title}</div>
              <p className="text-[13.5px] text-ink/75 mt-2">{rs.shortTitle}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
