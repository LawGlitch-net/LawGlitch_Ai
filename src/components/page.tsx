import { Plus, ArrowUpRight } from 'lucide-react';
import { Button } from './ui/button';
import { site } from '@/config/site';
import type { ReactNode } from 'react';
export function Eyebrow({ children }: { children: ReactNode }) { return <div className="eyebrow"><span className="eyebrow-line" />{children}</div>; }
export function PageIntro({ eyebrow, title, description }: { eyebrow: string; title: ReactNode; description: string }) { return <div className="page-intro"><Eyebrow>{eyebrow}</Eyebrow><h1 className="page-title">{title}</h1><p className="page-lead">{description}</p></div>; }
export function Faq({ items }: { items: readonly { q: string; a: string }[] }) { return <div className="faq-list">{items.map(item => <details key={item.q}><summary>{item.q}<Plus strokeWidth={1.4} /></summary><p>{item.a}</p></details>)}</div>; }
export function SaulCta() { return <div className="article-cta"><div><h3>A clearer starting point.</h3><p>Bring your next legal question to Saul.</p></div><Button asChild variant="brass"><a href={site.saulUrl}>Try Saul AI <ArrowUpRight /></a></Button></div>; }
