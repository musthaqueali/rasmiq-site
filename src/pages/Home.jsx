import { Link } from 'react-router-dom';
import DayBoard from '../components/DayBoard';
import ContactForm from '../components/ContactForm';
import { Status } from '../components/Company';
import { MAP_COLUMNS, PROJECTS } from '../data/projects';
import { CONTACT, PRODUCTS, SERVICES } from '../data/site';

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
      <section className="hero">
        <div className="wrap hero-in">
          <h1>Software for businesses that open every day.</h1>
          <p className="lead">RASMIQ makes the system behind the counter, the kitchen, the front desk and the ward. We also build websites, stores and apps for companies.</p>
        </div>
        <div className="wrap"><DayBoard /></div>
      </section>

      <section className="doors" aria-labelledby="products-h">
        <div className="wrap section-head">
          <h2 id="products-h">Four products, each built for one kind of business</h2>
          <p className="lead">A shop never sees kitchen screens, and a hospital never sees discount coupons. Every product has its own site.</p>
        </div>
        <div className="door-row">
          {PRODUCTS.map((p) => (
            <Link to={`/${p.id}`} key={p.id} className={`door door-${p.id}`}>
              <Status live={p.live} />
              <span className="door-name">{p.name}</span>
              <span className="door-line">{p.line}</span>
              <span className="door-go">Visit RASMIQ {p.name}</span>
            </Link>
          ))}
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

      <section className="wrap band" aria-labelledby="services-h">
        <div className="section-head"><h2 id="services-h">Services</h2><Link className="more" to="/services">See what each includes</Link></div>
        <ul className="service-list">
          {SERVICES.map((s) => <li key={s.id}><h3><Link to={`/services#${s.id}`}>{s.title}</Link></h3><p>{s.text}</p></li>)}
        </ul>
      </section>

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
