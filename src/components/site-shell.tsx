import { Link, useLocation } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X, Scale, ShieldCheck } from 'lucide-react';
import { Button } from './ui/button';
import { footerGroups, navigation, site } from '@/config/site';
export function Wordmark() {
  return <Link to="/" className="wordmark" aria-label="LawGlitch home"><Scale className="brand-icon" strokeWidth={1.4} /><span>LawGlitch<span className="text-primary">.</span></span></Link>;
}
export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { const onScroll = () => setScrolled(window.scrollY > 20); onScroll(); window.addEventListener('scroll', onScroll, { passive: true }); return () => window.removeEventListener('scroll', onScroll); }, []);
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => { const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false); }; window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey); }, []);
  return <header className={`site-header ${scrolled ? 'scrolled' : ''}`}><div className="site-container header-inner"><Wordmark /><nav aria-label="Main navigation" className="desktop-nav">{navigation.map(item => <Link key={item.label} to={item.to} className={`nav-link ${pathname === item.to ? 'active' : ''}`}>{item.label}</Link>)}</nav><div className="header-right"><Button asChild variant="brass" className="header-cta"><a href={site.saulUrl}>Try Saul AI <ArrowUpRight /></a></Button><Button variant="ghost" size="icon" className="mobile-trigger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button></div></div>{open && <nav id="mobile-navigation" className="mobile-menu" aria-label="Mobile navigation">{navigation.map(item => <Link key={item.label} to={item.to} className="nav-link">{item.label}</Link>)}</nav>}</header>;
}
export function SiteFooter() {
  return <footer className="site-footer"><div className="site-container"><div className="footer-grid"><div className="footer-brand"><Wordmark /><p>Thoughtful AI. Local control.<br />Built for the work that matters.</p>{site.socials.map(social => <a key={social.label} href={social.url}>{social.label}</a>)}</div>{footerGroups.map(group => <div className="footer-column" key={group.title}><h3>{group.title}</h3>{group.links.map(link => <Link key={link.label} to={link.to}>{link.label}</Link>)}</div>)}</div><div className="footer-bottom"><span>© {new Date().getUTCFullYear()} LawGlitch · lawglitch.com</span><span><ShieldCheck /> Privacy is the starting point.</span></div></div></footer>;
}
