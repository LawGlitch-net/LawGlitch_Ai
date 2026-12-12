import { createFileRoute } from '@tanstack/react-router';
import { z } from 'zod';
import { pageHead } from '@/config/seo';
import { InsightsList } from '@/components/content/insights-list';
export const insightSearchSchema=z.object({q:z.string().optional(),category:z.string().optional(),tag:z.string().optional()});
export const Route=createFileRoute('/insights/')({validateSearch:(search)=>insightSearchSchema.parse(search),head:()=>pageHead('Insights — legal AI, research & privacy','Practical LawGlitch insights on private legal AI, Indian law research, browser-side redaction, and citations. Explore thoughtful workflows for small law firms.','/insights'),component:Page});
function Page(){const search=Route.useSearch();return <InsightsList search={search}/>;}
