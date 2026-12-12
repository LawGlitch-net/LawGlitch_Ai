import { createFileRoute } from '@tanstack/react-router';
import { SimplePage } from '@/components/simple-page';
import { simplePages } from '@/config/pages';
import { pageHead, saulSchema } from '@/config/seo';
export const Route = createFileRoute('/saul')({
  head: () => pageHead(simplePages.saul.eyebrow, simplePages.saul.description, '/saul', { schema: [saulSchema] }),
  component: Page,
});
function Page() { return <SimplePage name="saul" />; }
