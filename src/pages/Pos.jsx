import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { SOCIAL_LINKS } from '../data/social';

const FEATURES = [
  {
    title: 'Fast billing at the counter',
    body: 'Scan barcodes or type two letters. Use a keyboard or touch screen, in English or Malayalam. Works smoothly even when the internet drops.',
  },
  {
    title: 'Cash, UPI QR, card & credit',
    body: 'Take mixed payments, show change to return, display a UPI QR with the exact bill amount, track customer credit, and reward repeat buyers.',
  },
  {
    title: 'Stock & smart reorder alerts',
    body: 'See what is left across all your stores, move stock between shops, count shelves easily, and know what to reorder before you run out.',
  },
  {
    title: 'GST & accounts ready',
    body: 'Automatic CGST, SGST, and IGST on every bill. Day book, cash book, bank book, profit & loss, balance sheet, GSTR-1, and Tally export.',
  },
  {
    title: '29 reports & clear charts',
    body: 'Daily sales, best sellers, slow items, profit per bill, busy-hours heatmap, and staff performance — print or save for Excel anytime.',
  },
  {
    title: 'Offers, coupons & commission',
    body: 'Run Buy-One-Get-One offers and festival coupon codes offline, and track earned staff commission and payouts automatically.',
  },
  {
    title: 'Live sales on your phone',
    body: 'Check today’s sales, bills, returns, and dues right from your phone with automatic refresh and outlet filters.',
  },
  {
    title: 'QR Catalogue & online store',
    body: 'Let walk-in shoppers browse live stock from a counter QR and send carts straight to Billing. Connect Shopify, WooCommerce, or your own free storefront.',
  },
  {
    title: 'Quiet owner alerts',
    body: 'Spots unusual discounts, cash drawer shortages, cancelled bills, return spikes, and sudden stock drops — visible only to the owner.',
  },
];

const SHOTS = [
  { src: '/assets/rasmiq-pos-billing.png', title: 'Fast counter billing', cap: 'Keyboard, touch screen, English & Malayalam, works offline.' },
  { src: '/assets/rasmiq-pos-products.png', title: 'Clean product list', cap: 'Photos, prices, sizes, colours, Excel upload & barcode labels.' },
  { src: '/assets/rasmiq-pos-reports.png', title: '29 ready reports', cap: 'Sales, profit, GST, stock, dues & accounts — print or Excel.' },
  { src: '/assets/rasmiq-pos-online.png', title: 'Shop + website, one stock', cap: 'Sync online orders and book couriers from one screen.' },
];

export default function Pos() {
  return (
    <div className="bg-paper text-ink pt-[108px] sm:pt-[124px] pb-20">
      {/* Hero */}
      <section className="max-w-[1680px] mx-auto px-[var(--gutter)] pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e2ece4] border border-ink/15 font-mono text-[11px] uppercase tracking-[0.08em] text-ink">
              <span className="w-2 h-2 rounded-full bg-[#0f9d74]" />
              Available now · Mac &amp; Windows
            </span>
            <h1 className="mg-disp text-[clamp(2.8rem,6.8vw,6.2rem)] leading-[0.9]">
              RASMIQ <span className="text-pink">POS</span>
            </h1>
            <p className="text-[19px] sm:text-[21px] leading-[1.45] text-ink/90 max-w-[480px]">
              Your whole retail shop in one simple app. Make a bill — stock, cash, GST, accounts, and reports update by themselves.
            </p>
            <p className="text-[15px] text-mute max-w-[460px] leading-relaxed">
              Made for clothing, footwear, cosmetics, gifts, bags, stationery, general stores, and wholesale shops. No computer training needed.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={SOCIAL_LINKS.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-ink text-paper font-medium text-[15px] hover:bg-pink hover:text-white transition-colors"
              >
                Book a free demo <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[var(--line-strong)] text-ink font-medium text-[15px] hover:bg-paper-2 transition-colors"
              >
                Talk to us
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[20px] border-[1.5px] border-ink bg-white overflow-hidden shadow-[10px_10px_0px_#0e0e0e]">
              <div className="h-[34px] px-4 border-b border-ink/15 bg-paper-2 flex items-center justify-between font-mono text-[11px] text-mute">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-pink" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow" />
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan" />
                </span>
                <span>RASMIQ POS · My Shop</span>
                <span>LIVE</span>
              </div>
              <img
                src="/assets/rasmiq-pos-home.png"
                alt="RASMIQ POS Home Dashboard"
                className="w-full block object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="border-y border-[var(--line)] bg-white py-16 sm:py-20">
        <div className="max-w-[1680px] mx-auto px-[var(--gutter)]">
          <div className="font-mono text-[12px] uppercase tracking-[0.08em] text-mute mb-3">
            Everything included
          </div>
          <h2 className="mg-disp text-[clamp(2.2rem,5vw,4.8rem)] mb-10 max-w-[900px]">
            Built for busy Indian counters.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f) => (
              <div key={f.title} className="rounded-2xl border border-[var(--line)] bg-paper/60 p-6">
                <div className="w-7 h-7 rounded-full bg-ink text-paper flex items-center justify-center mb-4">
                  <Check className="w-4 h-4" />
                </div>
                <h3 className="font-display font-bold text-[20px] mb-2">{f.title}</h3>
                <p className="text-[15px] text-mute leading-relaxed">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Screenshots */}
      <section className="max-w-[1680px] mx-auto px-[var(--gutter)] py-16 sm:py-20">
        <div className="font-mono text-[12px] uppercase tracking-[0.08em] text-mute mb-3">
          Inside the app
        </div>
        <h2 className="mg-disp text-[clamp(2.2rem,5vw,4.6rem)] mb-10">
          Simple, clean screens.
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SHOTS.map((s) => (
            <figure key={s.title} className="rounded-2xl border border-[var(--line-strong)] bg-white overflow-hidden">
              <div className="border-b border-[var(--line)] bg-paper-2">
                <img src={s.src} alt={s.title} className="w-full aspect-[16/10] object-cover object-top block" loading="lazy" />
              </div>
              <figcaption className="p-5">
                <b className="font-display text-[18px]">{s.title}</b>
                <p className="text-[14px] text-mute mt-1">{s.cap}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Coming Soon: Dine & Stay */}
      <section className="bg-ink text-paper py-16 sm:py-20">
        <div className="max-w-[1680px] mx-auto px-[var(--gutter)]">
          <div className="font-mono text-[12px] uppercase tracking-[0.08em] text-mute-dark mb-3">
            Growing with your business
          </div>
          <h2 className="mg-disp text-[clamp(2.2rem,5vw,4.6rem)] text-paper mb-10">
            One family. <span className="text-yellow">Focused apps.</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-yellow/60 bg-white/5 p-7">
              <span className="inline-block px-3 py-1 rounded-full bg-yellow text-ink font-mono text-[10px] uppercase tracking-[0.08em] font-semibold mb-4">
                Available now
              </span>
              <h3 className="font-display font-bold text-[28px] text-paper">RASMIQ POS</h3>
              <p className="text-[15px] text-mute-dark mt-2 leading-relaxed">
                For retail shops and wholesale. Billing, stock, GST, offers, staff commission, reports, online store sync, and phone sales.
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--line-dark)] bg-white/5 p-7">
              <span className="inline-block px-3 py-1 rounded-full border border-white/25 text-paper/90 font-mono text-[10px] uppercase tracking-[0.08em] mb-4">
                Coming soon
              </span>
              <h3 className="font-display font-bold text-[28px] text-paper">RASMIQ Dine</h3>
              <p className="text-[15px] text-mute-dark mt-2 leading-relaxed">
                For restaurants, cafés, and bakeries. Table management, kitchen tickets, waiter ordering, and QR table menus.
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--line-dark)] bg-white/5 p-7">
              <span className="inline-block px-3 py-1 rounded-full border border-white/25 text-paper/90 font-mono text-[10px] uppercase tracking-[0.08em] mb-4">
                Coming soon
              </span>
              <h3 className="font-display font-bold text-[28px] text-paper">RASMIQ Stay</h3>
              <p className="text-[15px] text-mute-dark mt-2 leading-relaxed">
                For hotels, lodges, and homestays. Room bookings, check-in and check-out, housekeeping, and guest billing.
              </p>
            </div>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={SOCIAL_LINKS.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-pink text-white font-semibold text-[15px] hover:opacity-90 transition-opacity"
            >
              Ask for a demo or early access <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
