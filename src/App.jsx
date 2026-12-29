import { useEffect } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingTrigger from './components/FloatingTrigger';
import { CustomCursor } from './components/GremlinMarks';
import { ScrollProgress } from './components/Motion';
import Home from './pages/Home';
import Pos from './pages/Pos';
import ServicesHub from './pages/ServicesHub';
import ServiceDetail from './pages/ServiceDetail';
import Work from './pages/Work';
import ProjectDetail from './pages/ProjectDetail';
import Industries from './pages/Industries';
import About from './pages/About';
import Blog from './pages/Blog';
import Career from './pages/Career';
import Contact from './pages/Contact';

function ScrollTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-paper text-ink relative">
        <ScrollProgress />
        <CustomCursor />
        <ScrollTop />
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/pos" element={<Pos />} />
            <Route path="/services" element={<ServicesHub />} />
            <Route path="/services/:slug" element={<ServiceDetail />} />
            <Route path="/works" element={<Work />} />
            <Route path="/work" element={<Navigate to="/works" replace />} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />
            <Route path="/work/:slug" element={<ProjectDetail />} />
            <Route path="/industries" element={<Industries />} />
            <Route path="/about" element={<About />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/career" element={<Career />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
        <FloatingTrigger />
      </div>
    </MotionConfig>
  );
}
