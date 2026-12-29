const ROW_ONE = [
  { name: 'Shopify', tag: 'Storefronts', bg: '#e2ece4', logo: '/logos/shopify.svg' },
  { name: 'Figma', tag: 'UI / Identity', bg: '#fbe4dc', logo: '/logos/figma.svg' },
  { name: 'React', tag: 'Web Apps', bg: '#e1e7ff', logo: '/logos/react.svg' },
  { name: 'Next.js', tag: 'Fullstack', bg: '#e7e5de', logo: '/logos/nextjs.svg' },
  { name: 'Tailwind CSS', tag: 'Design Systems', bg: '#e1e7ff', logo: '/logos/tailwindcss.svg' },
  { name: 'WordPress', tag: 'CMS Sites', bg: '#e7e5de', logo: '/logos/wordpress.svg' },
  { name: 'Claude', tag: 'Smart Tools', bg: '#fbe4dc', logo: '/logos/claude.svg' },
  { name: 'Antigravity', tag: 'App Builder', bg: '#e1e7ff', logo: '/logos/antigravity.png' },
  { name: 'Gemini', tag: 'Smart Helpers', bg: '#eff7ce', logo: '/logos/gemini.svg' },
  { name: 'Swift', tag: 'macOS Apps', bg: '#fbe4dc', logo: '/logos/swift.svg' },
];

const ROW_TWO = [
  { name: 'n8n', tag: 'Automation', bg: '#fbe4dc', logo: '/logos/n8n.svg' },
  { name: 'Make', tag: 'Workflows', bg: '#e1e7ff', logo: '/logos/make.svg' },
  { name: 'Zapier', tag: 'Integrations', bg: '#fbe4dc', logo: '/logos/zapier.svg' },
  { name: 'Razorpay', tag: 'Payments', bg: '#e1e7ff', logo: '/logos/razorpay.svg' },
  { name: 'Stripe', tag: 'Global Pay', bg: '#e1e7ff', logo: '/logos/stripe.svg' },
  { name: 'WhatsApp', tag: 'Commerce', bg: '#e2ece4', logo: '/logos/whatsapp.svg' },
  { name: 'PostgreSQL', tag: 'ERP Data', bg: '#e1e7ff', logo: '/logos/postgresql.svg' },
  { name: 'Zoho', tag: 'ERP Bridges', bg: '#eff7ce', logo: '/logos/zoho.svg' },
  { name: 'Odoo', tag: 'ERP Modules', bg: '#fbe4dc', logo: '/logos/odoo.svg' },
  { name: 'Meta Ads', tag: 'Campaigns', bg: '#e1e7ff', logo: '/logos/meta.svg' },
  { name: 'Google Ads', tag: 'Growth', bg: '#eff7ce', logo: '/logos/googleads.svg' },
];

function Chip({ item }) {
  return (
    <div
      className="mx-2 flex items-center gap-3.5 px-4 py-2.5 rounded-full border border-ink/18 shrink-0 transition-transform duration-200 hover:-translate-y-0.5"
      style={{ backgroundColor: item.bg }}
    >
      <span className="w-9 h-9 rounded-full bg-white border border-ink/12 flex items-center justify-center p-1.5 shrink-0 shadow-[0_2px_8px_rgba(14,14,14,0.06)]">
        <img
          src={item.logo}
          alt={`${item.name} logo`}
          className="w-full h-full object-contain"
          loading="lazy"
        />
      </span>
      <div className="leading-none pr-1.5">
        <div className="font-display font-bold uppercase text-[14px] text-ink whitespace-nowrap">
          {item.name}
        </div>
        <div className="font-mono text-[9.5px] uppercase tracking-[0.06em] text-mute mt-0.5 whitespace-nowrap">
          {item.tag}
        </div>
      </div>
    </div>
  );
}

export default function TechBanner() {
  return (
    <section className="py-12 border-b border-[var(--line)] bg-paper overflow-hidden">
      <div className="max-w-[1680px] mx-auto px-[var(--gutter)] mb-6 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[12px] uppercase tracking-[0.08em] text-mute">
          02 / Technology &amp; Tools We Use
        </span>
        <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-pink-text">
          Hover any row to pause
        </span>
      </div>
      <div className="mq-wrap space-y-3 overflow-hidden">
        <div className="mq-track">
          {[0, 1].map((d) => (
            <div key={`a-${d}`} className="flex shrink-0">
              {ROW_ONE.map((item) => (
                <Chip key={`a-${d}-${item.name}`} item={item} />
              ))}
            </div>
          ))}
        </div>
        <div className="mq-track-rev">
          {[0, 1].map((d) => (
            <div key={`b-${d}`} className="flex shrink-0">
              {ROW_TWO.map((item) => (
                <Chip key={`b-${d}-${item.name}`} item={item} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
