import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import { INSIGHTS } from '../data/site';
import { CmyDots } from '../components/GremlinMarks';

const TINTS = ['#fbe4dc', '#eff7ce', '#e1e7ff', '#e2ece4'];

export default function Blog() {
  const [selected, setSelected] = useState(null);

  return (
    <div className="bg-paper text-ink">
      <section className="pt-[142px] sm:pt-[156px] pb-14 border-b border-[var(--line)]">
        <div className="max-w-[1680px] mx-auto px-[var(--gutter)]">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6 font-mono text-[12px] uppercase tracking-[0.08em] text-mute">
            <span>Insights</span>
            <span className="inline-flex items-center gap-2 text-ink">
              <CmyDots size={8} /> FIELD NOTES
            </span>
          </div>
          <h1 className="mg-disp text-[clamp(3.2rem,9.5vw,9.5rem)] leading-[0.84]">
            NOTES FROM REAL BUILDS<span className="text-pink">.</span>
          </h1>
        </div>
      </section>

      <section className="max-w-[1680px] mx-auto px-[var(--gutter)] py-16 grid grid-cols-1 md:grid-cols-2 gap-6">
        {INSIGHTS.map((post, i) => (
          <button
            key={post.slug}
            type="button"
            onClick={() => setSelected(post)}
            style={{ backgroundColor: TINTS[i % TINTS.length] }}
            className="text-left rounded-[24px] border border-ink/20 p-8 cursor-pointer hover:-translate-y-0.5 transition-transform flex flex-col justify-between"
          >
            <div>
              <div className="font-mono text-[11px] uppercase text-ink/70 mb-4 flex justify-between">
                <span>{post.category}</span>
                <span>{post.readTime}</span>
              </div>
              <h2 className="font-display font-extrabold text-[26px] leading-tight">{post.title}</h2>
              <p className="text-[15px] text-ink/80 mt-3 leading-relaxed">{post.excerpt}</p>
            </div>
            <span className="mt-6 inline-flex items-center gap-2 font-mono text-[11.5px] uppercase font-medium">
              Read note <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>
        ))}
      </section>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[100] bg-ink/85 p-5 flex items-center justify-center"
          >
            <motion.article
              initial={{ y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 18, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[680px] max-h-[85vh] overflow-y-auto rounded-[24px] bg-paper text-ink border-[1.5px] border-ink p-8"
            >
              <div className="flex items-center justify-between mb-5">
                <span className="font-mono text-[11px] uppercase text-pink-text">{selected.category}</span>
                <button type="button" onClick={() => setSelected(null)} className="w-9 h-9 rounded-full bg-ink text-paper inline-flex items-center justify-center cursor-pointer">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <h2 className="mg-cond-72 text-[clamp(2rem,4vw,3.2rem)] leading-[0.95]">{selected.title}</h2>
              <div className="mt-6 space-y-4 text-[16px] text-ink/85 leading-relaxed">
                {selected.body.map((para) => <p key={para}>{para}</p>)}
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
