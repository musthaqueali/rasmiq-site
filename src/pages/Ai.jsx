import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import Photo from '../components/Photo';
import { AI_EXAMPLES, getExample } from '../data/ai';
import { PRODUCTS } from '../data/site';

const IN_BUSINESS = AI_EXAMPLES.filter((e) => e.for !== 'store');
const IN_STORES = AI_EXAMPLES.filter((e) => e.for === 'store');

export function AiCards({ list }) {
  return (
    <ul className="ai-cards">
      {list.map((e) => (
        <li key={e.slug} className={`t-${e.for}`}>
          <Link to={`/ai/${e.slug}`}>
            <Photo name={e.photo} />
            <span className="ai-field">{e.field}</span>
            <h3>{e.title}</h3>
            <p>{e.short}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Ai() {
  return (
    <>
      <section className="wrap page-head">
        <h1>AI with a job to do</h1>
        <p className="lead">Eight places where AI can take over slow work in a shop, restaurant, hotel, clinic or online store. Each one shows what AI does, what stays with your team, and a sum you can do with your own numbers.</p>
        <p className="fine">These are examples of what we can build, not client results. Finished client projects are under <Link to="/works">Work</Link>.</p>
      </section>
      <section className="wrap ai-group"><h2>At the counter, in the kitchen, at the desk</h2><AiCards list={IN_BUSINESS} /></section>
      <section className="grey"><div className="wrap band"><h2>In your online store</h2><AiCards list={IN_STORES} /></div></section>
    </>
  );
}

function Sum({ calc }) {
  const [v, setV] = useState(calc.inputs.map((i) => i[1]));
  return (
    <section className="ai-sum" aria-labelledby="sum-h">
      <div className="wrap split">
        <div>
          <h2 id="sum-h">{calc.q}</h2>
          <p className="ai-total" aria-live="polite"><strong>{calc.show(calc.sum(...v))}</strong> {calc.label}</p>
          <p className="fine">A simple sum from the numbers you choose. It is not a promise of savings.</p>
        </div>
        <div className="ai-inputs">
          {calc.inputs.map(([label, , min, max, step, unit = ''], i) => (
            <label key={label}>
              <span>{label}<output>{unit}{v[i].toLocaleString('en-IN')}</output></span>
              <input type="range" min={min} max={max} step={step} value={v[i]} onChange={(e) => setV(v.map((x, k) => (k === i ? Number(e.target.value) : x)))} />
            </label>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AiExample() {
  const { slug } = useParams();
  const e = getExample(slug);
  if (!e) return <Navigate to="/ai" replace />;
  const next = AI_EXAMPLES[(AI_EXAMPLES.indexOf(e) + 1) % AI_EXAMPLES.length];
  const product = PRODUCTS.find((p) => p.id === e.for);
  return (
    <article className={`t-${e.for}`} key={slug}>
      <header className="wrap page-head">
        <h1>{e.title}</h1>
        <p className="lead">{e.short}</p>
        <p className="fine">{e.field}. An example of what we can build, not a client story.</p>
      </header>
      <Photo name={e.photo} className="photo-band" />
      <section className="wrap band ai-need"><h2>The problem</h2><p className="lead">{e.need}</p></section>
      <section className="grey">
        <div className="wrap band">
          <h2>Who does what</h2>
          <div className="lanes-head" aria-hidden="true"><span>AI</span><span>Your team</span></div>
          <ol className="lanes">
            {e.steps.map(([who, name, text], i) => (
              <li key={name} className={who} style={{ gridRow: i + 1 }}><small>{who === 'ai' ? 'AI' : 'Your team'}</small><h3>{name}</h3><p>{text}</p></li>
            ))}
          </ol>
        </div>
      </section>
      <Sum calc={e.calc} />
      <section className="wrap band split ai-start">
        <div><h2>What we need from you</h2><ul>{e.needs.map((n) => <li key={n}>{n}</li>)}</ul></div>
        <div><h2>What is ready now</h2><p className="lead">{e.now}</p><p className="acts"><Link className="btn btn-main" to="/contact">Ask about this</Link>{product && <Link className="btn btn-line" to={`/${product.id}`}>See RASMIQ {product.name}</Link>}</p></div>
      </section>
      <nav className="wrap case-next" aria-label="Continue">
        <Link to={`/ai/${next.slug}`}><small>Next example</small>{next.title}</Link>
        <Link to="/ai"><small>All examples</small>AI with a job to do</Link>
      </nav>
    </article>
  );
}
