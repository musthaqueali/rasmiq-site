import { Link, Navigate, useParams } from 'react-router-dom';
import { PROJECTS, getProject } from '../data/projects';
import { PRODUCTS } from '../data/site';
import { WorkMap } from './Home';

export function Work() {
  return (
    <>
      <section className="wrap page-head"><h1>Work</h1><p className="lead">Five projects, from a boot brand to a cement dealer. Each page covers what was needed and what we delivered.</p></section>
      <section className="wrap case-list">
        {PROJECTS.map((p) => (
          <Link to={`/projects/${p.slug}`} key={p.slug}>
            <img src={p.cover} alt="" />
            <div><h2>{p.title}</h2><p>{p.short}</p><small>{p.sector}, {p.year}</small></div>
          </Link>
        ))}
      </section>
      <section className="wrap band"><h2>What we delivered, client by client</h2><WorkMap /></section>
    </>
  );
}

export function Project() {
  const { slug } = useParams();
  const p = getProject(slug);
  if (!p) return <Navigate to="/works" replace />;
  const next = PROJECTS[(PROJECTS.indexOf(p) + 1) % PROJECTS.length];
  const product = PRODUCTS.find((x) => x.id === p.product);
  return (
    <article>
      <header className="wrap page-head"><h1>{p.title}</h1><p className="lead">{p.short}</p></header>
      <div className="wrap"><img className="case-cover" src={p.cover} alt={`${p.title} project`} /></div>
      {p.note && <p className="wrap fine">{p.note}</p>}
      <div className="wrap case-body">
        <dl className="case-facts">
          <div><dt>Field</dt><dd>{p.sector}</dd></div>
          <div><dt>Status</dt><dd>{p.status}</dd></div>
          {p.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          {p.url && <div><dt>Link</dt><dd><a href={p.url}>{p.url.replace(/https:\/\/(www\.)?/, '').replace(/\/$/, '')}</a></dd></div>}
        </dl>
        <div>
          <h2>What was needed</h2>
          <p className="lead">{p.need}</p>
          <h2>What we delivered</h2>
          <dl className="did">{p.did.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </div>
      </div>
      {p.gallery.length > 0 && (
        <div className="wrap gallery">{p.gallery.map(([src, cap]) => <figure key={src}><img src={src} alt={cap} loading="lazy" /><figcaption>{cap}</figcaption></figure>)}</div>
      )}
      <nav className="wrap case-next" aria-label="Continue">
        {product && <Link to={`/${product.id}`}><small>Our product for this field</small>RASMIQ {product.name}</Link>}
        <Link to={`/projects/${next.slug}`}><small>Next case study</small>{next.title}</Link>
      </nav>
    </article>
  );
}
