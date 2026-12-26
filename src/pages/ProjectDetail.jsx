import { useState } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ExternalLink, X } from 'lucide-react';
import { getProjectBySlug, PROJECTS } from '../data/projects';
import { SERVICES } from '../data/services';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  const [lightbox, setLightbox] = useState(null);

  if (!project) return <Navigate to="/works" replace />;
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];
  const delivered = project.services.map((s) => SERVICES.find((svc) => svc.slug === s)).filter(Boolean);

  return (
    <div className="bg-paper text-ink">
      {/* Dark client-themed hero */}
      <section className="pt-[142px] pb-16 text-paper" style={{ backgroundColor: project.accentBg }}>
        <div className="max-w-[1680px] mx-auto px-[var(--gutter)]">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6 font-mono text-[12px] uppercase">
            <Link to="/works" className="inline-flex items-center gap-2 text-paper/75 hover:text-paper">
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Portfolio
            </Link>
            <span className="px-3 py-1 rounded-full border border-white/25 text-paper">
              {project.status} · {project.year}
            </span>
          </div>
          <h1 className="mg-disp text-[clamp(3.2rem,9.5vw,9.5rem)] leading-[0.84]">
            {project.title}<span style={{ color: project.accent }}>.</span>
          </h1>
          <p className="text-[19px] text-paper/85 mt-6 max-w-[680px] leading-relaxed">
            {project.subtitle}
          </p>
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              style={{ backgroundColor: project.accent }}
              className="mt-7 inline-flex items-center gap-2 px-6 py-3 rounded-full text-ink font-semibold text-[14px]"
            >
              Visit live site <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </section>

      {/* Challenge */}
      <section className="max-w-[1680px] mx-auto px-[var(--gutter)] py-16 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6">
          <div className="font-mono text-[11px] uppercase text-pink-text mb-3">Overview</div>
          <p className="text-[19px] font-medium leading-relaxed">{project.summary}</p>
        </div>
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-ink/20 bg-[#fbe4dc] p-6">
            <div className="font-mono text-[10.5px] uppercase text-ink/70 mb-2">For Customers</div>
            <p className="text-[14.5px] text-ink/85 leading-relaxed">{project.challenge.customer}</p>
          </div>
          <div className="rounded-2xl border border-ink/20 bg-[#e1e7ff] p-6">
            <div className="font-mono text-[10.5px] uppercase text-ink/70 mb-2">For Business</div>
            <p className="text-[14.5px] text-ink/85 leading-relaxed">{project.challenge.business}</p>
          </div>
        </div>
      </section>

      {/* Gallery */}
      {project.gallery.length > 0 && (
        <section className="bg-ink text-paper py-16">
          <div className="max-w-[1680px] mx-auto px-[var(--gutter)]">
            <h2 className="mg-disp text-[clamp(2.4rem,5vw,5rem)] mb-10">
              Screens &amp; assets<span className="text-pink">.</span>
            </h2>
            <div className={`grid grid-cols-1 ${project.gallery.length > 1 ? 'md:grid-cols-2' : ''} gap-6`}>
              {project.gallery.map((item) => (
                <figure key={item.src}>
                  <button
                    type="button"
                    onClick={() => setLightbox(item)}
                    className="w-full block aspect-[16/10] rounded-2xl overflow-hidden border border-white/15 bg-paper-2 cursor-zoom-in"
                  >
                    <img
                      src={item.src}
                      alt={item.caption}
                      className={`w-full h-full ${item.fit === 'contain' ? 'object-contain p-4 bg-white' : 'object-cover object-top'}`}
                    />
                  </button>
                  <figcaption className="text-[13px] text-mute-dark mt-2.5">{item.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Brand Swatches + Connected Services */}
      <section className="max-w-[1680px] mx-auto px-[var(--gutter)] py-16">
        <div className="flex flex-wrap gap-3 mb-12">
          {project.palette.map((hex) => (
            <span key={hex} className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-white pr-3 p-1 font-mono text-[11px]">
              <span className="w-6 h-6 rounded-full border border-ink/15" style={{ backgroundColor: hex }} />
              {hex}
            </span>
          ))}
        </div>

        <h2 className="mg-disp text-[clamp(2.2rem,4.5vw,4.2rem)] mb-8">
          Services delivered<span className="text-pink">.</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {delivered.map((s) => (
            <Link
              key={s.slug}
              to={`/services/${s.slug}`}
              className="rounded-2xl border border-[var(--line-strong)] bg-white p-5 flex items-center justify-between hover:bg-yellow/35 transition-colors"
            >
              <div>
                <div className="font-mono text-[10.5px] text-mute">{s.number}</div>
                <div className="font-display font-bold text-[19px] mt-1">{s.title}</div>
              </div>
              <ArrowRight className="w-4 h-4" />
            </Link>
          ))}
        </div>

        <Link
          to={`/projects/${nextProject.slug}`}
          className="mt-14 pt-8 border-t border-[var(--line)] flex items-center justify-between group"
        >
          <div>
            <div className="font-mono text-[11px] uppercase text-mute">Next Case Study</div>
            <div className="mg-cond-72 text-[clamp(2.4rem,5vw,4.8rem)] group-hover:text-pink transition-colors">
              {nextProject.title}
            </div>
          </div>
          <span className="w-14 h-14 rounded-full bg-ink text-paper inline-flex items-center justify-center">
            <ArrowRight className="w-5 h-5" />
          </span>
        </Link>
      </section>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[100] bg-ink/92 p-5 flex flex-col items-center justify-center cursor-zoom-out"
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              className="absolute top-5 right-5 w-11 h-11 rounded-full bg-paper text-ink inline-flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={lightbox.src}
              alt={lightbox.caption}
              onClick={(e) => e.stopPropagation()}
              className="max-w-full max-h-[82vh] rounded-xl object-contain bg-white"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
