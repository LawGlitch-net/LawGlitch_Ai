import { createFileRoute } from '@tanstack/react-router';
import { SimplePage } from '@/components/simple-page';
import { simplePages } from '@/config/pages';
import { pageHead } from '@/config/seo';
export const Route = createFileRoute('/privacy')({
  head: () => pageHead(simplePages.privacy.eyebrow, simplePages.privacy.description, '/privacy', { noindex: true }),
  component: Page,
});
function Page() { return <SimplePage name="privacy" />; }
