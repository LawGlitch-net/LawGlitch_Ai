import { createFileRoute } from '@tanstack/react-router';
import { SimplePage } from '@/components/simple-page';
import { simplePages } from '@/config/pages';
import { pageHead } from '@/config/seo';
export const Route = createFileRoute('/terms')({
  head: () => pageHead(simplePages.terms.eyebrow, simplePages.terms.description, '/terms', { noindex: true }),
  component: Page,
});
function Page() { return <SimplePage name="terms" />; }
