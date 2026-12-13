export const SITE_URL = 'https://lawglitch.com';
export const site = {
  name: 'LawGlitch',
  description: 'Private legal AI for small law firms. Browser-side redaction, legal research with citations, and on-device browser automation.',
  saulUrl: 'https://saul.lawglitch.com',
  email: 'info@lawglitch.com',
  contactEmail: 'contact@lawglitch.com',
  supportEmail: 'support@lawglitch.com',
  socials: [] as { label: string; url: string }[],
  alfie: {
    downloadUrl: 'https://github.com/LawGlitch-net/Alfie-download/releases/download/v1.0.1/alfie-chromium-v1.0.1.zip',
    version: '1.0.1',
    licensing: { personal: 'Free for non-commercial personal use', commercialTrialDays: 14 },
    supportedBrowsers: ['Chrome', 'Edge', 'Brave', 'Opera', 'Arc', 'Vivaldi'],
  },
  locales: ['en-IN', 'en-US', 'x-default'],
};
export const absoluteUrl = (path: string) => new URL(path, SITE_URL).href;
export const saulPromptUrl = (_prompt?: string) => site.saulUrl;
export const navigation = [
  { label: 'Products', to: '/products' }, { label: 'Saul', to: '/saul' },
  { label: 'Alfie', to: '/products' }, { label: 'Plans', to: '/plans' }, { label: 'Integrations', to: '/integrations' },
  { label: 'Insights', to: '/insights' }, { label: 'Trust', to: '/trust' }, { label: 'Contact', to: '/contact' },
] as const;
export const footerGroups = [
  { title: 'Products', links: [{ label: 'Saul AI', to: '/saul' }, { label: 'Alfie', to: '/products' }, { label: 'Plans', to: '/plans' }, { label: 'Integrations', to: '/integrations' }, { label: 'Models', to: '/models' }] },
  { title: 'Resources', links: [{ label: 'Insights', to: '/insights' }, { label: 'Guides', to: '/guides' }, { label: 'Glossary', to: '/glossary' }, { label: 'Docs', to: '/docs' }] },
  { title: 'Company', links: [{ label: 'About', to: '/about' }, { label: 'Trust', to: '/trust' }, { label: 'Contact', to: '/contact' }] },
  { title: 'Legal', links: [{ label: 'Privacy', to: '/privacy' }, { label: 'Terms', to: '/terms' }] },
] as const;
