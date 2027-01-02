import { useState } from 'react';
import { Link } from 'react-router-dom';
import ProductSite, { ProductHero, Features, Scenario } from '../components/ProductSite';
import { Faq, MoreGuides } from './Guide';
import { POS_FAQ } from '../data/guides';
import { POS_APP, POS_DOWNLOAD } from '../data/site';

/* Prices include GST, the way a shop label does. */
const ITEMS = [
  ['Cotton shirt', 799, 5], ['Silk saree', 1899, 5], ['Running shoes', 1999, 5],
  ['Handbag', 1299, 18], ['Wrist watch', 1799, 18], ['Water bottle', 320, 18],
];
const rs = (n) => n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function Till() {
  const [bill, setBill] = useState({ 0: 1, 3: 1 });
  const [paid, setPaid] = useState('');
  const change = (i, by) => {
    setPaid('');
    setBill((b) => ({ ...b, [i]: Math.max(0, (b[i] || 0) + by) }));
  };
  const rows = ITEMS.map((x, i) => [...x, bill[i] || 0, i]).filter((r) => r[3]);
  const total = rows.reduce((a, r) => a + r[1] * r[3], 0);
  const gst = rows.reduce((a, r) => a + (r[1] * r[3] * r[2]) / (100 + r[2]), 0);
  return (
    <div className="till">
      <div className="till-items">
        <p>Tap an item to add it to the bill.</p>
        <div>{ITEMS.map(([n, p], i) => <button key={n} onClick={() => change(i, 1)}><span>{n}</span><b>₹{p.toLocaleString('en-IN')}</b></button>)}</div>
      </div>
      <div className="receipt" aria-live="polite">
        <header><b>City Style Store</b><span>Sample bill</span></header>
        <ul>
          {rows.map(([n, p, , q, i]) => (
            <li key={n}><span>{n}</span><button aria-label={`Remove one ${n}`} onClick={() => change(i, -1)}>−</button><i>{q}</i><b>{rs(p * q)}</b></li>
          ))}
          {!rows.length && <li className="none">No items yet.</li>}
        </ul>
        <dl><div><dt>GST included</dt><dd>{rs(gst)}</dd></div><div className="sum"><dt>Total</dt><dd>₹{rs(total)}</dd></div></dl>
        {paid
          ? <p className="paid">Paid by {paid}. Stock, cash and GST are updated. <button onClick={() => { setBill({}); setPaid(''); }}>New bill</button></p>
          : <div className="pay">{['UPI', 'cash', 'card'].map((m) => <button key={m} disabled={!rows.length} onClick={() => setPaid(m)}>{m === 'UPI' ? 'UPI' : m[0].toUpperCase() + m.slice(1)}</button>)}</div>}
      </div>
    </div>
  );
}

const GROUPS = [
  ['Billing', ['Scan a barcode or type two letters to find an item', 'Keyboard, touch and split-screen billing', 'Hold a bill and come back to it', 'Returns and exchanges tied to the original bill', 'Works without internet and syncs later', 'Weighing scale and customer display support']],
  ['Payments and offers', ['Cash, UPI, card or a mix on one bill', 'UPI QR code with the exact amount', 'Credit sales added to the customer’s account', 'Buy-one-get-one offers and coupon codes', 'Loyalty points']],
  ['Stock and buying', ['Sizes, colours and photos for each product', 'Product upload from Excel', 'Barcode label printing', 'Supplier bills and dues', 'Low-stock reminders']],
  ['GST and accounts', ['CGST, SGST and IGST worked out on every bill', 'GSTR-1 and HSN reports for your accountant', 'Day book, cash book and ledgers', 'Profit and loss, balance sheet and trial balance', 'Export for Tally', '58 mm, 80 mm and A4 printing']],
  ['Owner’s view', ['29 ready reports', 'Live sales on your phone', 'Five login types, from cashier to owner', 'Alerts for unusual discounts and cash shortages', 'A record of every edit and cancellation', 'Staff commission']],
  ['Online selling', ['Shopify and WooCommerce with shared stock', 'QR catalogue that customers open on their phone', 'Courier booking and shipping labels', 'WhatsApp bills and payment reminders']],
];
const PLANS = [
  ['Starter', '₹7,999', 'a year', '1 counter', 'Billing, returns, barcode labels, stock and GST reports.'],
  ['Pro', '₹14,999', 'a year', 'Up to 2 counters', 'Everything in Starter, with full accounts, Tally export, offers, loyalty, commission and the QR catalogue.'],
  ['Business AI', '₹27,999', 'a year', 'Up to 5 counters', 'Everything in Pro, with Ask AI, live sales across outlets and detailed sales and stock analysis.'],
  ['Complete setup', '₹65,000', 'once', 'Up to 5 counters', 'The Business AI plan installed for you: printers, scanners, product import and staff training. Then ₹1,500 a month or ₹15,000 a year.'],
];

export default function Pos() {
  return (
    <ProductSite
      id="pos"
      links={[['#features', 'Features'], ['/pos/guide', 'Guide'], ['#prices', 'Prices']]}
      action={[POS_APP, 'Start free trial']}
      contactTitle="See it with your own products."
      contactText="Ask for a demo and we will show you billing, stock and GST using items from your shop."
    >
      <ProductHero id="pos">
        <h1>Make the bill. The rest is done.</h1>
        <div className="phero-side">
          <p className="lead">Stock, cash, GST and accounts update the moment you take payment. For clothing, footwear, gifts, general stores and wholesale.</p>
          <p className="acts"><a className="btn btn-main" href={POS_APP}>Start 14-day free trial</a><a className="btn btn-line" href={POS_DOWNLOAD}>Download the app</a></p>
        </div>
        <Till />
      </ProductHero>
      <section className="shots">
        <div className="wrap">
          {[['billing', 'Counter billing'], ['products', 'Products with photos and prices'], ['reports', 'Reports'], ['online', 'Website orders beside shop sales']].map(([f, c]) => (
            <figure key={f}><img src={`/assets/pos-${f}.webp`} alt={`RASMIQ POS: ${c}`} loading="lazy" /><figcaption>{c}</figcaption></figure>
          ))}
        </div>
        <div className="wrap shots-more"><p>Pictures show example products, people and amounts.</p><p className="acts"><Link className="btn btn-main" to="/pos/guide">See how every feature works</Link></p></div>
      </section>
      <Features title="Everything a shop uses in a month" text="Runs in any browser and on Mac, Windows, Android and iPhone. On a phone it opens in its own simple layout." groups={GROUPS} />
      <Scenario
        title="A Saturday at a clothing shop"
        intro="Two counters, one stock room and an owner who is out of town."
        steps={[
          ['09:30', 'Opening cash', 'The cashier enters ₹2,000 in the drawer. The day starts from a known number.'],
          ['11:15', 'Internet goes down', 'Billing carries on. Bills are numbered in order and sync when the line is back.'],
          ['16:40', 'A bill on hold', 'A customer wants another size. Her bill is held and the next person is served.'],
          ['18:05', 'Website order', 'The last blue shirt sells online. The counter can no longer sell it twice.'],
          ['21:00', 'Closing', 'The drawer is ₹50 short. The owner sees it on a phone, with the shift it happened in.'],
        ]}
        related={['bosecage', 'mt-traders']}
      />
      <section className="prices" id="prices">
        <div className="wrap">
          <div className="section-head"><h2>Prices</h2><p className="lead">Every plan starts with a 14-day free trial. Prices exclude 18% GST. WhatsApp messaging and other outside services are billed separately.</p></div>
          <table>
            <thead><tr><th scope="col">Plan</th><th scope="col">Price</th><th scope="col">What you get</th></tr></thead>
            <tbody>{PLANS.map(([n, p, per, c, t]) => <tr key={n}><th scope="row">{n}<small>{c}</small></th><td className="price">{p}<small>{per}</small></td><td>{t}</td></tr>)}</tbody>
          </table>
          <p>More than five counters, or your own branding? Enterprise starts at ₹1,50,000. <a href="#talk">Ask us about it</a>.</p>
          <p className="not">POS does not yet cover pharmacy batch and expiry dates, gift cards or serial numbers. Restaurants, hotels and hospitals have their own RASMIQ products.</p>
        </div>
      </section>
      <Faq list={POS_FAQ} title="Questions shop owners ask" />
      <MoreGuides />
    </ProductSite>
  );
}
