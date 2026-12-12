import { createFileRoute } from '@tanstack/react-router';
import { content } from '@/config/content';
import { shouldNoindexArchive } from '@/config/archives';
import { pageHead } from '@/config/seo';
import { InsightsList } from '@/components/content/insights-list';
export const Route=createFileRoute('/insights/tag/$tag')({head:({params})=>pageHead(`${params.tag} insights`,'Explore LawGlitch insights on private legal AI, research with citations, and responsible workflows for small law firms.',`/insights/tag/${params.tag}`,{noindex:shouldNoindexArchive(content,{tag:params.tag})}),component:Page});
function Page(){const params=Route.useParams();return <InsightsList search={{tag:params.tag}}/>;}
