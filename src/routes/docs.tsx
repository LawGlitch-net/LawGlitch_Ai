import { createFileRoute } from '@tanstack/react-router';
import { SimplePage } from '@/components/simple-page';
import { simplePages } from '@/config/pages';
import { pageHead } from '@/config/seo';
export const Route = createFileRoute('/docs')({
  head: () => pageHead(simplePages.docs.eyebrow, simplePages.docs.description, '/docs'),
  component: Page,
});
function Page() { return <SimplePage name="docs" />; }
