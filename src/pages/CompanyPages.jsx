import { Link } from 'react-router-dom';
import Photo from '../components/Photo';
import { CompanyGuides } from './Guide';
import ContactForm from '../components/ContactForm';
import { Founder, Status } from '../components/Company';
import { CONTACT, FOUNDER, PRODUCTS, ROLES, SERVICES } from '../data/site';
import { getProject } from '../data/projects';

export function Services() {
  return (
    <>
      <section className="wrap page-head"><h1>Services</h1><p className="lead">Seven kinds of client work. Most projects start with one and grow from there.</p></section>
      <Photo name="line" className="photo-band" alt="Cooks working along a busy restaurant kitchen" />
      <section className="wrap services-full">
        {SERVICES.map((s) => {
          const w = getProject(s.work);
          return (
            <div id={s.id} key={s.id}>
              <div><h2>{s.title}</h2><p>{s.text}</p></div>
              <ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
              <Link to={`/projects/${w.slug}`}><img src={w.cover} alt="" loading="lazy" /><span>See it in the {w.title} project</span></Link>
            </div>
          );
        })}
      </section>
      <CompanyGuides title="More about our services" />
      <section className="grey">
        <div className="wrap band">
          <h2>How a project runs</h2>
          <ol className="run">
            <li><h3>Talk</h3><p>You show us how things work today. We reply within 24 hours with questions or a first view.</p></li>
            <li><h3>Quote</h3><p>You get the scope, price and dates in writing before anything starts.</p></li>
            <li><h3>Build</h3><p>You see working previews as we go, and comment on the real thing.</p></li>
            <li><h3>Hand over</h3><p>You receive the files, the accounts and a short guide for your team.</p></li>
          </ol>
          <Link className="btn btn-main" to="/contact">Contact us</Link>
        </div>
      </section>
    </>
  );
}

export function About() {
  return (
    <>
      <section className="wrap page-head"><h1>A software company for working businesses</h1>
        <p className="lead">RASMIQ makes its own business software and takes on client projects in design and development. What we learn in one goes into the other. We work with clients worldwide.</p></section>
      <Photo name="tailor" className="photo-band" alt="A tailor at his sewing machine in a small workshop" />
      <section className="wrap band about-rules">
        <div><h2>One product, one kind of business</h2><p>A shop, a restaurant, a hotel and a hospital run differently. We make a separate product for each, so staff see only what they use.</p></div>
        <div><h2>Made for the person at the counter</h2><p>Our screens use plain words. Someone new should be able to make a bill on the first day.</p></div>
        <div><h2>Your records stay yours</h2><p>Every POS shop has its own private database. Old bills and GST reports stay readable even after a licence ends.</p></div>
      </section>
      <section className="wrap founder">
        <img src={FOUNDER.photo} alt={`${FOUNDER.name}, ${FOUNDER.role} of RASMIQ`} width="800" height="800" loading="lazy" />
        <div><h2>{FOUNDER.role}</h2><Founder /><p>{FOUNDER.about}</p></div>
      </section>
      <section className="grey"><div className="wrap band">
        <h2>Products</h2>
        <ul className="about-products">{PRODUCTS.map((p) => <li key={p.id}><Link to={`/${p.id}`}>RASMIQ {p.name}</Link><p>{p.line}</p><Status live={p.live} /></li>)}</ul>
      </div></section>
      <section className="wrap band" id="careers">
        <div className="section-head"><h2>Work with us</h2><p className="lead">We hire remotely, by contract or by project. Send your work to <a href={`mailto:${CONTACT.email}?subject=Careers`}>{CONTACT.email}</a>.</p></div>
        <dl className="did">{ROLES.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </section>
    </>
  );
}

export function Contact() {
  return (
    <section className="wrap page-head split contact-page">
      <div>
        <h1>Contact us</h1>
        <p className="lead">Write, call or message. We reply within 24 hours.</p>
        <dl className="did">
          <div><dt>Phone and WhatsApp</dt><dd><a href={CONTACT.phoneHref}>{CONTACT.phone}</a></dd></div>
          <div><dt>Email</dt><dd><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></dd></div>
          <div><dt>Address</dt><dd>{CONTACT.address}</dd></div>
          <div><dt>Hours</dt><dd>{CONTACT.hours}</dd></div>
          <div><dt>POS free trial</dt><dd><a href="https://pos.rasmiq.com">pos.rasmiq.com</a></dd></div>
        </dl>
      </div>
      <ContactForm theme="light" />
    </section>
  );
}
