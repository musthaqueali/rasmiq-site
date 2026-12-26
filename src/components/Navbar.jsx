import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, X, Menu } from 'lucide-react';
import { RasmiqWordmark } from './GremlinMarks';
import { PROJECTS } from '../data/projects';
import { SERVICES, MEGA_COLUMNS } from '../data/services';

const SERVICES_CARDS = [
  {
    num: 'SERVICE 01',
    title: 'STOREFRONTS & BRAND',
    sub: 'Logos, Shopify & Site Rescues',
    desc: 'From vector identity systems to fast Shopify builds and full website renovations.',
    slug: 'storefronts',
    tint: 'bg-[#fbe4dc] border-[#ff4f1f]/35',
    bar: 'bg-[#ff4f1f]',
  },
  {
    num: 'SERVICE 02',
    title: 'ERP & MOBILE APPS',
    sub: 'Dashboards, Sync & Software',
    desc: 'Custom ERP modules, credit dashboards, synced mobile apps, and macOS/web tools.',
    slug: 'systems',
    tint: 'bg-[#e1e7ff] border-[#2952ff]/40',
    bar: 'bg-[#2952ff]',
  },
  {
    num: 'SERVICE 03',
    title: 'AI & AUTOMATION',
    sub: 'Bots, WhatsApp & Flows',
    desc: 'AI shopping assistants, Razorpay + WhatsApp checkout, and automated PDF pipelines.',
    slug: 'automation',
    tint: 'bg-[#eff7ce] border-[#c8f031]/60',
    bar: 'bg-[#c8f031]',
  },
];

const PACKAGE_CARDS = [
  {
    num: 'PACKAGE 01',
    title: 'LAUNCH',
    sub: 'Brand + Starter Site',
    desc: 'Logo system, color/type kit, and a fast mobile-first landing or corporate site.',
    tint: 'bg-[#e1e7ff] border-[#2952ff]/40',
    bar: 'bg-[#2952ff]',
  },
  {
    num: 'PACKAGE 02',
    title: 'GROW',
    sub: 'Shopify + Automation',
    badge: 'MOST POPULAR',
    desc: 'Full Shopify build or renovation paired with WhatsApp, Razorpay & AI support flows.',
    tint: 'bg-[#fbe4dc] border-[#ff4f1f]/45',
    bar: 'bg-[#ff4f1f]',
  },
  {
    num: 'PACKAGE 03',
    title: 'SYSTEM',
    sub: 'Custom ERP & App',
    desc: 'End-to-end dashboards, mobile shopping apps, catalogs, and custom automations.',
    tint: 'bg-[#eff7ce] border-[#c8f031]/60',
    bar: 'bg-[#c8f031]',
  },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(null); // 'services' | 'packages' | 'portfolio' | null
  const [mobileOpen, setMobileOpen] = useState(false);
  const openTimer = useRef(null);
  const closeTimer = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      setMenu(null);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMenu(null);
        setMobileOpen(false);
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  useEffect(() => {
    setMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  const enterMenu = (name) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    openTimer.current = setTimeout(() => setMenu(name), 90);
  };
  const leaveMenu = () => {
    if (openTimer.current) clearTimeout(openTimer.current);
    closeTimer.current = setTimeout(() => setMenu(null), 240);
  };

  const isActive = (path) => (path === '/' ? pathname === '/' : pathname.startsWith(path));

  return (
    <>
      {/* TOP UTILITY STRIP (36px #0e0e0e — hides smoothly on scroll > 30px!) */}
      <div
        className={`fixed top-0 left-0 right-0 z-[70] h-[36px] bg-ink text-paper font-mono text-[11px] sm:text-[12px] uppercase tracking-[0.06em] transition-transform duration-300 ${
          scrolled || mobileOpen ? '-translate-y-full' : 'translate-y-0'
        }`}
      >
        <div className="max-w-[1680px] mx-auto px-[var(--gutter)] h-full flex items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2.5 shrink-0">
            <span className="relative flex h-2 w-2">
              <span className="relative inline-flex rounded-full h-2 w-2 bg-pink tb-pulse" />
            </span>
            <span className="whitespace-nowrap">Now taking on new projects</span>
          </div>

          <div className="hidden lg:block text-paper/85 whitespace-nowrap">
            WORLDWIDE <span className="text-yellow font-medium">BRANDS, SHOPIFY, ERP</span> &amp;{' '}
            <span className="text-yellow font-medium">AI AUTOMATION</span>
          </div>

          <div className="flex items-center gap-5 shrink-0">
            <a href="tel:+917012318459" className="hover:text-yellow transition-colors whitespace-nowrap">
              +91 7012318459
            </a>
            <a
              href="mailto:musthaqueali42@gmail.com"
              className="hidden sm:inline hover:text-yellow transition-colors whitespace-nowrap"
            >
              musthaqueali42@gmail.com
            </a>
          </div>
        </div>
      </div>

      {/* MAIN NAVBAR */}
      <header
        className={`fixed left-0 right-0 z-[65] transition-all duration-300 ${
          scrolled || mobileOpen ? 'top-0' : 'top-[36px]'
        } ${
          scrolled || menu
            ? 'bg-[#f2f1ec]/92 backdrop-blur-md border-b border-[var(--line)]'
            : 'bg-[#f2f1ec]/95'
        }`}
      >
        <div className="max-w-[1680px] mx-auto px-[var(--gutter)] h-[72px] flex items-center justify-between gap-4">
          <Link to="/" className="inline-flex items-center shrink-0" aria-label="RASMIQ Home">
            <RasmiqWordmark sizeClass="text-[30px] sm:text-[32px]" dotClass="w-[6px] h-[6px]" />
          </Link>

          <nav className="hidden lg:flex items-center gap-1 text-[14.5px] font-medium" aria-label="Primary">
            <Link to="/" className="mg-nav-link inline-flex items-center gap-1.5 text-ink">
              {isActive('/') && <span className="w-2 h-2 rounded-full bg-pink" />}
              Home
            </Link>

            <div onMouseEnter={() => enterMenu('services')} onMouseLeave={leaveMenu}>
              <button
                type="button"
                onClick={() => setMenu(menu === 'services' ? null : 'services')}
                className={`mg-nav-link cursor-pointer text-ink ${
                  menu === 'services' || isActive('/services') ? 'bg-pink/15' : ''
                }`}
              >
                Services
              </button>
            </div>

            <div onMouseEnter={() => enterMenu('packages')} onMouseLeave={leaveMenu}>
              <button
                type="button"
                onClick={() => setMenu(menu === 'packages' ? null : 'packages')}
                className={`mg-nav-link cursor-pointer text-ink ${
                  menu === 'packages' ? 'bg-yellow/40' : ''
                }`}
              >
                Packages
              </button>
            </div>

            <div onMouseEnter={() => enterMenu('portfolio')} onMouseLeave={leaveMenu}>
              <button
                type="button"
                onClick={() => setMenu(menu === 'portfolio' ? null : 'portfolio')}
                className={`mg-nav-link cursor-pointer text-ink ${
                  menu === 'portfolio' || isActive('/works') || isActive('/projects') ? 'bg-cyan/25' : ''
                }`}
              >
                Portfolio
              </button>
            </div>

            <Link to="/industries" className="mg-nav-link text-ink">
              Industries
            </Link>
            <Link to="/about" className="mg-nav-link text-ink">
              About
            </Link>
            <Link to="/contact" className="mg-nav-link text-ink">
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              to="/services/advisory"
              className="hidden md:inline-flex items-center px-4.5 py-2.5 rounded-full bg-pink text-white font-medium text-[14px] whitespace-nowrap hover:bg-pink-hover transition-colors"
            >
              Free Audit
            </Link>
            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center gap-1.5 px-4.5 py-2.5 rounded-full bg-ink text-paper font-medium text-[14px] whitespace-nowrap hover:bg-ink-2 transition-colors"
            >
              <span>Get a quote</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden inline-flex items-center gap-2 px-4 py-2 rounded-full bg-ink text-paper font-mono text-[11px] uppercase tracking-[0.08em] cursor-pointer"
            >
              {mobileOpen ? <X className="w-3.5 h-3.5" /> : <Menu className="w-3.5 h-3.5" />}
              <span>{mobileOpen ? 'Close' : 'Menu'}</span>
            </button>
          </div>
        </div>

        {/* MEGA-MENUS (Exact pastel-CMY card layout matching screenshot!) */}
        <AnimatePresence>
          {menu && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              onMouseEnter={() => {
                if (closeTimer.current) clearTimeout(closeTimer.current);
              }}
              onMouseLeave={leaveMenu}
              className="hidden lg:block max-w-[1060px] mx-auto mt-1 mb-4 rounded-[24px] bg-paper border border-[var(--line-strong)] shadow-[0_32px_80px_-20px_rgba(14,14,14,0.28)] p-5"
            >
              {menu === 'services' && (
                <div>
                  <div className="grid grid-cols-4 gap-5">
                    {MEGA_COLUMNS.map((col, ci) => (
                      <div key={col.num} className="border-r border-[var(--line)] last:border-r-0 pr-4 last:pr-0">
                        <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.1em] text-mute mb-3">
                          <span
                            className="w-2.5 h-2.5 rounded-full"
                            style={{ backgroundColor: ['#ff4f1f', '#c8f031', '#2952ff', '#0e0e0e'][ci] }}
                          />
                          {col.num} {col.label}
                        </div>
                        <div className="space-y-1">
                          {col.slugs.map((slug) => {
                            const s = SERVICES.find((svc) => svc.slug === slug);
                            if (!s) return null;
                            return (
                              <Link
                                key={slug}
                                to={`/services/${slug}`}
                                className="flex items-center justify-between gap-2 px-2.5 py-1.5 -mx-2.5 rounded-lg text-[13px] font-medium text-ink hover:bg-paper-2 transition-colors"
                              >
                                <span className="truncate">{s.title}</span>
                                <ArrowRight className="w-3 h-3 shrink-0 opacity-40" />
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 pt-4 border-t border-[var(--line)] flex items-center justify-between">
                    <Link
                      to="/services"
                      className="font-mono text-[11.5px] uppercase tracking-[0.08em] text-ink underline underline-offset-4 hover:text-pink-text"
                    >
                      Browse all {SERVICES.length} detailed services →
                    </Link>
                    <Link
                      to="/contact"
                      className="px-5 py-2.5 rounded-full bg-pink text-white font-semibold text-[13px] inline-flex items-center gap-2 hover:bg-pink-hover"
                    >
                      Get a quote <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              )}

              {menu === 'packages' && (
                <div className="grid grid-cols-3 gap-4">
                  {PACKAGE_CARDS.map((card) => (
                    <Link
                      key={card.title}
                      to="/contact"
                      className={`rounded-2xl border overflow-hidden flex flex-col justify-between hover:-translate-y-0.5 transition-transform ${card.tint}`}
                    >
                      <div className={`h-[6px] w-full ${card.bar}`} />
                      <div className="p-5">
                        <div className="flex items-center justify-between mb-3">
                          <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-mute">
                            {card.num}
                          </span>
                          {card.badge && (
                            <span className="font-mono text-[9px] uppercase px-2 py-0.5 rounded-full bg-pink text-white font-medium">
                              {card.badge}
                            </span>
                          )}
                        </div>
                        <h3 className="mg-disp text-[34px] text-ink">{card.title}</h3>
                        <p className="text-[13.5px] font-semibold text-ink mt-2">{card.sub}</p>
                        <p className="text-[12.5px] text-mute mt-2 leading-snug">{card.desc}</p>
                        <span className="mt-5 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-ink text-paper text-[12px] font-medium">
                          Request scope <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}

              {menu === 'portfolio' && (
                <div className="grid grid-cols-12 gap-4">
                  <div className="col-span-9 grid grid-cols-3 gap-4">
                    {PROJECTS.slice(0, 3).map((p) => (
                      <Link
                        key={p.slug}
                        to={`/projects/${p.slug}`}
                        className="group rounded-2xl border border-[var(--line)] bg-white overflow-hidden hover:border-ink transition-colors"
                      >
                        <div className="aspect-[16/10] bg-paper-2 overflow-hidden">
                          <img
                            src={p.coverImage}
                            alt={p.title}
                            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                        <div className="p-3.5 flex items-center justify-between">
                          <span className="font-display font-bold uppercase text-[15px]">{p.title}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </div>
                      </Link>
                    ))}
                  </div>
                  <div className="col-span-3 pl-3 border-l border-[var(--line)] flex flex-col justify-between">
                    <div className="divide-y divide-[var(--line)] text-[13.5px] font-medium">
                      <Link to="/projects/mt-traders" className="py-2.5 flex items-center justify-between hover:text-pink-text">
                        MT Traders <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <Link to="/projects/mj-player" className="py-2.5 flex items-center justify-between hover:text-pink-text">
                        MJ Player <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <Link to="/works" className="py-2.5 flex items-center justify-between hover:text-pink-text">
                        All 5 Projects <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* MOBILE FULL-SCREEN #0e0e0e DRAWER (exact MediaGremlin style!) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] bg-ink text-paper pt-[92px] px-5 pb-6 flex flex-col justify-between overflow-y-auto lg:hidden"
          >
            <div className="space-y-1">
              {[
                { to: '/', label: 'HOME', cls: 'text-pink' },
                { to: '/services/advisory', label: 'FREE AUDIT', cls: 'text-yellow' },
                { to: '/services', label: 'ALL 18 SERVICES', cls: 'text-paper' },
                { to: '/services/ecommerce-platforms', label: 'SHOPIFY & ECOM', cls: 'text-paper' },
                { to: '/services/erp-services', label: 'ERP & APPS', cls: 'text-paper' },
                { to: '/services/ai-automation', label: 'AI & FLOWS', cls: 'text-paper' },
                { to: '/works', label: 'PORTFOLIO', cls: 'text-cyan' },
                { to: '/industries', label: 'INDUSTRIES', cls: 'text-paper' },
                { to: '/about', label: 'ABOUT', cls: 'text-paper' },
                { to: '/contact', label: 'CONTACT', cls: 'text-paper' },
              ].map((l) => (
                <Link key={l.to} to={l.to} className={`block mg-disp text-[36px] py-1 ${l.cls}`}>
                  {l.label}
                </Link>
              ))}
            </div>

            <div className="pt-5 border-t border-[var(--line-dark)] space-y-3">
              <div className="mb-5">
                <RasmiqWordmark light sizeClass="text-[30px]" dotClass="w-[6px] h-[6px]" />
              </div>
              <div className="font-mono text-[11px] uppercase tracking-[0.06em] text-mute-dark flex justify-between">
                <span>Worldwide Service</span>
                <a href="tel:+917012318459" className="text-yellow">+91 7012318459</a>
              </div>
              <Link
                to="/contact"
                className="w-full py-3.5 rounded-full bg-pink text-white font-semibold text-[15px] flex items-center justify-center gap-2"
              >
                Get a quote <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
