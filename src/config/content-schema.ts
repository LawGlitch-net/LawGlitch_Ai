import { z } from 'zod';
import { parse } from 'yaml';
import { marked, Renderer } from 'marked';
export const contentSchema = z.object({
  title: z.string().min(1).max(60), metaTitle: z.string().max(60).optional(),
  description: z.string().min(140).max(160), slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  primaryKeyword: z.string().min(1), secondaryKeywords: z.array(z.string()).min(2).max(4),
  cluster: z.string().min(1), date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), updated: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  author: z.string().min(1), reviewedBy: z.string().optional(), jurisdiction: z.enum(['IN', 'US', 'global']),
  tags: z.array(z.string()), category: z.string(), cover: z.string().optional(), coverAlt: z.string().optional(),
  canonical: z.string().optional(), noindex: z.boolean().default(false), draft: z.boolean().default(false),
  faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
  howTo: z.array(z.object({ name: z.string(), text: z.string() })).default([]),
  sources: z.array(z.object({ title: z.string(), url: z.string().url() })).min(1),
}).strict().refine(item => item.updated >= item.date, { message: 'updated cannot precede date' });
export type ContentKind = 'insights' | 'guides' | 'glossary';
export const headingId = (text: string) => text.toLowerCase().replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-');
export function parseContent(raw: string, kind: ContentKind, filename: string) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match?.[1] || !match[2]) throw new Error(`${filename}: Markdown needs YAML front matter and a body.`);
  const result = contentSchema.safeParse(parse(match[1]));
  if (!result.success) throw new Error(`${filename}: ${result.error.issues.map(issue => `${issue.path.join('.')}: ${issue.message}`).join('; ')}`);
  const data = result.data;
  const body = match[2];
  const headings: { title: string; id: string }[] = [];
  const renderer = new Renderer();
  renderer.heading = function({ tokens, depth }) { const title = this.parser.parseInline(tokens); const id = headingId(title); if (depth === 2) headings.push({ title, id }); return `<h${depth} id="${id}">${title}</h${depth}>`; };
  const html = marked.parse(body, { renderer, async: false });
  const wordCount = body.split(/\s+/).filter(Boolean).length;
  return { ...data, kind, body, html, headings, wordCount, readingTime: Math.max(1, Math.ceil(wordCount / 220)), path: `/${kind}/${data.slug}` };
}
export type ContentEntry = ReturnType<typeof parseContent>;
export function editorWarnings(entry: ContentEntry) {
  const keyword = entry.primaryKeyword.toLowerCase();
  const warnings = [];
  if (!entry.title.toLowerCase().includes(keyword)) warnings.push('Primary keyword is absent from the title/H1.');
  if (!entry.description.toLowerCase().includes(keyword)) warnings.push('Primary keyword is absent from the description.');
  if (!entry.body.split(/\s+/).slice(0,100).join(' ').toLowerCase().includes(keyword)) warnings.push('Primary keyword is absent from the first 100 words.');
  if (!entry.slug.includes(keyword.replace(/\s+/g, '-'))) warnings.push('Primary keyword is absent from the slug.');
  if ((entry.body.match(/\]\(\//g) ?? []).length < 3) warnings.push('Add at least three internal links: guide, product, related content.');
  if (entry.kind === 'guides' && entry.wordCount < 2000) warnings.push('Pillar guides should contain at least 2,000 words.');
  return warnings;
}
