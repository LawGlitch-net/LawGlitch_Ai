import { createFileRoute } from '@tanstack/react-router';
import { content } from '@/config/content';
import { shouldNoindexArchive } from '@/config/archives';
import { pageHead } from '@/config/seo';
import { InsightsList } from '@/components/content/insights-list';
export const Route=createFileRoute('/insights/category/$category')({head:({params})=>pageHead(`${params.category} insights`,'Explore LawGlitch insights on private legal AI, research with citations, and responsible workflows for small law firms.',`/insights/category/${params.category}`,{noindex:shouldNoindexArchive(content,{category:params.category})}),component:Page});
function Page(){const params=Route.useParams();return <InsightsList search={{category:params.category}}/>;}
