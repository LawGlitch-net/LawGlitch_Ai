import { createFileRoute, notFound } from '@tanstack/react-router';
import { z } from 'zod';
import { content } from '@/config/content';
import { pageHead } from '@/config/seo';
import { InsightsList, PAGE_SIZE } from '@/components/content/insights-list';
export const Route=createFileRoute('/insights/page/$page')({validateSearch:search=>z.object({q:z.string().optional(),category:z.string().optional(),tag:z.string().optional()}).parse(search),loader:({params})=>{const page=Number(params.page);if(!Number.isInteger(page)||page<2||page>Math.ceil(content.filter(e=>e.kind==='insights').length/PAGE_SIZE))throw notFound();return {page};},head:({params})=>pageHead(`Insights — page ${params.page}`,'More LawGlitch insights on private legal AI, research with citations, and responsible browser automation. Continue exploring practical articles for your firm.',`/insights/page/${params.page}`),component:Page});
function Page(){const {page}=Route.useLoaderData();return <InsightsList page={page} search={Route.useSearch()}/>;}
