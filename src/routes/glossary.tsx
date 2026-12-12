import { createFileRoute } from '@tanstack/react-router';
import { Link } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { content } from '@/config/content';
import { pageHead } from '@/config/seo';
import { PageIntro } from '@/components/page';
export const Route=createFileRoute('/glossary')({head:()=>pageHead('Glossary — legal & AI terms','Clear definitions of legal and AI terms, including anticipatory bail, BNSS Section 482, and data redaction. A LawGlitch starting point for deeper research.','/glossary'),component:Page});
function Page(){const terms=content.filter(e=>e.kind==='glossary').sort((a,b)=>a.title.localeCompare(b.title));const letters=[...new Set(terms.map(e=>e.title[0]))];return <main id="main" className="site-container"><PageIntro eyebrow="A shared vocabulary" title={<>A little more<br/><em className="serif-highlight">clarity.</em></>} description="Concise definitions. Useful context. A starting point, not a substitute for primary sources."/><nav className="flex gap-6" aria-label="Glossary letters">{letters.map(letter=><a key={letter} href={`#letter-${letter}`} className="text-primary">{letter}</a>)}</nav><div className="page-body">{letters.map(letter=><section key={letter} id={`letter-${letter}`}><h2 className="glossary-letter">{letter}</h2>{terms.filter(e=>e.title.startsWith(letter??'')).map(entry=><Link key={entry.slug} to="/glossary/$term" params={{term:entry.slug}} className="glossary-term"><div><h3>{entry.title}</h3><p>{entry.description}</p></div><ArrowUpRight strokeWidth={1.4}/></Link>)}</section>)}</div></main>;}
