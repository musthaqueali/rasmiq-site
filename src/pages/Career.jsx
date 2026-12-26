import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ROLES } from '../data/site';
import { CmyDots } from '../components/GremlinMarks';

const TINTS = ['#fbe4dc', '#e1e7ff', '#eff7ce'];

export default function Career() {
  return (
    <div className="bg-paper text-ink">
      <section className="pt-[142px] sm:pt-[156px] pb-14 border-b border-[var(--line)]">
        <div className="max-w-[1680px] mx-auto px-[var(--gutter)]">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6 font-mono text-[12px] uppercase tracking-[0.08em] text-mute">
            <span>Careers</span>
            <span className="inline-flex items-center gap-2 text-ink">
              <CmyDots size={8} /> REMOTE WORLDWIDE
            </span>
          </div>
          <h1 className="mg-disp text-[clamp(3.2rem,9.5vw,9.5rem)] leading-[0.84]">
            BUILD WITH US<span className="text-pink">.</span>
          </h1>
        </div>
      </section>

      <section className="max-w-[1680px] mx-auto px-[var(--gutter)] py-16 space-y-5">
        {ROLES.map((r, i) => (
          <div
            key={r.title}
            style={{ backgroundColor: TINTS[i % TINTS.length] }}
            className="rounded-[24px] border border-ink/20 p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
          >
            <div>
              <div className="font-mono text-[11px] uppercase text-ink/70 mb-2">{r.type}</div>
              <h2 className="mg-cond-72 text-[32px]">{r.title}</h2>
              <p className="text-[15.5px] text-ink/80 mt-2 max-w-[600px]">{r.focus}</p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-ink text-paper text-[14px] font-medium hover:bg-pink transition-colors w-fit shrink-0"
            >
              Share portfolio <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ))}
      </section>
    </div>
  );
}
