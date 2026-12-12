import { createFileRoute } from '@tanstack/react-router';
import { SimplePage } from '@/components/simple-page';
import { simplePages } from '@/config/pages';
import { pageHead } from '@/config/seo';
export const Route = createFileRoute('/models')({
  head: () => pageHead(simplePages.models.eyebrow, simplePages.models.description, '/models'),
  component: Page,
});
function Page() { return <SimplePage name="models" />; }
