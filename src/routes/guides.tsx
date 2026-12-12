import { createFileRoute } from '@tanstack/react-router';
import { content } from '@/config/content';
import { pageHead } from '@/config/seo';
import { PageIntro } from '@/components/page';
import { ArticleCard } from '@/components/content/article-card';
export const Route=createFileRoute('/guides')({head:()=>pageHead('Guides — private legal AI in practice','In-depth LawGlitch guides to private legal AI, source verification, browser-side redaction, and human-reviewed workflows for small law firms.','/guides'),component:Page});
function Page(){return <main id="main" className="site-container"><PageIntro eyebrow="The bigger picture" title={<>A considered<br/><em className="serif-highlight">approach.</em></>} description="Long-form guides for a thoughtful, source-led legal AI practice."/><div className="page-body article-grid">{content.filter(entry=>entry.kind==='guides').map(entry=><ArticleCard key={entry.slug} entry={entry}/>)}</div></main>;}
