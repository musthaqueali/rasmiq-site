/* Facts about the company and each page in the form search engines read (schema.org JSON-LD). */
import { GUIDES, HOME_FAQ, POS_FAQ } from '../src/data/guides.js';

export const SITE = 'https://rasmiq.com';
const ORG = `${SITE}/#company`;
const faq = (list) => ({ '@type': 'FAQPage', mainEntity: list.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });

export function schema(path, [title, text], { CONTACT, FOUNDER, SERVICES }) {
  const guide = GUIDES.find((g) => g.path === path);
  const graph = [
    {
      '@type': ['Organization', 'ProfessionalService'], '@id': ORG, name: 'RASMIQ', alternateName: 'Rasmiq', url: `${SITE}/`,
      logo: `${SITE}/icon-512.png`, image: `${SITE}/share.png`,
      description: 'Software company working with clients worldwide. Makes RASMIQ POS billing software and builds websites, online stores, apps and AI automation.',
      telephone: CONTACT.phone.replace(/ /g, ''), email: CONTACT.email,
      address: { '@type': 'PostalAddress', addressLocality: 'Vazhakkad', addressRegion: 'Kerala', postalCode: '673640', addressCountry: 'IN' },
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '09:30',
        closes: '18:30',
      },
      areaServed: 'Worldwide',
      founder: { '@type': 'Person', '@id': `${SITE}/#founder`, name: FOUNDER.name, jobTitle: FOUNDER.role, image: SITE + FOUNDER.photo, worksFor: { '@id': ORG }, sameAs: [FOUNDER.linkedin] },
      knowsLanguage: 'en',
      sameAs: [CONTACT.linkedin, CONTACT.instagram],
      makesOffer: SERVICES.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.title, description: s.text, url: `${SITE}/services#${s.id}` } })),
    },
    { '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: 'RASMIQ', alternateName: ['Rasmiq', 'rasmiq.com'], publisher: { '@id': ORG } },
    { '@type': 'WebPage', '@id': `${SITE}${path}#page`, url: SITE + path, name: title, description: text, inLanguage: guide?.lang || 'en', isPartOf: { '@id': `${SITE}/#website` }, about: { '@id': ORG } },
  ];
  if (path === '/pos') {
    graph.push({
      '@type': 'SoftwareApplication', name: 'RASMIQ POS', url: `${SITE}/pos`, description: text,
      applicationCategory: 'BusinessApplication', operatingSystem: 'Web, Windows, macOS, Android, iOS',
      screenshot: `${SITE}/assets/pos-billing.webp`, publisher: { '@id': ORG },
      offers: [['Starter', 7999], ['Pro', 14999], ['Business AI', 27999]].map(([name, price]) => ({
        '@type': 'Offer', name, price, priceCurrency: 'INR', url: `${SITE}/pos#prices`,
        priceSpecification: { '@type': 'UnitPriceSpecification', price, priceCurrency: 'INR', valueAddedTaxIncluded: false, unitText: 'year' },
      })),
    }, faq(POS_FAQ));
  }
  if (path === '/') graph.push(faq(HOME_FAQ));
  if (guide) graph.push(faq(guide.faq));
  const up = path.split('/').slice(1, -1).join('/');
  if (path !== '/') {
    const names = { pos: ['RASMIQ POS', '/pos'], ai: ['AI examples', '/ai'], projects: ['Work', '/works'] };
    const trail = [['RASMIQ', '/'], ...(names[up] ? [names[up]] : []), [guide?.crumb || title.split(' | ')[0], path]];
    graph.push({ '@type': 'BreadcrumbList', itemListElement: trail.map(([name, to], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + to })) });
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}
