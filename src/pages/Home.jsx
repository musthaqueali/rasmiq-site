import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { EyeTrio, CmyDots } from '../components/GremlinMarks';
import TechBanner from '../components/TechBanner';
import HoverDotGrid from '../components/HoverDotGrid';
import { PROJECTS } from '../data/projects';

const CASE_TINTS = [
  { bg: '#fbe4dc', dot: '#ff4f1f' },
  { bg: '#eff7ce', dot: '#c8f031' },
  { bg: '#e1e7ff', dot: '#2952ff' },
  { bg: '#e2ece4', dot: '#ff4f1f' },
  { bg: '#fbe4dc', dot: '#2952ff' },
];

function MTPreviewBox() {
  return (
    <div className="w-full h-full bg-[#151515] text-paper p-5 flex flex-col justify-between font-mono text-[11px]">
      <div className="flex items-center justify-between text-yellow">
        <span>MT_TRADERS.ERP</span>
        <span className="px-2 py-0.5 rounded-full border border-yellow/40 text-[9px]">POSTGRES + PDF</span>
      </div>
      <div className="grid grid-cols-3 gap-2 my-3">
        {['Credit Ledger', 'Month-End', 'A4 ML/EN PDF'].map((x) => (
          <div key={x} className="rounded-lg border border-white/15 bg-white/5 p-2.5 text-[10px]">
            {x}
          </div>
        ))}
      </div>
      <div className="text-[10px] text-mute-dark">Authorised Dealer Collections Workflow</div>
    </div>
  );
}

export default function Home() {
  const [billing, setBilling] = useState('once'); // 'once' | 'monthly'
  const stmtRef = useRef(null);

  useEffect(() => {
    if (document.querySelector('script[src="/rasmiq-cloth/rasmiq-cloth.js"]')) return;
    const script = document.createElement('script');
    script.src = '/rasmiq-cloth/rasmiq-cloth.js';
    script.async = true;
    document.head.appendChild(script);
  }, []);

  const { scrollYProgress: stmtProgress } = useScroll({
    target: stmtRef,
    offset: ['start start', 'end end'],
  });

  const scrib1 = useTransform(stmtProgress, [0.05, 0.24], [0, 1]);
  const scrib2 = useTransform(stmtProgress, [0.22, 0.42], [0, 1]);
  const scrib3 = useTransform(stmtProgress, [0.40, 0.58], [0, 1]);
  const dim1 = useTransform(stmtProgress, [0.05, 0.24], [1, 0.28]);
  const dim2 = useTransform(stmtProgress, [0.22, 0.42], [1, 0.28]);
  const dim3 = useTransform(stmtProgress, [0.40, 0.58], [1, 0.28]);
  const coverY = useTransform(stmtProgress, [0.64, 0.90], ['105%', '0%']);

  return (
    <div className="bg-paper text-ink">
      <HoverDotGrid />
      {/* BAND 0 — KINETIC HERO (Exact MediaGremlin silhouette & hopping CMY eye trio!) */}
      <section className="relative pt-[108px] sm:pt-[120px] pb-16 min-h-[92vh] flex flex-col justify-between bg-paper overflow-hidden">
        <div className="max-w-[1680px] w-full mx-auto px-[var(--gutter)]">
          <h1 className="mg-disp text-[clamp(3.1rem,10.2vw,10.6rem)] text-ink leading-[0.86] select-none">
            <span className="block">SIMPLE</span>
            <span className="block pl-[clamp(10px,8vw,140px)]">BILLING FOR</span>
            <span className="flex flex-wrap items-center gap-4 sm:gap-7">
              <span>REAL SHOPS</span>
              <span className="inline-flex items-center pt-1 sm:pt-3">
                <span className="hidden sm:inline-flex">
                  <EyeTrio size={44} gap={8} hop />
                </span>
                <span className="inline-flex sm:hidden">
                  <EyeTrio size={28} gap={5} hop />
                </span>
              </span>
            </span>
          </h1>

          {/* Flagship RASMIQ POS Showcase */}
          <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-5 space-y-5">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e2ece4] border border-ink/15 font-mono text-[11px] uppercase tracking-[0.08em] text-ink">
                <span className="w-2 h-2 rounded-full bg-[#0f9d74]" />
                RASMIQ POS · Available now
              </span>
              <p className="text-[18px] sm:text-[21px] text-ink leading-[1.45] max-w-[460px] font-medium">
                Make a bill — your stock, cash, GST, accounts, and reports update by themselves. Clean, fast, and made for everyday shop owners in English &amp; Malayalam.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/pos"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-ink text-paper font-medium text-[15px] hover:bg-pink hover:text-white transition-colors"
                >
                  <span>Explore RASMIQ POS</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[var(--line-strong)] text-ink font-medium text-[15px] hover:bg-paper-2 transition-colors"
                >
                  Book a free demo
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <Link to="/pos" className="block rounded-[20px] border-[1.5px] border-ink bg-white overflow-hidden shadow-[10px_10px_0px_#0e0e0e] hover:-translate-y-0.5 transition-transform">
                <div className="h-[34px] px-4 border-b border-ink/15 bg-paper-2 flex items-center justify-between font-mono text-[11px] text-mute">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-pink" />
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow" />
                    <span className="w-2.5 h-2.5 rounded-full bg-cyan" />
                  </span>
                  <span>RASMIQ POS · Billing, Stock, GST &amp; Reports</span>
                  <span>LIVE</span>
                </div>
                <div className="p-3 sm:p-4 grid grid-cols-12 gap-3 bg-paper">
                  <div className="col-span-8 aspect-[16/10] rounded-xl overflow-hidden border border-ink/15 bg-white">
                    <img
                      src="/assets/rasmiq-pos-home.png"
                      alt="RASMIQ POS Home screen"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="col-span-4 flex flex-col gap-3">
                    <div className="flex-1 rounded-xl border border-ink/15 bg-[#fbe4dc] p-3 flex flex-col justify-between">
                      <span className="h-1.5 w-10 rounded-full bg-pink" />
                      <span className="font-display font-bold uppercase text-[13px] leading-tight">
                        Fast Billing
                      </span>
                    </div>
                    <div className="flex-1 rounded-xl border border-ink/15 bg-[#e1e7ff] p-3 flex flex-col justify-between">
                      <span className="h-1.5 w-10 rounded-full bg-cyan" />
                      <span className="font-display font-bold uppercase text-[13px] leading-tight">
                        Stock + GST
                      </span>
                    </div>
                    <div className="flex-1 rounded-xl border border-ink/15 bg-[#eff7ce] p-3 flex flex-col justify-between">
                      <span className="h-1.5 w-10 rounded-full bg-yellow" />
                      <span className="font-display font-bold uppercase text-[13px] leading-tight">
                        29 Reports
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          </div>

          <div className="mt-10 flex items-center justify-end gap-3 font-mono text-[11px] uppercase tracking-[0.1em] text-mute">
            <span>Scroll</span>
            <span className="w-[1px] h-9 bg-ink/20 relative overflow-hidden">
              <span className="scroll-line absolute inset-0 bg-ink" />
            </span>
          </div>
        </div>
      </section>

      {/* OUR APPS: RASMIQ POS (NOW) + RASMIQ DINE & STAY (COMING SOON) */}
      <section className="border-y border-[var(--line)] bg-white py-16 sm:py-20">
        <div className="max-w-[1680px] mx-auto px-[var(--gutter)]">
          <div className="font-mono text-[12px] uppercase tracking-[0.08em] text-mute mb-3">
            Our Software
          </div>
          <h2 className="mg-disp text-[clamp(2.4rem,5.4vw,5.2rem)] mb-10 max-w-[960px]">
            Built for shops today. <span className="text-pink">Growing tomorrow.</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link to="/pos" className="group rounded-2xl border-[1.5px] border-ink bg-[#eff7ce] p-7 flex flex-col justify-between shadow-[6px_6px_0px_#0e0e0e] hover:-translate-y-0.5 transition-transform">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-ink text-paper font-mono text-[10px] uppercase tracking-[0.08em] mb-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#4ade80]" />
                  Available now
                </span>
                <h3 className="font-display font-bold text-[30px] leading-tight">RASMIQ POS</h3>
                <p className="text-[15.5px] text-ink/80 mt-3 leading-relaxed">
                  For retail shops and wholesale. Fast billing, offline mode, UPI QR, stock, GST, offers, staff commission, 29 reports, live phone sales, QR Catalogue, and online store sync.
                </p>
              </div>
              <span className="inline-flex items-center gap-2 font-semibold text-[14.5px] mt-6 group-hover:translate-x-1 transition-transform">
                Explore RASMIQ POS <ArrowRight className="w-4 h-4" />
              </span>
            </Link>

            <div className="rounded-2xl border border-[var(--line-strong)] bg-paper p-7 flex flex-col justify-between">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-white border border-[var(--line-strong)] font-mono text-[10px] uppercase tracking-[0.08em] text-mute mb-4">
                  Coming soon
                </span>
                <h3 className="font-display font-bold text-[30px] leading-tight">RASMIQ Dine</h3>
                <p className="text-[15.5px] text-mute mt-3 leading-relaxed">
                  For restaurants, cafés, and bakeries. Simple table management, kitchen order tickets, waiter ordering, and QR menus.
                </p>
              </div>
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-mute mt-6">
                Separate focused app
              </span>
            </div>

            <div className="rounded-2xl border border-[var(--line-strong)] bg-paper p-7 flex flex-col justify-between">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-white border border-[var(--line-strong)] font-mono text-[10px] uppercase tracking-[0.08em] text-mute mb-4">
                  Coming soon
                </span>
                <h3 className="font-display font-bold text-[30px] leading-tight">RASMIQ Stay</h3>
                <p className="text-[15.5px] text-mute mt-3 leading-relaxed">
                  For hotels, lodges, and homestays. Easy room bookings, check-in and check-out, housekeeping, and guest billing.
                </p>
              </div>
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-mute mt-6">
                Separate focused app
              </span>
            </div>
          </div>
        </div>
      </section>

      <rasmiq-cloth images="/rasmiq-cloth/posters/1.jpg,/rasmiq-cloth/posters/2.jpg,/rasmiq-cloth/posters/3.jpg,/rasmiq-cloth/posters/4.jpg"></rasmiq-cloth>

      {/* BAND 1 — PINNED SCRIBBLE STRIKETHROUGH STATEMENT */}
      <section ref={stmtRef} className="relative h-[220vh] bg-paper border-t border-[var(--line)]">
        <div className="sticky top-0 h-screen overflow-hidden flex items-center justify-center">
          <div className="max-w-[1680px] w-full mx-auto px-[var(--gutter)]">
            <span className="inline-block -rotate-2 px-4 py-1.5 rounded-full border border-ink bg-yellow font-mono text-[11px] uppercase tracking-[0.08em] text-ink font-medium mb-8">
              What you won’t get
            </span>

            <div className="space-y-3 sm:space-y-4">
              {[
                { text: 'Templates.', prog: scrib1, op: dim1, d: 'M6 48 C180 28, 360 56, 560 36 C680 24, 780 42, 860 30' },
                { text: 'Agency bloat.', prog: scrib2, op: dim2, d: 'M8 42 C160 58, 410 22, 610 46 C760 54, 850 30, 940 38' },
                { text: 'Chasing replies.', prog: scrib3, op: dim3, d: 'M6 44 C200 22, 430 56, 650 32 C790 22, 880 46, 980 34' },
              ].map((line) => (
                <motion.div
                  key={line.text}
                  style={{ opacity: line.op }}
                  className="relative inline-block mr-10 mg-disp text-[clamp(2.8rem,8.8vw,8.6rem)] text-ink pr-4"
                >
                  <span>{line.text}</span>
                  <svg
                    viewBox="0 0 1000 80"
                    preserveAspectRatio="none"
                    className="absolute inset-x-0 top-1/2 -translate-y-1/2 w-full h-[0.65em] pointer-events-none overflow-visible"
                    aria-hidden="true"
                  >
                    <motion.path
                      d={line.d}
                      fill="none"
                      stroke="#ff4f1f"
                      strokeWidth="18"
                      strokeLinecap="round"
                      style={{ pathLength: line.prog }}
                    />
                  </svg>
                </motion.div>
              ))}
            </div>
          </div>

          {/* COVER DROP REVEAL */}
          <motion.div
            style={{ y: coverY }}
            className="absolute inset-0 bg-ink text-paper flex flex-col justify-center px-[var(--gutter)]"
          >
            <div className="max-w-[1400px] w-full mx-auto">
              <div className="mg-disp text-[clamp(3rem,9.5vw,9.4rem)] text-pink leading-[0.86]">
                Just systems that work.
              </div>
              <p className="text-[18px] sm:text-[22px] text-paper/85 mt-6 max-w-[680px] leading-relaxed">
                Direct remote studio collaborating worldwide—turning messy spreadsheets, DM-only orders, and outdated websites into clean brands, fast stores, and automated workflows.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* BAND 2 — ALTERNATING SOLID / OUTLINED MARQUEE */}
      <section className="mq-wrap border-y border-[var(--line)] py-7 bg-paper overflow-hidden">
        <div className="mq-track items-center">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center shrink-0">
              {[
                { t: 'RASMIQ POS', solid: true, dot: '#ff4f1f' },
                { t: 'RETAIL BILLING', solid: false, dot: '#c8f031' },
                { t: 'RASMIQ DINE SOON', solid: true, dot: '#2952ff' },
                { t: 'RASMIQ STAY SOON', solid: false, dot: '#ff4f1f' },
                { t: 'SHOPIFY & BRANDS', solid: true, dot: '#c8f031' },
                { t: 'SIMPLE SOFTWARE', solid: false, dot: '#2952ff' },
              ].map((item) => (
                <span key={`${dup}-${item.t}`} className="inline-flex items-center gap-8 px-4 shrink-0">
                  <span
                    className={`mg-cond-72 text-[clamp(2.8rem,6.2vw,6.4rem)] whitespace-nowrap ${
                      item.solid ? 'text-ink' : 'mg-outline-ink'
                    }`}
                  >
                    {item.t}
                  </span>
                  <span
                    className="w-4 h-4 rounded-full shrink-0"
                    style={{ backgroundColor: item.dot }}
                    aria-hidden="true"
                  />
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* TECHNOLOGY & TOOLS WE USE (User's explicit request styled natively!) */}
      <TechBanner />

      {/* BAND 3 — 2x2 HAIRLINE-DIVIDED .nums GRID */}
      <section className="max-w-[1680px] mx-auto px-[var(--gutter)] py-20 sm:py-28">
        <div className="font-mono text-[12px] uppercase tracking-[0.08em] text-mute mb-4">
          03 / Why Rasmiq
        </div>
        <h2 className="mg-disp text-[clamp(2.6rem,6.8vw,7.2rem)] max-w-[1100px] mb-14">
          Simple systems. <span className="text-pink">Big leverage.</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[var(--line)]">
          {[
            { num: '01', bar: '#ff4f1f', title: 'Modern design', body: 'Sharp vector logos, lookbooks, and editorial storefronts that earn trust in three seconds.' },
            { num: '02', bar: '#c8f031', title: 'Fast and mobile-first', body: 'Dedicated 9:16 mobile framing, lean code, and crisp typography built for real phone buyers.' },
            { num: '03', bar: '#2952ff', title: 'Custom ERP & apps', body: 'Credit dashboards, admin panels, and live-synced mobile apps tailored to your real workflow.' },
            { num: '04', bar: '#ff4f1f', title: 'Automation & care', body: 'WhatsApp + Razorpay flows, automated PDF bills, smart reminders, and direct human support.' },
          ].map((item) => (
            <div
              key={item.num}
              className="num-item p-8 sm:p-12 border-r border-b border-[var(--line)] hover:bg-paper-2/60 transition-colors"
            >
              <div className="num-big text-[clamp(4.4rem,8vw,7.5rem)] leading-[0.82] mb-6">
                {item.num}
              </div>
              <div className="w-7 h-[5px] mb-4" style={{ backgroundColor: item.bar }} />
              <h3 className="font-display font-bold text-[26px] sm:text-[32px] tracking-[-0.02em]">
                {item.title}
              </h3>
              <p className="text-[16px] text-mute mt-2.5 leading-relaxed max-w-[440px]">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* BAND 4 — STACKED STICKY PASTEL CASE STUDIES (#0e0e0e dark band!) */}
      <section className="bg-ink text-paper py-20 sm:py-28">
        <div className="max-w-[1680px] mx-auto px-[var(--gutter)]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <div>
              <div className="font-mono text-[12px] uppercase tracking-[0.08em] text-mute-dark mb-3">
                04 / Case studies
              </div>
              <h2 className="mg-disp text-[clamp(2.8rem,7vw,7.4rem)] text-paper">
                The work, <span className="text-yellow">up close.</span>
              </h2>
            </div>
            <Link
              to="/works"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[var(--line-dark)] text-[14px] hover:border-paper transition-colors whitespace-nowrap w-fit"
            >
              See all projects <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="space-y-8">
            {PROJECTS.map((project, idx) => {
              const tint = CASE_TINTS[idx % CASE_TINTS.length];
              return (
                <article
                  key={project.slug}
                  style={{
                    backgroundColor: tint.bg,
                    top: `calc(84px + ${idx * 16}px)`,
                  }}
                  className="sticky rounded-[28px] text-ink p-6 sm:p-10 lg:p-12 border border-ink/15 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.45)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                >
                  <div className="lg:col-span-6">
                    <div className="flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.08em] text-ink/70 mb-5">
                      <span className="w-3 h-3 rounded-full" style={{ backgroundColor: tint.dot }} />
                      <span>0{idx + 1} / 0{PROJECTS.length}</span>
                      <span>·</span>
                      <span>{project.sector}</span>
                    </div>
                    <h3 className="mg-cond-72 text-[clamp(2.6rem,5.2vw,5.4rem)] text-ink leading-[0.86]">
                      {project.title}
                    </h3>
                    <p className="text-[16px] sm:text-[17px] text-ink/80 mt-4 leading-relaxed max-w-[520px]">
                      {project.subtitle}
                    </p>
                    <Link
                      to={`/projects/${project.slug}`}
                      data-cur="Read case study"
                      className="mt-7 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-ink text-paper font-medium text-[14.5px] hover:bg-pink hover:text-white transition-colors"
                    >
                      <span>Read the case study</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>

                  <div className="lg:col-span-6">
                    <div className="rounded-2xl overflow-hidden border-[1.5px] border-ink/20 bg-[#151515] aspect-[16/10] shadow-xl">
                      {project.coverImage ? (
                        <img
                          src={project.coverImage}
                          alt={project.title}
                          className={`w-full h-full ${
                            project.coverFit === 'contain'
                              ? 'object-contain p-6 bg-[#151515]'
                              : 'object-cover object-top'
                          }`}
                        />
                      ) : (
                        <MTPreviewBox />
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* BAND 5 — PORTFOLIO CURTAIN GRID */}
      <section className="max-w-[1680px] mx-auto px-[var(--gutter)] py-20 sm:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <div className="font-mono text-[12px] uppercase tracking-[0.08em] text-mute mb-3">
              05 / Portfolio
            </div>
            <h2 className="mg-disp text-[clamp(2.6rem,6vw,6.2rem)]">
              Work we’ve <span className="text-cyan-deep">shipped.</span>
            </h2>
          </div>
          <Link to="/works" className="font-mono text-[12px] uppercase tracking-[0.08em] underline underline-offset-4 hover:text-pink-text">
            See all my work →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROJECTS.map((p, idx) => {
            const tint = CASE_TINTS[idx % CASE_TINTS.length].bg;
            return (
              <Link
                key={p.slug}
                to={`/projects/${p.slug}`}
                data-cur="Click to view"
                className="wg-card group block rounded-2xl border border-[var(--line-strong)] overflow-hidden"
                style={{ backgroundColor: tint }}
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#151515]">
                  {p.coverImage ? (
                    <img
                      src={p.coverImage}
                      alt={p.title}
                      className={`w-full h-full ${p.coverFit === 'contain' ? 'object-contain p-5' : 'object-cover object-top'}`}
                    />
                  ) : (
                    <MTPreviewBox />
                  )}
                  {/* Sliding Dark Curtain on hover */}
                  <div className="wg-curtain absolute inset-0 bg-ink/82 backdrop-blur-sm flex flex-col justify-between p-5 text-paper">
                    <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-yellow">
                      0{idx + 1} / {p.status}
                    </span>
                    <div>
                      <div className="mg-disp text-[28px] leading-[0.9]">{p.title}</div>
                      <div className="font-mono text-[11px] text-paper/75 mt-2">
                        Hover to reveal screenshot ↑
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-4 flex items-center justify-between">
                  <span className="font-display font-bold uppercase text-[17px]">{p.title}</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* BAND 6 — PACKAGES (#0e0e0e dark band with Pay Once / Monthly Care toggle!) */}
      <section className="bg-ink text-paper py-20 sm:py-28">
        <div className="max-w-[1680px] mx-auto px-[var(--gutter)]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="font-mono text-[12px] uppercase tracking-[0.08em] text-mute-dark mb-3">
                06 / Packages
              </div>
              <h2 className="mg-disp text-[clamp(2.8rem,6.5vw,6.8rem)]">
                Three tiers. <span className="text-pink">Zero fluff.</span>
              </h2>
            </div>

            <div className="inline-flex p-1.5 rounded-full border border-[var(--line-dark)] bg-ink-2 w-fit">
              {[
                { id: 'once', label: 'One-off sprint' },
                { id: 'monthly', label: 'Monthly care' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setBilling(tab.id)}
                  className={`px-5 py-2 rounded-full text-[13.5px] font-medium cursor-pointer transition-colors ${
                    billing === tab.id ? 'bg-paper text-ink' : 'text-mute-dark hover:text-paper'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div
            key={billing}
            className={`bill-in grid grid-cols-1 ${
              billing === 'once' ? 'lg:grid-cols-3' : 'lg:grid-cols-2 max-w-[960px]'
            } gap-6`}
          >
            {(billing === 'once'
              ? [
                  {
                    num: '01', name: 'LAUNCH', label: 'Custom quote', bar: '#2952ff', bg: 'rgba(41,82,255,0.12)',
                    items: ['Logo & visual identity system', 'Responsive landing or corporate site', 'Mobile-first QA pass', 'Full vector & code handover'],
                  },
                  {
                    num: '02', name: 'GROW', label: 'Most popular', bar: '#ff4f1f', bg: 'rgba(255,79,31,0.12)', badge: 'MOST POPULAR',
                    items: ['Shopify build or full site renovation', 'Catalog CSV & studio image cleanup', 'Razorpay + WhatsApp checkout flows', 'Customer chat & FAQ helper'],
                  },
                  {
                    num: '03', name: 'SYSTEM', label: 'Tailored scope', bar: '#c8f031', bg: 'rgba(200,240,49,0.14)',
                    items: ['Custom ERP / collections dashboards', 'Live-synced mobile shopping app', 'Automated A4 PDF pipelines', 'API & Tally / Zoho bridges'],
                  },
                ]
              : [
                  {
                    num: '01', name: 'STORE CARE', label: 'Monthly', bar: '#ff4f1f', bg: 'rgba(255,79,31,0.12)', badge: 'FLEXIBLE',
                    items: ['Unlimited minor Shopify & site edits', 'New banner & campaign sections', 'Speed, mobile & SEO hygiene checks', 'Direct WhatsApp founder support'],
                  },
                  {
                    num: '02', name: 'OPS & CARE', label: 'Monthly', bar: '#c8f031', bg: 'rgba(200,240,49,0.14)',
                    items: ['Automation & webhook monitoring', 'Catalog & checkout tuning', 'Dashboard updates & backups', 'Priority 24h turnaround'],
                  },
                ]
            ).map((pkg) => (
              <div
                key={pkg.name}
                style={{ backgroundColor: pkg.bg }}
                className="rounded-2xl border border-[var(--line-dark)] overflow-hidden flex flex-col justify-between"
              >
                <div className="h-[6px] w-full" style={{ backgroundColor: pkg.bar }} />
                <div className="p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono text-[12px] text-mute-dark">{pkg.num}</span>
                      {pkg.badge && (
                        <span className="font-mono text-[10px] uppercase px-2.5 py-0.5 rounded-full bg-pink text-white">
                          {pkg.badge}
                        </span>
                      )}
                    </div>
                    <h3 className="mg-cond-72 text-[clamp(3rem,5.5vw,5rem)] text-paper">
                      {pkg.name}
                    </h3>
                    <div className="font-mono text-[12px] uppercase tracking-[0.08em] text-yellow mt-2">
                      {pkg.label}
                    </div>
                    <ul className="mt-6 space-y-3 text-[15px] text-paper/85">
                      {pkg.items.map((it) => (
                        <li key={it} className="flex items-start gap-2.5">
                          <span className="mt-2 w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: pkg.bar }} />
                          <span>{it}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to="/contact"
                    className="mt-8 inline-flex items-center justify-between px-6 py-3.5 rounded-full bg-paper text-ink font-semibold text-[14.5px] hover:bg-pink hover:text-white transition-colors"
                  >
                    <span>Plan this package</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BAND 7 — AUDITS & QUALITY STANDARDS (4 green conic gauges echoing MediaGremlin!) */}
      <section className="max-w-[1680px] mx-auto px-[var(--gutter)] py-20 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="font-mono text-[12px] uppercase tracking-[0.08em] text-mute mb-3">
              07 / Audits &amp; QA Standards
            </div>
            <h2 className="mg-disp text-[clamp(2.4rem,4.8vw,4.6rem)]">
              Already got a site? <span className="text-pink">Fix the leaks.</span>
            </h2>
            <p className="text-[16px] text-mute mt-4 leading-relaxed">
              Every renovation and Shopify build is checked against our four core build standards—before a single ad rupee is spent.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/services/advisory"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-ink text-paper text-[14px] font-medium hover:bg-pink transition-colors"
              >
                About audits <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center px-6 py-3 rounded-full border border-[var(--line-strong)] text-ink text-[14px] font-medium hover:bg-paper-2"
              >
                Book an audit
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[22px] border-[1.5px] border-ink bg-white p-6 sm:p-10 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
              {[
                { label: 'Performance', sub: 'Target standard' },
                { label: 'Accessibility', sub: 'Contrast & keyboard' },
                { label: 'Best practices', sub: 'Clean code & SSL' },
                { label: 'SEO structure', sub: 'Meta & semantics' },
              ].map((g) => (
                <div key={g.label} className="flex flex-col items-center">
                  <div
                    className="w-24 h-24 rounded-full p-[7px] flex items-center justify-center"
                    style={{ background: 'conic-gradient(#0cce6b 96%, #e7e5de 0)' }}
                  >
                    <div className="w-full h-full rounded-full bg-white flex items-center justify-center font-mono font-semibold text-[18px] text-ink">
                      QA
                    </div>
                  </div>
                  <div className="font-semibold text-[14.5px] mt-3">{g.label}</div>
                  <div className="font-mono text-[10px] uppercase text-mute mt-0.5">{g.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BAND 8 — FINAL DARK CTA BAND */}
      <section className="bg-ink text-paper py-20 sm:py-28 border-b border-[var(--line-dark)]">
        <div className="max-w-[1680px] mx-auto px-[var(--gutter)]">
          <div className="font-mono text-[12px] uppercase tracking-[0.1em] text-yellow mb-5">
            Next step
          </div>
          <h2 className="mg-cond-72 text-[clamp(3.6rem,11.5vw,12rem)] leading-[0.83]">
            READY TO GET STARTED<span className="text-pink">?</span>
          </h2>
          <div className="mt-10 pt-8 border-t border-[var(--line-dark)] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <p className="text-[17px] text-mute-dark max-w-[460px]">
              Worldwide remote studio. Direct call or WhatsApp on{' '}
              <strong className="text-paper whitespace-nowrap">+91 7012318459</strong>.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-paper text-ink font-semibold text-[15px] hover:bg-pink hover:text-white transition-colors"
              >
                Get a quote <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/services/advisory"
                className="inline-flex items-center px-7 py-3.5 rounded-full border border-[var(--line-dark)] text-paper font-medium text-[15px] hover:border-yellow hover:text-yellow transition-colors"
              >
                How it works
              </Link>
            </div>
          </div>
        </div>
      </section>

      <rasmiq-cloth direction="up" images="/rasmiq-cloth/posters/4.jpg,/rasmiq-cloth/posters/3.jpg,/rasmiq-cloth/posters/2.jpg,/rasmiq-cloth/posters/1.jpg"></rasmiq-cloth>
    </div>
  );
}
