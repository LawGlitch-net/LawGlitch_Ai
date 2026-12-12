import { Link } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { PageIntro, SaulCta } from './page';
import { simplePages } from '@/config/pages';
export function SimplePage({ name }: { name: keyof typeof simplePages }) {
  const page = simplePages[name];
  return <main id="main" className="site-container"><PageIntro eyebrow={page.eyebrow} title={<>{page.title}<br /><em className="serif-highlight">{page.highlight}</em></>} description={page.description} /><div className="page-body"><div className="capabilities">{page.sections.map(section => <section className="capability" key={section.title}><h2 className="text-xl mb-3">{section.title}</h2><p>{section.text}</p></section>)}</div>{name === 'saul' ? <SaulCta /> : <div className="flex flex-wrap gap-8"><Link to="/products" className="text-link">Explore products <ArrowUpRight /></Link><Link to="/guides" className="text-link">Read the guides <ArrowUpRight /></Link><Link to="/contact" className="text-link">Talk to LawGlitch <ArrowUpRight /></Link></div>}</div></main>;
}
