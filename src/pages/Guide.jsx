import { Link } from 'react-router-dom';
import ProductSite from '../components/ProductSite';
import { CONTACT, POS_APP } from '../data/site';
import { getGuide, GUIDES } from '../data/guides';

export function Faq({ list, title = 'Questions' }) {
  return (
    <section className="faq">
      <div className="wrap split">
        <h2>{title}</h2>
        <div>{list.map(([q, a]) => <div key={q}><h3>{q}</h3><p>{a}</p></div>)}</div>
      </div>
    </section>
  );
}

/* Links to the other POS guides, used at the end of /pos and of each guide. */
export function MoreGuides({ except }) {
  return (
    <section className="more-guides">
      <div className="wrap">
        <h2>More about POS</h2>
        <ul>{except !== '/pos/guide' && <li><Link to="/pos/guide">How to use RASMIQ POS</Link></li>}{GUIDES.filter((g) => !g.company && g.path !== except).map((g) => <li key={g.path}><Link to={g.path} lang={g.lang}>{g.h1}</Link></li>)}</ul>
      </div>
    </section>
  );
}

/* Links to the company guides, used at the end of each of them and on /services. */
export function CompanyGuides({ except, title = 'More from RASMIQ' }) {
  return (
    <section className="more-guides">
      <div className="wrap">
        <h2>{title}</h2>
        <ul>{GUIDES.filter((g) => g.company && g.path !== except).map((g) => <li key={g.path}><Link to={g.path}>{g.h1}</Link></li>)}</ul>
      </div>
    </section>
  );
}

function Body({ g }) {
  return (
    <>
      <section className="guide-top">
        <div className="wrap">
          <h1>{g.h1}</h1>
          <p className="lead">{g.answer}</p>
          <p className="acts">
            {g.company
              ? <Link className="btn btn-main" to="/contact">Contact us</Link>
              : <><a className="btn btn-main" href={POS_APP}>{g.lang ? 'സൗജന്യമായി തുടങ്ങാം' : 'Start 14-day free trial'}</a><Link className="btn btn-line" to="/pos#prices">{g.lang ? 'എല്ലാ വിലകളും' : 'See all prices'}</Link></>}
            {g.company && <a className="btn btn-line" href={CONTACT.whatsapp}>WhatsApp</a>}
          </p>
        </div>
      </section>
      <section className="guide-parts">
        <div className="wrap">
          {g.parts.map(([h, text, list]) => (
            <div key={h} className="split">
              <h2>{h}</h2>
              <div>
                {text && <p>{text}</p>}
                {list && <ul>{list.map((i) => (Array.isArray(i) ? <li key={i[1]}><Link to={i[1]}>{i[0]}</Link></li> : <li key={i}>{i}</li>))}</ul>}
              </div>
            </div>
          ))}
        </div>
      </section>
      <Faq list={g.faq} title={g.lang ? 'ചോദ്യങ്ങൾ' : 'Questions'} />
    </>
  );
}

export function PosGuide({ path }) {
  const g = getGuide(path);
  return (
    <ProductSite
      id="pos"
      links={[['/pos#features', 'Features'], ['/pos/guide', 'Guide'], ['/pos#prices', 'Prices']]}
      action={[POS_APP, 'Start free trial']}
      contactTitle="See it with your own products."
      contactText="Ask for a demo and we will show you billing, stock and GST using items from your shop."
    >
      <div lang={g.lang}><Body g={g} /></div>
      <MoreGuides except={path} />
    </ProductSite>
  );
}
export const CompanyGuide = ({ path }) => <><Body g={getGuide(path)} /><CompanyGuides except={path} /></>;
