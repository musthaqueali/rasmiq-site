import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SOCIAL_LINKS } from '../data/social';

const FEATURE_GROUPS = [
  {
    num: '01',
    title: 'Billing & counter',
    items: [
      'Scan barcodes or search by two letters — finds products instantly',
      'Keyboard-first billing with simple shortcut keys (F1 to F10)',
      'Touch-screen mode with product photos and category chips',
      'Works smoothly in both English and Malayalam',
      'Keeps billing even when the internet goes down; syncs automatically later',
      'Unique, sequential bill numbers across every counter',
      'Hold a bill while a shopper keeps choosing, and resume in one tap',
      'Change rates, apply line discounts, or discount the whole bill',
      'Returns and exchanges linked cleanly to the original bill',
      'Open counter, cash in/out, and night cash count with short or extra shown',
      'Direct weighing-scale and customer display support at the counter',
      'Optional spoken bill confirmation at checkout',
    ],
  },
  {
    num: '02',
    title: 'Payments, offers & loyalty',
    items: [
      'Accept cash, UPI, card, or split payments on the same bill',
      'Live UPI QR code on screen showing the exact amount to pay',
      'Shows exact change to return to the customer',
      'Full or part credit sales tracked straight to the customer account',
      'Buy-One-Get-One offers applied automatically at checkout',
      'Coupon codes (% or ₹ off) with minimum bill and validity dates',
      'Offers and coupons work even without internet',
      'Customer loyalty points earned on bills and redeemed on return visits',
    ],
  },
  {
    num: '03',
    title: 'Products, stock & buying',
    items: [
      'Add products by typing, speaking, or snapping a photo — you confirm before saving',
      'Import thousands of items from Excel or CSV with preview and tax checks',
      'Sizes, colours, variants, MRP, selling price, cost price, and margin shown live',
      'Spot products missing a price or photo in one click',
      'Shared-barcode protection — asks which item it is before billing',
      'Print barcode and price labels right from the app',
      'Live stock across multiple shops and godowns (separate or shared stock)',
      'Move stock between branches and record shelf counts cleanly',
      'Low-stock alerts and future reorder suggestions based on real sales',
      'Supplier bills, purchase orders, and supplier payment tracking',
    ],
  },
  {
    num: '04',
    title: 'GST, bills & accounts',
    items: [
      'Automatic CGST, SGST, and IGST calculated on every bill',
      'B2B invoices with customer GST number',
      'GST summary, HSN report, and GSTR-1 ready for your accountant',
      'E-invoice and e-way bill readiness',
      '80 mm, 58 mm thermal receipts, and A4 invoice printing',
      'Your shop logo, bank details, UPI QR, and 6 ready bill designs (or custom)',
      'Day book, cash book, bank book, income, expenses, and customer/supplier ledgers',
      'Profit & loss, balance sheet, and trial balance always up to date',
      'Exact rupee-and-paise precision across every bill and report',
      'One-click export ready for Tally',
    ],
  },
  {
    num: '05',
    title: 'Reports, owner view & safety',
    items: [
      '29 ready reports covering sales, stock, buying, dues, GST, and accounts',
      'Interactive charts, comparisons, and busy-hours heatmap',
      'Drill straight down from any chart bar to the exact bills behind it',
      'Save favourite chart views, print cleanly, or export to Excel',
      'Ask plain questions in English or Malayalam and verify directly in the report',
      'Live sales view for your phone with automatic refresh and branch filter',
      '5 clear login types: Cashier, Stock keeper, Accountant, Manager, and Owner',
      'Staff commission rates, earned totals, and payout tracking',
      'Owner-only alerts for unusual discounts, drawer shortages, cancels, and stock drops',
      'Every bill edit, cancellation, and stock change keeps a full audit trail',
      'Automatic local and optional cloud backups kept safe outside synced folders',
    ],
  },
  {
    num: '06',
    title: 'Online selling & extras',
    items: [
      'Built-in counter QR Catalogue — shoppers browse live stock on their phone and send carts straight to Held Bills',
      'Connect Shopify or WooCommerce with shared stock across shop and website',
      'Optional free built-in online store and drag-and-drop website pages',
      'Courier booking and shipping labels from the order screen',
      'Optional WhatsApp bills, dues reminders, and festival-offer campaigns (opt-in only)',
      'Runs on both Mac and Windows desktops — works offline with no forced cloud lock-in',
      'Each shop gets its own private database and licence key',
      'Works with your own data — customer details stay private inside your shop',
    ],
  },
];

const SHOTS = [
  { src: '/assets/rasmiq-pos-billing.png', title: 'Fast counter billing', cap: 'Keyboard, touch screen, English & Malayalam, works offline.' },
  { src: '/assets/rasmiq-pos-products.png', title: 'Products & labels', cap: 'Photos, prices, sizes, colours, Excel upload & barcode labels.' },
  { src: '/assets/rasmiq-pos-reports.png', title: '29 ready reports', cap: 'Sales, profit, GST, stock, dues & accounts — print or Excel.' },
  { src: '/assets/rasmiq-pos-online.png', title: 'Shop + website, one stock', cap: 'Online orders and couriers handled from the same screen.' },
];

export default function Pos() {
  return (
    <div className="bg-paper text-ink pt-[112px] sm:pt-[132px] pb-20">
      {/* Hero */}
      <section className="max-w-[1440px] mx-auto px-[var(--gutter)] pb-16 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="font-mono text-[12px] uppercase tracking-[0.1em] text-mute">
              RASMIQ POS · Mac &amp; Windows
            </div>
            <h1 className="mg-disp text-[clamp(2.8rem,6.4vw,5.8rem)] leading-[0.9]">
              Your whole shop in one simple app.
            </h1>
            <p className="text-[18px] sm:text-[20px] leading-[1.5] text-ink/85 max-w-[460px]">
              Make a bill. Stock, cash, GST, accounts, and reports update by themselves — in plain English and Malayalam.
            </p>
            <p className="text-[15px] text-mute leading-relaxed max-w-[440px]">
              Built for clothing, footwear, cosmetics, gifts, bags, stationery, general stores, and wholesale counters. No computer training needed.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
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
                Ask a question
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[var(--line-strong)] bg-white overflow-hidden shadow-[0_24px_60px_-24px_rgba(14,14,14,0.22)]">
              <img
                src="/assets/rasmiq-pos-home.png"
                alt="RASMIQ POS Home screen"
                className="w-full block object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Features — Clean hairline grid, zero fluff, zero trade secrets */}
      <section className="border-y border-[var(--line)] bg-white py-20 sm:py-24">
        <div className="max-w-[1440px] mx-auto px-[var(--gutter)]">
          <div className="max-w-[780px] mb-14">
            <div className="font-mono text-[12px] uppercase tracking-[0.1em] text-mute mb-3">
              Full feature list
            </div>
            <h2 className="mg-disp text-[clamp(2.2rem,5vw,4.4rem)] leading-[0.94]">
              Everything a real shop needs.
            </h2>
            <p className="text-[16px] text-mute mt-4 leading-relaxed">
              Practical tools built around how Indian retail counters actually work — morning opening to month-end GST.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12 border-t border-[var(--line)] pt-12">
            {FEATURE_GROUPS.map((g) => (
              <div key={g.num} className="pb-6 border-b border-[var(--line)]">
                <div className="flex items-baseline gap-3 mb-4">
                  <span className="font-mono text-[12px] text-pink">{g.num}</span>
                  <h3 className="font-display font-bold text-[24px] tracking-[-0.02em]">{g.title}</h3>
                </div>
                <ul className="space-y-2.5 text-[15px] text-ink/85 leading-relaxed">
                  {g.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-ink shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Screenshots */}
      <section className="max-w-[1440px] mx-auto px-[var(--gutter)] py-20 sm:py-24">
        <div className="font-mono text-[12px] uppercase tracking-[0.1em] text-mute mb-3">
          Inside the app
        </div>
        <h2 className="mg-disp text-[clamp(2.2rem,5vw,4.4rem)] mb-12">
          Clean screens anyone can learn.
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SHOTS.map((s) => (
            <figure key={s.title} className="group">
              <div className="rounded-2xl border border-[var(--line-strong)] bg-white overflow-hidden">
                <img
                  src={s.src}
                  alt={s.title}
                  className="w-full aspect-[16/10] object-cover object-top block"
                  loading="lazy"
                />
              </div>
              <figcaption className="pt-4">
                <h3 className="font-display font-bold text-[19px]">{s.title}</h3>
                <p className="text-[14.5px] text-mute mt-1">{s.cap}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Honestly not included */}
      <section className="border-t border-[var(--line)] bg-paper-2 py-16">
        <div className="max-w-[1440px] mx-auto px-[var(--gutter)] grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4">
            <div className="font-mono text-[12px] uppercase tracking-[0.1em] text-mute mb-2">
              Honest &amp; clear
            </div>
            <h2 className="font-display font-bold text-[26px]">What is not in POS today</h2>
          </div>
          <div className="lg:col-span-8 text-[15.5px] text-ink/85 leading-relaxed space-y-2">
            <p>
              We keep RASMIQ POS focused on retail shops so every counter stays fast and simple. Right now it does not include pharmacy batch &amp; expiry tracking, gift cards, serial-number tracking, or restaurant tables and hotel rooms.
            </p>
            <p className="text-mute">
              Restaurants, cafés, and hotels are getting their own clean, dedicated apps below.
            </p>
          </div>
        </div>
      </section>

      {/* Product family */}
      <section className="bg-ink text-paper py-20 sm:py-24">
        <div className="max-w-[1440px] mx-auto px-[var(--gutter)]">
          <div className="font-mono text-[12px] uppercase tracking-[0.1em] text-mute-dark mb-3">
            The RASMIQ suite
          </div>
          <h2 className="mg-disp text-[clamp(2.2rem,5vw,4.4rem)] text-paper mb-12">
            Separate apps. Zero clutter.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-yellow/50 bg-white/5 p-8">
              <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-yellow mb-3">
                Available now
              </div>
              <h3 className="font-display font-bold text-[28px] text-paper">RASMIQ POS</h3>
              <p className="text-[15px] text-mute-dark mt-3 leading-relaxed">
                For retail shops and wholesale. Billing, stock, GST, offers, reports, accounts, online store sync, and phone sales.
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--line-dark)] bg-white/5 p-8">
              <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-mute-dark mb-3">
                Coming soon
              </div>
              <h3 className="font-display font-bold text-[28px] text-paper">RASMIQ Dine</h3>
              <p className="text-[15px] text-mute-dark mt-3 leading-relaxed">
                For restaurants, cafés, and bakeries. Table management, kitchen tickets, waiter ordering, and QR table menus.
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--line-dark)] bg-white/5 p-8">
              <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-mute-dark mb-3">
                Coming soon
              </div>
              <h3 className="font-display font-bold text-[28px] text-paper">RASMIQ Stay</h3>
              <p className="text-[15px] text-mute-dark mt-3 leading-relaxed">
                For hotels, lodges, and homestays. Room bookings, check-in and check-out, housekeeping, and guest billing.
              </p>
            </div>
          </div>
          <div className="mt-10">
            <a
              href={SOCIAL_LINKS.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-paper text-ink font-semibold text-[15px] hover:bg-yellow transition-colors"
            >
              Talk to us on WhatsApp <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
