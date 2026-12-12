import { createFileRoute } from '@tanstack/react-router';
import { SimplePage } from '@/components/simple-page';
import { simplePages } from '@/config/pages';
import { pageHead } from '@/config/seo';
export const Route = createFileRoute('/about')({
  head: () => pageHead(simplePages.about.eyebrow, simplePages.about.description, '/about'),
  component: Page,
});
function Page() { return <SimplePage name="about" />; }
