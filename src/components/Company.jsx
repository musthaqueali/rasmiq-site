import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { CONTACT, PRODUCTS } from '../data/site';
import Logo from './Logo';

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
          <Link to="/services">Services</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>
        <div className="foot-contact">
          <h2>Contact</h2>
          <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <a href={CONTACT.linkedin}>LinkedIn</a>
          <a href={CONTACT.instagram}>Instagram</a>
        </div>
      </div>
      <p className="wrap foot-end">© {new Date().getFullYear()} RASMIQ</p>
    </footer>
  );
}

export default function Company() {
  return (
    <div className="company">
      <Header />
      <main id="main"><Outlet /></main>
      <Footer />
    </div>
  );
}
