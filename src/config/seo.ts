import { absoluteUrl, site, SITE_URL } from './site';
export function pageHead(title: string, description: string, path: string, options: { type?: string; noindex?: boolean; schema?: Record<string, unknown>[] } = {}) {
  const fullTitle = `${title} | LawGlitch`;
  return {
    meta: [
      { title: fullTitle }, { name: 'description', content: description },
      { property: 'og:title', content: fullTitle }, { property: 'og:description', content: description },
      { property: 'og:type', content: options.type ?? 'website' }, { property: 'og:url', content: absoluteUrl(path) },
      { property: 'og:site_name', content: site.name }, { property: 'og:locale', content: 'en_IN' },
      { property: 'og:locale:alternate', content: 'en_US' }, { name: 'twitter:card', content: 'summary_large_image' },
      ...(options.noindex ? [{ name: 'robots', content: 'noindex,follow' }] : []),
    ],
    links: [{ rel: 'canonical', href: absoluteUrl(path) }],
    scripts: (options.schema ?? []).map(schema => ({ type: 'application/ld+json', children: JSON.stringify({ '@context': 'https://schema.org', ...schema }) })),
  };
}
export const organization = { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: site.name, url: SITE_URL, description: site.description, ...(site.socials.length ? { sameAs: site.socials.map(s => s.url) } : {}), ...(site.email ? { email: site.email } : {}) };
export const website = { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, name: site.name, url: SITE_URL, potentialAction: { '@type': 'SearchAction', target: `${SITE_URL}/insights?q={search_term_string}`, 'query-input': 'required name=search_term_string' } };
export const saulSchema = { '@type': 'SoftwareApplication', name: 'Saul', applicationCategory: 'WebApplication', operatingSystem: 'Web browser', url: site.saulUrl, description: 'Legal AI with browser-side redaction and cited legal research.' };
export const alfieSchema = { '@type': 'SoftwareApplication', name: 'Alfie', applicationCategory: 'BrowserApplication', operatingSystem: site.alfie.supportedBrowsers.join(', '), url: absoluteUrl('/products'), softwareVersion: site.alfie.version, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, ...(site.alfie.downloadUrl ? { downloadUrl: site.alfie.downloadUrl } : {}) };
