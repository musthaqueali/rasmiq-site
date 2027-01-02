import { Link } from 'react-router-dom';
import DayBoard from '../components/DayBoard';
import Photo from '../components/Photo';
import Stage from '../components/Stage';
import { PHOTOS } from '../data/photos';
import { Faq } from './Guide';
import { HOME_FAQ } from '../data/guides';
import ContactForm from '../components/ContactForm';
import { Status } from '../components/Company';
import { AiCards } from './Ai';
import { AI_EXAMPLES } from '../data/ai';
import { MAP_COLUMNS, PROJECTS } from '../data/projects';
import { CONTACT, POS_APP, PRODUCTS, SERVICES } from '../data/site';

const DOOR_PHOTO = { pos: 'shop', dine: 'line', stay: 'lakeside', health: 'consult' };

export function WorkMap() {
  return (
    <div className="map-scroll" tabIndex="0" role="region" aria-label="What we delivered for each client">
      <table className="map">
        <thead>
          <tr><th scope="col">Client</th><th scope="col">Field</th>{MAP_COLUMNS.map((c) => <th scope="col" key={c}>{c}</th>)}</tr>
        </thead>
        <tbody>
          {PROJECTS.map((p) => (
            <tr key={p.slug}>
              <th scope="row"><Link to={`/projects/${p.slug}`}>{p.title}</Link></th>
              <td>{p.sector}</td>
              {p.map.map((v, i) => <td key={MAP_COLUMNS[i]} className={v ? 'yes' : 'no'}><span>{v ? 'Yes' : 'No'}</span></td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Home() {
  const [first, ...rest] = PROJECTS;
  return (
    <>
      <Stage />

      <section className="why" aria-labelledby="why-h">
        <div className="wrap why-top">
          <h2 id="why-h">Good businesses still run on a notebook and one person’s memory.</h2>
          <Photo name="ledger" alt="An older man at his shop table, writing in a notebook" />
        </div>
        <div className="wrap why-list">
          <p className="lead">We move that knowledge into software the whole team can use. Then AI takes the slow parts.</p>
          <ol>
            <li><h3>Ask, and get the answer</h3><p>RASMIQ POS has Ask AI in its menu. The owner types a question about the business instead of searching through reports.</p></li>
            <li><h3>Hand over repeated work</h3><p>Order messages, payment reminders, invoices and data entry run on their own. Your team steps in only when a person is needed.</p></li>
            <li><h3>Put old records in order</h3><p>Loose photos, price lists and spreadsheets become one clean catalogue that your shop, website and app can share.</p></li>
          </ol>
        </div>
      </section>

      <section className="doors" id="products" aria-labelledby="products-h">
        <div className="wrap section-head">
          <h2 id="products-h">Four products, each built for one kind of business</h2>
          <p className="lead">A shop never sees kitchen screens, and a hospital never sees discount coupons. Every product has its own site.</p>
        </div>
        <div className="door-row">
          {PRODUCTS.map((p) => (
            <Link to={`/${p.id}`} key={p.id} className={`door door-${p.id}`}>
              <img src={PHOTOS[DOOR_PHOTO[p.id]].src} alt="" loading="lazy" />
              <span className="veil" aria-hidden="true" />
              <Status live={p.live} />
              <span className="door-name">{p.name}</span>
              <span className="door-line">{p.line}</span>
              <span className="door-go">Visit RASMIQ {p.name}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap band" aria-labelledby="day-h">
        <h2 id="day-h" className="day-title">One ordinary day, four businesses</h2>
        <DayBoard />
      </section>

      <section className="ready" aria-labelledby="ready-h">
        <div className="wrap ready-in">
          <div>
            <h2 id="ready-h">RASMIQ POS is ready for your counter today.</h2>
            <p>Billing, stock, GST and accounts in one place. It keeps working when the internet does not.</p>
            <p className="acts"><a className="btn btn-main" href={POS_APP}>Start 14-day free trial</a><Link className="btn btn-line" to="/pos">See how it works</Link></p>
          </div>
          <img src="/assets/pos-billing.webp" alt="The RASMIQ POS billing screen" loading="lazy" />
        </div>
      </section>

      <section className="wrap band" aria-labelledby="profile-h">
        <div className="section-head">
          <h2 id="profile-h">Company profile</h2>
          <p className="lead">We sell our own products and take on client projects. Both are done by the same people.</p>
        </div>
        <dl className="profile">
          <div><dt>Products</dt><dd>POS available now. Dine, Stay and Health coming soon.</dd></div>
          <div><dt>Client services</dt><dd>Websites, online stores, apps, internal systems, brand design and care.</dd></div>
          <div><dt>Where we work</dt><dd>India and abroad, remotely.</dd></div>
          <div><dt>Languages</dt><dd>Products in English and Malayalam.</dd></div>
          <div><dt>Reply time</dt><dd>Within 24 hours, by phone, WhatsApp or email.</dd></div>
        </dl>
        <h3 className="map-title">What we delivered, client by client</h3>
        <WorkMap />
      </section>

      <section className="band work-band" aria-labelledby="work-h">
        <div className="wrap">
          <div className="section-head"><h2 id="work-h">Case studies</h2><Link className="more" to="/works">See all work</Link></div>
          <Link to={`/projects/${first.slug}`} className="work-lead">
            <img src={first.cover} alt="Three people walking through a courtyard in Bosecage boots" />
            <div><h3>{first.title}</h3><p>{first.short}</p></div>
          </Link>
          <div className="work-rest">
            {rest.slice(0, 3).map((p) => (
              <Link to={`/projects/${p.slug}`} key={p.slug}>
                <img src={p.cover} alt="" loading="lazy" />
                <h3>{p.title}</h3><p>{p.short}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap band" aria-labelledby="ai-h">
        <div className="section-head"><h2 id="ai-h">What AI could do in your business</h2><div><p className="lead">Worked examples with a sum you can do yourself. They show what we can build, not client results.</p><p className="acts"><Link className="btn btn-line" to="/ai">See all eight</Link></p></div></div>
        <AiCards list={['shop-reorder-list', 'shopify-daily-routine', 'restaurant-prep-plan', 'cash-on-delivery-returns'].map((s) => AI_EXAMPLES.find((e) => e.slug === s))} />
      </section>

      <section className="wrap band" aria-labelledby="services-h">
        <div className="section-head"><h2 id="services-h">Services</h2><Link className="more" to="/services">See what each includes</Link></div>
        <ul className="service-list">
          {SERVICES.map((s) => <li key={s.id}><h3><Link to={`/services#${s.id}`}>{s.title}</Link></h3><p>{s.text}</p></li>)}
        </ul>
      </section>

      <Faq list={HOME_FAQ} title="About RASMIQ" />

      <section className="talk">
        <div className="wrap split">
          <div>
            <h2>Tell us how your day runs. We will tell you what would help.</h2>
            <p className="talk-direct"><a href={CONTACT.phoneHref}>{CONTACT.phone}</a><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
