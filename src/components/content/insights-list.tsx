import { Search } from 'lucide-react';
import { useNavigate, Link } from '@tanstack/react-router';
import { content } from '@/config/content';
import { PageIntro } from '@/components/page';
import { Button } from '@/components/ui/button';
import { ArticleCard } from './article-card';
export type InsightSearch = { q?: string | undefined; category?: string | undefined; tag?: string | undefined };
export const PAGE_SIZE = 6;
export function InsightsList({ search, page=1 }: {search:InsightSearch;page?:number}) {
  const navigate=useNavigate();
  const posts=content.filter(entry=>entry.kind==='insights');
  const categories=['All',...new Set(posts.map(entry=>entry.category))];
  const tags=[...new Set(posts.flatMap(entry=>entry.tags))];
  const filtered=posts.filter(entry=>(!search.q || `${entry.title} ${entry.description} ${entry.tags.join(' ')}`.toLowerCase().includes(search.q.toLowerCase())) && (!search.category || search.category==='All' || entry.category===search.category) && (!search.tag || entry.tags.includes(search.tag)));
  const pages=Math.ceil(filtered.length/PAGE_SIZE);
  const update=(value:InsightSearch)=>navigate({to:'/insights',search:value,replace:true,resetScroll:false});
  return <main id="main" className="site-container"><PageIntro eyebrow="The LawGlitch journal" title={<>An informed<br /><em className="serif-highlight">point of view.</em></>} description="Practical notes on legal research, privacy, and putting AI to work thoughtfully." /><div className="page-body"><div className="filter-toolbar">{categories.map(category=><Button key={category} variant="filter" className={(!search.category&&category==='All')||search.category===category?'selected':''} aria-pressed={(!search.category&&category==='All')||search.category===category} onClick={()=>update({...search,category})}>{category}</Button>)}<label className="search-control"><Search/><input aria-label="Search insights" type="search" placeholder="Search insights…" value={search.q??''} onChange={event=>update({...search,q:event.target.value})}/></label></div><div className="flex flex-wrap gap-4 mb-7">{tags.map(tag=><Button key={tag} variant="ghost" className={`tag-filter ${search.tag===tag?'selected':''}`} aria-pressed={search.tag===tag} onClick={()=>{const next={...search}; if(next.tag===tag) delete next.tag; else next.tag=tag; void update(next);}}>#{tag}</Button>)}</div><div className="article-grid">{filtered.slice((page-1)*PAGE_SIZE,page*PAGE_SIZE).map(entry=><ArticleCard key={entry.slug} entry={entry}/>)}</div>{filtered.length===0 && <div className="empty-results"><p>No insights match this search.</p><Button variant="glass" className="mt-5" onClick={()=>update({})}>Clear filters</Button></div>}{pages>1 && <nav className="flex gap-4 mt-10" aria-label="Pagination">{Array.from({length:pages},(_,i)=>i+1).map(number=>number===1?<Link key={number} to="/insights" search={search} aria-current={page===number?'page':undefined}>{number}</Link>:<Link key={number} to="/insights/page/$page" params={{page:String(number)}} search={search} aria-current={page===number?'page':undefined}>{number}</Link>)}</nav>}<div className="article-cta mt-14"><div><h3>Go a little deeper.</h3><p>The bigger picture behind a private, cited legal AI workflow.</p></div><Link to="/guides/$slug" params={{slug:'private-legal-ai'}} className="text-link">Read the guide ↗</Link></div></div></main>;
}
