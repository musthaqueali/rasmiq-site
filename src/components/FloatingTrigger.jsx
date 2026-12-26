import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Phone, Mail, MessageCircle, X, ArrowRight } from 'lucide-react';

export default function FloatingTrigger() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  if (pathname === '/contact') return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2.5">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.94 }}
            transition={{ duration: 0.2 }}
            className="w-[276px] rounded-2xl bg-ink text-paper border border-[var(--line-dark)] p-4 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-yellow">
                Worldwide Direct
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close contact menu"
                className="text-mute-dark hover:text-paper cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-[12.5px] text-mute-dark mb-3.5">
              Reach out directly for a quote, store audit, or workflow plan.
            </p>
            <div className="space-y-2">
              <a
                href="tel:+917012318459"
                className="flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-pink text-white font-semibold text-[13px] hover:bg-pink-hover"
              >
                <Phone className="w-3.5 h-3.5" /> +91 7012318459
              </a>
              <a
                href="https://wa.me/917012318459"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between px-3.5 py-2.5 rounded-full bg-[#25D366] text-ink font-semibold text-[13px]"
              >
                <span className="inline-flex items-center gap-2">
                  <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="mailto:musthaqueali42@gmail.com"
                className="flex items-center gap-2 px-3.5 py-2.5 rounded-full border border-[var(--line-dark)] text-[12px] text-paper hover:border-cyan"
              >
                <Mail className="w-3.5 h-3.5 text-cyan shrink-0" />
                <span className="truncate">musthaqueali42@gmail.com</span>
              </a>
              <Link
                to="/contact"
                className="block text-center font-mono text-[10.5px] uppercase tracking-[0.08em] text-mute-dark hover:text-yellow pt-1"
              >
                Get a quote form →
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close quick contact' : 'Open quick contact'}
        className="w-13 h-13 rounded-full bg-pink text-white shadow-[0_10px_28px_-4px_rgba(255,79,31,0.5)] flex items-center justify-center hover:bg-pink-hover transition-colors cursor-pointer"
      >
        {open ? <X className="w-5 h-5" /> : <Phone className="w-5 h-5" />}
      </button>
    </div>
  );
}
