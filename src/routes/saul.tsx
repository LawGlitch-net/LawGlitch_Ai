import { createFileRoute } from '@tanstack/react-router';
import { SimplePage } from '@/components/simple-page';
import { simplePages } from '@/config/pages';
import { pageHead, saulSchema } from '@/config/seo';

export const Route = createFileRoute('/saul')({
  head: () =>
    pageHead(simplePages.saul.eyebrow, simplePages.saul.description, '/saul', {
      schema: [saulSchema],
    }),
  component: Page,
});

function Page() {
  const youtubeEmbedUrl =
    'https://www.youtube.com/embed/Ai0KYdftAuA?autoplay=1&mute=1&controls=0&loop=1&playlist=Ai0KYdftAuA&playsinline=1&modestbranding=1&rel=0&iv_load_policy=3&disablekb=1';

  return (
    <>
      <SimplePage name="saul" />
      <div className="site-container pb-16">
        <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-lg">
          <div className="aspect-video w-full">
            <iframe
              className="h-full w-full"
              src={youtubeEmbedUrl}
              title="Saul Goodbot AI demo"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </>
  );
}
