import type { ContentEntry } from './content-schema';
export function shouldNoindexArchive(entries: readonly Pick<ContentEntry, 'tags' | 'category' | 'kind'>[], filter: {tag?:string;category?:string}) {
  const count=entries.filter(entry=>entry.kind==='insights'&&(!filter.tag||entry.tags.includes(filter.tag))&&(!filter.category||entry.category.toLowerCase()===filter.category.toLowerCase())).length;
  return count<3;
}
