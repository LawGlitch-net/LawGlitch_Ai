import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { SimplePage } from '@/components/simple-page';
import { simplePages } from '@/config/pages';
import { pageHead } from '@/config/seo';

export const Route = createFileRoute('/trust')({
  head: () => pageHead(simplePages.trust.eyebrow, simplePages.trust.description, '/trust'),
  component: Page,
});

function Page() {
  return (
    <>
      <SimplePage name="trust" />
      <div className="site-container pb-16">
        <Link to="/terms" className="text-link">
          Read full Terms and Conditions <ArrowUpRight />
        </Link>
      </div>
    </>
  );
}
