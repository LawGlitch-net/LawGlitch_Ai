import { parseContent, type ContentKind } from './content-schema';
const files = import.meta.glob('../content/{insights,guides,glossary}/*.md', { query: '?raw', import: 'default', eager: true });
export const content = Object.entries(files).map(([filename, raw]) => {
  const kind = filename.split('/').at(-2) as ContentKind;
  return parseContent(String(raw), kind, filename);
}).filter(entry => !entry.draft).sort((a,b) => b.date.localeCompare(a.date));
export const authors = { 'lawglitch-team': { name: 'LawGlitch Team', bio: 'The team building privacy-first legal AI and on-device browser automation at LawGlitch. Our articles explore product design, legal research workflows, and responsible use of AI.', credentials: '', sameAs: [] as string[] } };
