import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/services';

export function MTSystemDiagram({ compact = false }) {
  return (
    <div className="w-full h-full bg-[#F4F8FC] p-6 flex flex-col justify-between relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-60 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 80% 20%, rgba(34,176,230,0.16), transparent 55%)',
        }}
      />
      <div className="relative z-10 flex items-center justify-between gap-2 pt-7">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-champagne-dark font-medium">
          Collections Dashboard
        </span>
        <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-slate-700 whitespace-nowrap">
          PostgreSQL + PDF
        </span>
      </div>

      <div className={`relative z-10 grid grid-cols-3 gap-2.5 ${compact ? 'my-3' : 'my-6'}`}>
        {[
          { k: 'Credit Ledger', v: 'Active Clients' },
          { k: 'Closing Cycle', v: 'Month-End' },
          { k: 'Brochure', v: 'A4 ML / EN' },
        ].map((item) => (
          <div
            key={item.k}
            className="rounded-xl border border-slate-200 bg-white soft-card p-3"
          >
            <div className="font-mono text-[9px] uppercase tracking-[0.08em] text-slate-400">
              {item.k}
            </div>
            <div className="text-[12px] font-semibold text-slate-900 mt-1">{item.v}</div>
          </div>
        ))}
      </div>

      <div className="relative z-10 pt-3 border-t border-slate-200 flex items-center justify-between gap-2">
        <span className="font-bold text-[18px] text-slate-950">MT Traders</span>
        <span className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-slate-500">
          Authorised Dealer Ops
        </span>
      </div>
    </div>
  );
}

export default function ProjectCard({ project }) {
  return (
    <article className="group rounded-2xl border border-slate-200 bg-white soft-card overflow-hidden hover:border-champagne transition-all duration-300 flex flex-col">
      <Link to={`/projects/${project.slug}`} className="relative block aspect-[16/10] bg-[#F4F8FC] overflow-hidden">
        {project.coverImage ? (
          <img
            src={project.coverImage}
            alt={`${project.title} showcase`}
            className={`w-full h-full transition-transform duration-700 group-hover:scale-[1.04] ${
              project.coverFit === 'contain'
                ? 'object-contain p-7 bg-[#121317]'
                : 'object-cover object-top'
            }`}
          />
        ) : (
          <MTSystemDiagram compact />
        )}
        <span className="absolute top-3 left-3 font-mono text-[10px] uppercase tracking-[0.12em] px-2.5 py-1 rounded-full bg-white/95 border border-slate-200 text-slate-900 shadow-sm">
          {project.status}
        </span>
      </Link>

      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <div className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-slate-400">
            {project.sector} · {project.year}
          </div>
          <h3 className="mt-1.5 text-[22px] font-bold tracking-[-0.02em] text-slate-950">
            <Link to={`/projects/${project.slug}`} className="link-wipe">
              {project.title}
            </Link>
          </h3>
          <p className="mt-2 text-[14px] text-slate-500 leading-relaxed">
            {project.subtitle}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5 min-w-0">
            {project.services.slice(0, 3).map((slug) => {
              const s = SERVICES.find((item) => item.slug === slug);
              if (!s) return null;
              return (
                <Link
                  key={slug}
                  to={`/services/${slug}`}
                  className="font-mono text-[9.5px] uppercase tracking-[0.08em] px-2 py-0.5 rounded-full bg-[#F4F8FC] border border-slate-200 text-slate-600 hover:text-champagne-dark hover:border-champagne transition-colors whitespace-nowrap"
                >
                  {s.pillar}
                </Link>
              );
            })}
          </div>
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.1em] text-champagne-dark whitespace-nowrap shrink-0"
          >
            <span className="link-wipe">View Case Study</span>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
          </Link>
        </div>
      </div>
    </article>
  );
}
