import { createFileRoute } from '@tanstack/react-router';
import { SimplePage } from '@/components/simple-page';
import { simplePages } from '@/config/pages';
import { pageHead } from '@/config/seo';
export const Route = createFileRoute('/trust')({
  head: () => pageHead(simplePages.trust.eyebrow, simplePages.trust.description, '/trust'),
  component: Page,
});
function Page() { return <SimplePage name="trust" />; }
