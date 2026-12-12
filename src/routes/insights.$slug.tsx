import { createFileRoute, notFound } from '@tanstack/react-router';
import { content } from '@/config/content';
import { ArticlePage, articleHead } from '@/components/content/article-page';
import { pageHead } from '@/config/seo';
export const Route=createFileRoute('/insights/$slug')({loader:({params})=>{const entry=content.find(item=>item.kind==='insights'&&item.slug===params.slug);if(!entry)throw notFound();return entry;},head:({loaderData})=>loaderData?articleHead(loaderData):pageHead('Content unavailable','The requested LawGlitch content is unavailable. Explore our insights, guides, and glossary for practical legal AI research resources.','/insights',{noindex:true}),component:Page});
function Page(){return <ArticlePage entry={Route.useLoaderData()}/>;}
