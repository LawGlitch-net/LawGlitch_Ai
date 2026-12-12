import { createFileRoute, notFound } from '@tanstack/react-router';
import { authors, content } from '@/config/content';
import { pageHead } from '@/config/seo';
import { absoluteUrl } from '@/config/site';
import { PageIntro } from '@/components/page';
import { ArticleCard } from '@/components/content/article-card';
export const Route=createFileRoute('/authors/$id')({loader:({params})=>{if(params.id!=='lawglitch-team')throw notFound();return authors['lawglitch-team'];},head:({loaderData,params})=>pageHead(loaderData?.name??'Author unavailable',loaderData?.bio??'Explore the LawGlitch authors and their articles on private legal AI and responsible research.',`/authors/${params.id}`,{noindex:!loaderData,schema:loaderData?[{'@type':'ProfilePage',mainEntity:{'@type':'Person',name:loaderData.name,description:loaderData.bio,url:absoluteUrl(`/authors/${params.id}`)}}]:[]}),component:Page});
function Page(){const author=Route.useLoaderData();return <main id="main" className="site-container"><PageIntro eyebrow="Behind the journal" title={author.name} description={author.bio}/><div className="article-grid page-body">{content.filter(e=>e.author==='lawglitch-team'&&e.kind!=='glossary').map(e=><ArticleCard key={e.slug} entry={e}/>)}</div></main>;}
