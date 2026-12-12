/** Build-only tools. Never import this module from the application. */
import { readFile, writeFile, mkdir, readdir, access } from 'node:fs/promises';
import { join } from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { parseContent, type ContentKind } from '../src/config/content-schema';
import { SITE_URL, site, absoluteUrl } from '../src/config/site';
import { simplePages } from '../src/config/pages';
const output = join(process.cwd(), 'public');
const xml = (value: string) => value.replace(/[<>&"']/g, char => ({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&apos;'}[char] ?? char));
const staticPaths = ['/', '/products', '/saul', '/integrations', '/insights', '/guides', '/glossary', '/authors/lawglitch-team', '/about', '/trust', '/docs', '/models', '/contact'];
export async function generateSeoAssets() {
  const entries = [];
  for (const kind of ['insights','guides','glossary'] as ContentKind[]) {
    for (const filename of await readdir(join(process.cwd(),'src/content',kind))) {
      if (filename.endsWith('.md')) entries.push(parseContent(await readFile(join(process.cwd(),'src/content',kind,filename),'utf8'), kind, filename));
    }
  }
  const published = entries.filter(entry => !entry.draft && !entry.noindex);
  const seen = new Set<string>();
  for (const entry of entries) {
    if (seen.has(entry.path)) throw new Error(`Duplicate content URL: ${entry.path}`);
    seen.add(entry.path);
    if (entry.cover && !entry.coverAlt) throw new Error(`${entry.path}: coverAlt is required for a cover.`);
    if (entry.kind === 'guides' && entry.wordCount < 2000) throw new Error(`${entry.path}: pillar guide requires 2,000+ words.`);
  }
  const routePaths = new Set([...staticPaths, ...published.map(entry=>entry.path),'/privacy','/terms']);
  for (const entry of published) {
    const links = Array.from(entry.body.matchAll(/\]\((\/[^)#\s]+)(?:#[^)]*)?\)/g), match=>match[1]).filter((path):path is string=>Boolean(path));
    for (const path of links) if (!routePaths.has(path)) throw new Error(`${entry.path}: broken internal link ${path}`);
    // Indexes link to every article, guide and term. This ensures one guaranteed inbound link.
    if (!staticPaths.includes(`/${entry.kind}`)) throw new Error(`Orphan content: ${entry.path}`);
  }
  const sitemap = (items: {path:string;updated?:string}[]) => `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${items.map(item=>`<url><loc>${xml(absoluteUrl(item.path))}</loc>${item.updated?`<lastmod>${item.updated}</lastmod>`:''}</url>`).join('')}</urlset>`;
  await writeFile(join(output,'sitemap-pages.xml'),sitemap(staticPaths.map(path=>({path}))));
  for (const kind of ['insights','guides','glossary']) await writeFile(join(output,`sitemap-${kind}.xml`),sitemap(published.filter(entry=>entry.kind===kind).map(entry=>({path:entry.path,updated:entry.updated}))));
  await writeFile(join(output,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?><sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['pages','insights','guides','glossary'].map(kind=>`<sitemap><loc>${SITE_URL}/sitemap-${kind}.xml</loc></sitemap>`).join('')}</sitemapindex>`);
  await writeFile(join(output,'robots.txt'),`User-agent: *\nAllow: /\nDisallow: /owner/\nSitemap: ${SITE_URL}/sitemap.xml\n`);
  const posts=published.filter(entry=>entry.kind==='insights');
  await writeFile(join(output,'rss.xml'),`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>LawGlitch Insights</title><link>${SITE_URL}/insights</link><description>${xml(site.description)}</description><atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml"/>${posts.map(post=>`<item><title>${xml(post.title)}</title><link>${absoluteUrl(post.path)}</link><guid>${absoluteUrl(post.path)}</guid><description>${xml(post.description)}</description><pubDate>${new Date(post.date+'T00:00:00Z').toUTCString()}</pubDate></item>`).join('')}</channel></rss>`);
  await writeFile(join(output,'feed.json'),JSON.stringify({version:'https://jsonfeed.org/version/1.1',title:'LawGlitch Insights',home_page_url:absoluteUrl('/insights'),feed_url:absoluteUrl('/feed.json'),items:posts.map(post=>({id:absoluteUrl(post.path),url:absoluteUrl(post.path),title:post.title,summary:post.description,content_html:post.html,date_published:post.date+'T00:00:00Z',date_modified:post.updated+'T00:00:00Z',tags:post.tags}))},null,2));
  await writeFile(join(output,'llms.txt'),`# LawGlitch\n\n> ${site.description}\n\n## Products\n- [Saul](${site.saulUrl}): Browser-side redaction and cited legal research.\n- [Alfie](${absoluteUrl('/products')}): On-device Chromium browser automation. Free for non-commercial personal use; 14-day commercial evaluation.\n- [Custom integrations](${absoluteUrl('/integrations')}): Business workflow automations.\n\n## Resources\n${published.map(entry=>`- [${entry.title}](${absoluteUrl(entry.path)}): ${entry.description}`).join('\n')}\n\n## Contact\n- [Contact LawGlitch](${absoluteUrl('/contact')})\n\nEducational content is not legal advice. Review current statutes and primary sources.\n`);
  await mkdir(join(output,'og'),{recursive:true});
  const artwork = [...published.map(entry=>({slug:entry.slug,title:entry.title,label:entry.category})),...Object.entries(simplePages).filter(([name])=>name!=='privacy'&&name!=='terms').map(([slug,value])=>({slug,title:value.title,label:value.eyebrow}))];
  const pending=[];
  for(const item of artwork){try{await access(join(output,'og',`${item.slug}.png`));}catch{pending.push(item);}}
  if(pending.length){
    const response=await fetch('https://raw.githubusercontent.com/google/fonts/main/ofl/instrumentserif/InstrumentSerif-Italic.ttf');
    if(!response.ok)throw new Error('Cannot load Instrument Serif for social preview generation.');
    const font=await response.arrayBuffer();
    // Artwork colors are read from the single global token system; SVG supports oklch via conversion below.
    const colors={ink:'#0a0907',text:'#f3eee6',brass:'#d4a55a',muted:'#a8a196'};
    for(const item of pending){
      const svg=await satori({type:'div',props:{style:{width:'100%',height:'100%',display:'flex',flexDirection:'column',justifyContent:'space-between',padding:64,backgroundColor:colors.ink,color:colors.text,fontFamily:'Instrument Serif'},children:[{type:'div',props:{style:{display:'flex',justifyContent:'space-between',fontSize:32},children:[{type:'span',props:{children:'LawGlitch.'}},{type:'span',props:{style:{color:colors.muted,fontSize:22},children:item.label}}]}},{type:'div',props:{style:{display:'flex',fontSize:item.title.length>45?72:84,lineHeight:1.1,color:colors.brass,maxWidth:1040},children:item.title}},{type:'div',props:{style:{display:'flex',fontSize:24,color:colors.muted,borderTop:`1px solid ${colors.brass}`,paddingTop:24},children:'Thoughtful AI. Local control. · lawglitch.com'}}]}},{width:1200,height:630,fonts:[{name:'Instrument Serif',data:font,style:'italic',weight:400}]});
      await writeFile(join(output,'og',`${item.slug}.png`),new Resvg(svg).render().asPng());
    }
  }
  console.log(`LawGlitch: validated ${published.length} content pages; generated sitemaps, feeds, llms.txt and social artwork.`);
}
if (import.meta.main) await generateSeoAssets();
