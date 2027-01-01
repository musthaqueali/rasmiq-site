import { Link, NavLink } from 'react-router-dom';
import { PRODUCTS } from '../data/site';
import { getProject } from '../data/projects';
import { exampleFor } from '../data/ai';
import ContactForm from './ContactForm';
import { Footer } from './Company';
import DotPicture from './DotPicture';
import Logo from './Logo';
import { PHOTOS } from '../data/photos';

/* Frame shared by the four product sites. Each one brings its own theme class. */
export default function ProductSite({ id, links, action, children, contactTitle, contactText }) {
  const product = PRODUCTS.find((p) => p.id === id);
  const ai = exampleFor(id);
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
      <main id="main">
        {children}
        <section className="pai">
          <div className="wrap split">
            <div><h2>{ai.title}</h2></div>
            <div><p className="lead">{ai.short}</p><p className="acts"><Link className="btn btn-main" to={`/ai/${ai.slug}`}>See how AI helps</Link></p></div>
          </div>
        </section>
      </main>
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

/* ground matches --hero in products.css. shape: 1 square, 0 round, 2 diamond, 3 plus.
   ink 1 prints the dark parts of the photograph, 0 the light parts. */
const HEROES = {
  pos: { photos: [PHOTOS.shop], style: { ground: [1, 0.31, 0.122], shape: 1, ink: 1, top: 0 } },
  dine: { photos: [PHOTOS.line], style: { ground: [0.086, 0.31, 0.169], shape: 0, ink: 0, top: 0 } },
  stay: { photos: [PHOTOS.lakeside], style: { ground: [0.078, 0.129, 0.239], shape: 2, ink: 0, top: 0 } },
  health: { photos: [PHOTOS.consult], style: { ground: [0.906, 0.898, 0.965], shape: 3, ink: 1, top: 0 } },
};

export function ProductHero({ id, children }) {
  return (
    <section className="phero">
      <DotPicture {...HEROES[id]} />
      <div className="wrap">{children}</div>
    </section>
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
