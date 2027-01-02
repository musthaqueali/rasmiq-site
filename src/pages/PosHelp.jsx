import { Link } from 'react-router-dom';
import ProductSite from '../components/ProductSite';
import { MoreGuides } from './Guide';
import { POS_APP } from '../data/site';
import { PHONE, PHONE_ADD, PHONE_BAR, PHONE_PICS, PHONE_TIPS, SECTIONS } from '../data/posGuide';

const NAV = [SECTIONS[0], PHONE, ...SECTIONS.slice(1)];

/* Width and height keep the space while a picture loads, so links to a section land in the right place. */
const SIZE = { billing: [1760, 1000], pay: [755, 805], return: [755, 1130], drawer: [755, 345] };
const size = (f) => SIZE[f] || (f.startsWith('phone-') ? [640, 1385] : [1400, 875]);

const Pic = ({ file, text, kind = '' }) => (
  <figure className={kind}>
    <a href={`/guide/${file}.webp`} target="_blank" rel="noopener" aria-label={`Open larger picture: ${text}`}><img src={`/guide/${file}.webp`} alt={`RASMIQ POS. ${text}`} width={size(file)[0]} height={size(file)[1]} loading="lazy" /></a>
    <figcaption>{text}</figcaption>
  </figure>
);
const List = ({ rows }) => <dl className="help-list">{rows.map(([n, t]) => <div key={n}><dt>{n}</dt><dd>{t}</dd></div>)}</dl>;

function Section({ s }) {
  const [main, ...rest] = s.pics || [];
  return (
    <section className="help-part" id={s.id}>
      <h2>{s.title}</h2>
      <p className="lead">{s.text}</p>
      {main && <Pic file={main[0]} text={main[1]} />}
      <div className="help-how"><h3>{s.how[0]}</h3><ol>{s.how[1].map((t) => <li key={t}>{t}</li>)}</ol></div>
      {rest.length > 0 && <div className={`help-pics n${rest.length}`}>{rest.map(([f, t, k]) => <Pic key={f} file={f} text={t} kind={k} />)}</div>}
      <List rows={s.list} />
      {s.keys && <div className="help-keys"><h3>Keyboard keys</h3><ul>{s.keys.map(([k, t]) => <li key={k}><kbd>{k}</kbd>{' '}{t}</li>)}</ul></div>}
    </section>
  );
}

function Phone() {
  return (
    <section className="help-part" id={PHONE.id}>
      <h2>{PHONE.title}</h2>
      <p className="lead">{PHONE.text}</p>
      <div className="help-phones">{PHONE_PICS.map(([f, t]) => <Pic key={f} file={f} text={t} />)}</div>
      <div className="help-two">
        {PHONE_ADD.map(([n, steps]) => <div key={n} className="help-how"><h3>Keep it on your {n}</h3><ol>{steps.map((t) => <li key={t}>{t}</li>)}</ol></div>)}
      </div>
      <p>It then opens full screen from its own icon, like any other app.</p>
      <h3 className="help-h3">The five buttons at the bottom</h3>
      <List rows={PHONE_BAR} />
      <h3 className="help-h3">Good to know</h3>
      <ul className="help-tips">{PHONE_TIPS.map((t) => <li key={t}>{t}</li>)}</ul>
    </section>
  );
}

export default function PosHelp() {
  return (
    <ProductSite
      id="pos"
      links={[['/pos#features', 'Features'], ['/pos/guide', 'Guide'], ['/pos#prices', 'Prices']]}
      action={[POS_APP, 'Start free trial']}
      contactTitle="Stuck on something?"
      contactText="Tell us what you are trying to do. We will show you, in Malayalam or English."
    >
      <section className="guide-top">
        <div className="wrap">
          <h1>How to use RASMIQ POS</h1>
          <p className="lead">Every feature, what it is for and how to use it, on a computer and on a phone.</p>
        </div>
      </section>
      <div className="wrap help">
        <nav className="help-nav" aria-label="Guide sections">{NAV.map((s) => <a key={s.id} href={`#${s.id}`}>{s.title}</a>)}</nav>
        <div>
          <p className="help-note">The pictures show RASMIQ POS with the Ahza name and logo. All products, people and amounts in them are examples. Tap a picture to make it bigger.</p>
          <Section s={SECTIONS[0]} />
          <Phone />
          {SECTIONS.slice(1).map((s) => <Section key={s.id} s={s} />)}
          <p className="help-note">You see only the pages your login allows. Some features come with the Pro or Business AI plan, and some need an account with another company, such as WhatsApp or Shiprocket. <Link to="/pos#prices">See plans and prices</Link>.</p>
        </div>
      </div>
      <MoreGuides except="/pos/guide" />
    </ProductSite>
  );
}
