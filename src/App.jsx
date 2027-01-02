import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Company from './components/Company';
import Home from './pages/Home';
import { Work, Project } from './pages/Work';
import { About, Contact, Services } from './pages/CompanyPages';
import Pos from './pages/Pos';
import PosHelp from './pages/PosHelp';
import Dine from './pages/Dine';
import Stay from './pages/Stay';
import Health from './pages/Health';
import HoverDots from './components/HoverDots';
import Ask from './components/Ask';
import { Ai, AiExample } from './pages/Ai';
import { CompanyGuide, PosGuide } from './pages/Guide';
import { getGuide, GUIDES } from './data/guides';
import { ASSISTANT } from './data/site';
import { ROUTES } from './data/routes';

function PageChange() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const page = ROUTES[pathname.replace(/\/$/, '') || '/'];
    if (page) {
      document.title = page[0];
      document.documentElement.lang = getGuide(pathname)?.lang || 'en';
      document.querySelector('meta[name="description"]')?.setAttribute('content', page[1]);
    }
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);
  return null;
}

const go = (to) => <Navigate to={to} replace />;

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <PageChange />
      <HoverDots />
      <Routes>
        <Route element={<Company />}>
          <Route path="/" element={<Home />} />
          <Route path="/works" element={<Work />} />
          <Route path="/projects/:slug" element={<Project />} />
          <Route path="/ai" element={<Ai />} />
          <Route path="/ai/:slug" element={<AiExample />} />
          <Route path="/services" element={<Services />} />
          {GUIDES.filter((g) => g.company).map((g) => <Route key={g.path} path={g.path} element={<CompanyGuide path={g.path} />} />)}
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Route>
        <Route path="/pos" element={<Pos />} />
        <Route path="/pos/guide" element={<PosHelp />} />
        {GUIDES.filter((g) => !g.company).map((g) => <Route key={g.path} path={g.path} element={<PosGuide path={g.path} />} />)}
        <Route path="/dine" element={<Dine />} />
        <Route path="/stay" element={<Stay />} />
        <Route path="/health" element={<Health />} />
        {/* Addresses from the previous site */}
        <Route path="/services/:slug" element={go('/services')} />
        <Route path="/work" element={go('/works')} />
        <Route path="/work/:slug" element={go('/works')} />
        <Route path="/industries" element={go('/works')} />
        <Route path="/blog" element={go('/works')} />
        <Route path="/career" element={go('/about#careers')} />
        <Route path="/pos/billing-software-kerala" element={go('/pos')} />
        <Route path="/pos/malayalam" element={go('/pos')} />
        <Route path="/malappuram" element={go('/about')} />
        <Route path="/website-design-kerala" element={go('/website-design')} />
        <Route path="/shopify-development-kerala" element={go('/shopify-development')} />
        <Route path="/ai-automation-kerala" element={go('/ai-automation')} />
        <Route path="*" element={go('/')} />
      </Routes>
      {ASSISTANT && <Ask />}
    </>
  );
}
