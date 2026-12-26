import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { INDUSTRIES } from '../data/site';
import { CmyDots } from '../components/GremlinMarks';

const TINTS = ['#fbe4dc', '#eff7ce', '#e1e7ff', '#e2ece4', '#fbe4dc'];

export default function Industries() {
  return (
    <div className="bg-paper text-ink">
      <section className="pt-[142px] sm:pt-[156px] pb-14 border-b border-[var(--line)]">
        <div className="max-w-[1680px] mx-auto px-[var(--gutter)]">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6 font-mono text-[12px] uppercase tracking-[0.08em] text-mute">
            <span>05 / Industries</span>
            <span className="inline-flex items-center gap-2 text-ink">
              <CmyDots size={8} /> WORLDWIDE SERVICE
            </span>
          </div>
          <h1 className="mg-disp text-[clamp(3.2rem,9.5vw,9.5rem)] leading-[0.84]">
            SECTORS WE BUILD FOR<span className="text-pink">.</span>
          </h1>
        </div>
      </section>

      <section className="max-w-[1680px] mx-auto px-[var(--gutter)] py-16 space-y-6">
        {INDUSTRIES.map((ind, idx) => (
          <div
            key={ind.num}
            style={{ backgroundColor: TINTS[idx % TINTS.length] }}
            className="rounded-[26px] border border-ink/20 p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
          >
            <div className="lg:col-span-8">
              <span className="font-mono text-[12px] text-ink/70">{ind.num}</span>
              <h2 className="mg-cond-72 text-[clamp(2.2rem,4vw,4rem)] mt-2">{ind.name}</h2>
              <p className="text-[16px] text-ink/80 mt-3 max-w-[680px] leading-relaxed">{ind.summary}</p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                to={`/projects/${ind.projectSlug}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-ink text-paper text-[14px] font-medium hover:bg-pink transition-colors whitespace-nowrap"
              >
                See {ind.projectTitle} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
