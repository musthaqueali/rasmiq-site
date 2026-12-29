import { Link } from 'react-router-dom';
import { RasmiqWordmark } from './GremlinMarks';
import { SERVICES } from '../data/services';
import { SOCIAL_LINKS } from '../data/social';

export default function Footer() {
  return (
    <footer className="bg-ink text-paper pt-16 pb-8 overflow-hidden">
      <div className="max-w-[1680px] mx-auto px-[var(--gutter)]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[var(--line-dark)]">
          <div className="md:col-span-5">
            <Link to="/" aria-label="RASMIQ Home" className="inline-flex">
              <RasmiqWordmark light sizeClass="text-[44px]" dotClass="w-[8px] h-[8px]" />
            </Link>
            <p className="text-[15px] text-mute-dark mt-5 max-w-[380px] leading-relaxed">
              Simple billing software for retail shops (RASMIQ POS), plus websites, online stores, custom systems, and smooth business workflows.
            </p>
            <div className="mt-5 font-mono text-[11px] uppercase tracking-[0.08em] text-yellow">
              Worldwide Service · Direct Founder Access
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-mute-dark mb-4">
              Pages
            </h3>
            <ul className="space-y-2.5 text-[14.5px]">
              <li><Link to="/" className="hover:text-pink-hover transition-colors">Home</Link></li>
              <li><Link to="/pos" className="hover:text-yellow transition-colors font-semibold">RASMIQ POS</Link></li>
              <li><Link to="/services" className="hover:text-cyan transition-colors">All 18 Services</Link></li>
              <li><Link to="/works" className="hover:text-yellow transition-colors">Portfolio</Link></li>
              <li><Link to="/industries" className="hover:text-cyan transition-colors">Industries</Link></li>
              <li><Link to="/about" className="hover:text-pink-hover transition-colors">About</Link></li>
              <li><Link to="/blog" className="hover:text-yellow transition-colors">Insights</Link></li>
              <li><Link to="/career" className="hover:text-cyan transition-colors">Careers</Link></li>
              <li><Link to="/contact" className="hover:text-pink-hover transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-mute-dark mb-4">
              Talk to Rasmiq
            </h3>
            <div className="space-y-2.5 text-[15px]">
              <p className="text-mute-dark">100% Remote · Worldwide Service (IST Base)</p>
              <p>
                <a href="tel:+917012318459" className="font-semibold text-paper hover:text-yellow transition-colors">
                  +91 7012318459
                </a>
              </p>
              <p>
                <a href="mailto:support@rasmiq.com" className="text-paper hover:text-cyan transition-colors break-all">
                  support@rasmiq.com
                </a>
              </p>
              <div className="pt-2 flex flex-wrap gap-2">
                <a
                  href={SOCIAL_LINKS.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center px-4 py-2 rounded-full border border-[var(--line-dark)] font-mono text-[11px] uppercase tracking-[0.06em] hover:border-yellow hover:text-yellow transition-colors"
                >
                  WhatsApp ↗
                </a>
                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center px-4 py-2 rounded-full border border-[var(--line-dark)] font-mono text-[11px] uppercase tracking-[0.06em] hover:border-cyan hover:text-cyan transition-colors"
                >
                  LinkedIn ↗
                </a>
                <a
                  href={SOCIAL_LINKS.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center px-4 py-2 rounded-full border border-[var(--line-dark)] font-mono text-[11px] uppercase tracking-[0.06em] hover:border-pink hover:text-pink-hover transition-colors"
                >
                  Instagram ↗
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Service Tags Strip */}
        <div className="py-7 border-b border-[var(--line-dark)] flex flex-wrap items-center gap-2">
          <Link
            to="/services"
            className="font-mono text-[11px] uppercase tracking-[0.1em] text-yellow mr-2 hover:underline"
          >
            All {SERVICES.length} services →
          </Link>
          {SERVICES.slice(0, 12).map((s) => (
            <Link
              key={s.slug}
              to={`/services/${s.slug}`}
              className="px-3.5 py-1.5 rounded-full border border-[var(--line-dark)] text-[12.5px] text-paper/90 hover:border-pink hover:text-pink-hover transition-colors whitespace-nowrap"
            >
              {s.title}
            </Link>
          ))}
        </div>

        {/* Edge-to-edge giant ultra-condensed wordmark (Official RASMIQ. logo!) */}
        <div className="py-6 sm:py-8 overflow-hidden select-none" aria-hidden="true">
          <div className="inline-flex items-end gap-[0.025em] leading-[0.8]">
            <span className="mg-cond-62 text-[clamp(4.4rem,21vw,19rem)] text-paper leading-[0.8]">
              RASMIQ
            </span>
            <span
              className="inline-block bg-pink shrink-0"
              style={{ width: 'clamp(12px, 3.2vw, 48px)', height: 'clamp(12px, 3.2vw, 48px)', marginBottom: '0.18em' }}
            />
          </div>
        </div>

        <div className="pt-5 pr-16 border-t border-[var(--line-dark)] flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-mute-dark">
          <span>© 2026 Rasmiq. All rights reserved.</span>
          <span>
            Rasm (Design) · Rasmi (Built to Standard) ·{' '}
            <a
              href="http://www.anke-art.de"
              target="_blank"
              rel="noreferrer"
              className="hover:text-paper transition-colors"
            >
              Parry Hotter font: anke-art.de
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
