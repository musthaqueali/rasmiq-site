import { Link, NavLink } from 'react-router-dom';
import { PRODUCTS } from '../data/site';
import { getProject } from '../data/projects';
import ContactForm from './ContactForm';
import { Footer } from './Company';
import Logo from './Logo';

/* Frame shared by the four product sites. Each one brings its own theme class. */
export default function ProductSite({ id, links, action, children, contactTitle, contactText }) {
  const product = PRODUCTS.find((p) => p.id === id);
  return (
    <div className={`product ${id}`}>
      <div className="switch">
        <div className="wrap">
          <Link to="/">RASMIQ company site</Link>
          <nav aria-label="RASMIQ products">
            {PRODUCTS.map((p) => <NavLink key={p.id} to={`/${p.id}`}>{p.name}</NavLink>)}
          </nav>
        </div>
      </div>
      <header className="phead">
        <div className="wrap">
          <Link to={`/${id}`} aria-label={`RASMIQ ${product.name}`}><Logo product={product.name} /></Link>
          <nav aria-label={`${product.name} sections`}>
            {links.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <a className="btn btn-main" href={action[0]}>{action[1]}</a>
        </div>
      </header>
      <main id="main">{children}</main>
      <section className="pcontact" id="talk">
        <div className="wrap split">
          <div>
            <h2>{contactTitle}</h2>
            <p className="lead">{contactText}</p>
          </div>
          <ContactForm subject={`RASMIQ ${product.name}`} />
        </div>
      </section>
      <Footer />
    </div>
  );
}

export function Features({ title, text, groups }) {
  return (
    <section className="pfeatures" id="features">
      <div className="wrap">
        <div className="section-head"><h2>{title}</h2>{text && <p className="lead">{text}</p>}</div>
        <div className="feature-grid">
          {groups.map(([name, items]) => (
            <div key={name}>
              <h3>{name}</h3>
              <ul>{items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Scenario({ title, intro, steps, related }) {
  const work = (related || []).map(getProject);
  return (
    <section className="pcase" id="in-practice">
      <div className="wrap">
        <div className="section-head"><h2>{title}</h2><p className="lead">{intro}</p></div>
        <ol className="steps">
          {steps.map(([time, name, text]) => (
            <li key={time}><time>{time}</time><div><h3>{name}</h3><p>{text}</p></div></li>
          ))}
        </ol>
        <p className="fine">This is an example of how the product is meant to be used, not a customer story.</p>
        {work.length > 0 && (
          <div className="related">
            <h3>Client work in the same field</h3>
            <div>
              {work.map((w) => (
                <Link to={`/projects/${w.slug}`} key={w.slug}>
                  <img src={w.cover} alt="" loading="lazy" />
                  <span><strong>{w.title}</strong>{w.short}</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
