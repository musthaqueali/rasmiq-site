import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { CONTACT, PRODUCTS, FOUNDER } from '../data/site';
import Logo from './Logo';
import Wordmark from './Wordmark';

const LinkedIn = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM2.9 9.9h4.2V21H2.9V9.9Zm6.7 0h4v1.6c.6-1 1.9-1.9 3.8-1.9 3.3 0 4.6 2 4.6 5.3V21h-4.2v-5.5c0-1.5-.4-2.5-1.8-2.5-1.6 0-2.2 1.2-2.2 2.7V21H9.6V9.9Z" /></svg>
);

export function Status({ live }) {
  return <span className={`status ${live ? 'live' : ''}`}>{live ? 'Available now' : 'Coming soon'}</span>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const [top, setTop] = useState(true);
  const menu = useRef(null);
  const { pathname } = useLocation();
  useEffect(() => {
    setOpen(false);
    if (menu.current) menu.current.open = false;
  }, [pathname]);
  useEffect(() => {
    const check = () => setTop(window.scrollY < 40);
    check();
    window.addEventListener('scroll', check, { passive: true });
    return () => window.removeEventListener('scroll', check);
  }, []);
  useEffect(() => {
    const close = (e) => {
      if (menu.current?.open && (e.key === 'Escape' || (e.type === 'click' && !menu.current.contains(e.target)))) menu.current.open = false;
    };
    document.addEventListener('click', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('click', close);
      document.removeEventListener('keydown', close);
    };
  }, []);

  return (
    <header className={`head ${pathname === '/' && top && !open ? 'head-over' : ''}`}>
      <div className="wrap head-in">
        <Link to="/" aria-label="RASMIQ home"><Logo /></Link>
        <button className="head-menu" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
        <nav id="site-nav" className={open ? 'open' : ''} aria-label="Main">
          <details ref={menu}>
            <summary>Products</summary>
            <div className="drop">
              {PRODUCTS.map((p) => (
                <Link to={`/${p.id}`} key={p.id} className={`t-${p.id}`}>
                  <strong>RASMIQ {p.name}</strong>
                  <span>{p.line}</span>
                  <Status live={p.live} />
                </Link>
              ))}
            </div>
          </details>
          <NavLink to="/works">Work</NavLink>
          <NavLink to="/ai">AI</NavLink>
          <NavLink to="/services">Services</NavLink>
          <NavLink to="/about">About</NavLink>
          <Link to="/contact" className="btn btn-main">Contact us</Link>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <div>
          <Link to="/" aria-label="RASMIQ home"><Logo /></Link>
          <p>Software and digital services for businesses that open every day.</p>
        </div>
        <nav aria-label="Products">
          <h2>Products</h2>
          {PRODUCTS.map((p) => <Link key={p.id} to={`/${p.id}`}>RASMIQ {p.name}</Link>)}
        </nav>
        <nav aria-label="Company">
          <h2>Company</h2>
          <Link to="/works">Work</Link>
          <Link to="/ai">AI examples</Link>
          <Link to="/services">Services</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>
        <div className="foot-contact">
          <h2>Contact</h2>
          <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <span style={{ opacity: 0.75 }}>Working with clients worldwide</span>
        </div>
      </div>
      <div className="wrap foot-end">
        <span>© {new Date().getFullYear()} RASMIQ</span>
        <div className="social">
          <a href={CONTACT.linkedin} aria-label="RASMIQ on LinkedIn">
            <LinkedIn />
          </a>
          <a href={CONTACT.instagram} aria-label="RASMIQ on Instagram">
            <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.9"><rect x="3" y="3" width="18" height="18" rx="5.2" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" stroke="none" /></svg>
          </a>
        </div>
      </div>
      <Wordmark />
    </footer>
  );
}

/* The founder’s name with a link to LinkedIn, on the home page and on /about. */
export const Founder = () => <a className="founder-link" href={FOUNDER.linkedin} aria-label={`${FOUNDER.name} on LinkedIn`}>{FOUNDER.name}<LinkedIn /></a>;

export default function Company() {
  return (
    <div className="company">
      <Header />
      <main id="main"><Outlet /></main>
      <Footer />
    </div>
  );
}
