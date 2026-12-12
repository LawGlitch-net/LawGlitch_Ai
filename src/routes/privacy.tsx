import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { SimplePage } from '@/components/simple-page';
import { simplePages } from '@/config/pages';
import { pageHead } from '@/config/seo';

export const Route = createFileRoute('/privacy')({
  head: () =>
    pageHead(simplePages.privacy.eyebrow, simplePages.privacy.description, '/privacy', {
      noindex: true,
    }),
  component: Page,
});

function Page() {
  return (
    <>
      <SimplePage name="privacy" />
      <div className="site-container pb-16">
        <Link to="/terms" className="text-link">
          Read full Terms and Conditions <ArrowUpRight />
        </Link>
      </div>
    </>
  );
}
