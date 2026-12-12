import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowUpRight, ShieldCheck, Keyboard, Mic, Cpu, BookOpen, Lock, FileCheck2, Sparkles } from 'lucide-react';
import { PageIntro, Eyebrow, Faq } from '@/components/page';
import { Button } from '@/components/ui/button';
import { AlfieInstallDemoSlot } from '@/components/slots/alfie-install-demo-slot';
import { alfieFaq } from '@/config/pages';
import { pageHead, alfieSchema } from '@/config/seo';
import { site } from '@/config/site';

export const Route = createFileRoute('/products')({
  head: () =>
    pageHead(
      'Products — Alfie & Saul Goodbot AI',
      'Turn plain-language instructions into browser actions with Alfie, and research with browser-side redaction and citations using Saul Goodbot AI.',
      '/products',
      { schema: [alfieSchema] },
    ),
  component: Products,
});

function Products() {
  const youtubeEmbedUrl =
    'https://www.youtube.com/embed/Ai0KYdftAuA?autoplay=1&mute=1&controls=0&loop=1&playlist=Ai0KYdftAuA&playsinline=1&modestbranding=1&rel=0&iv_load_policy=3&disablekb=1';

  return (
    <main id="main">
      <div className="site-container">
        <PageIntro
          eyebrow="Alfie · Browser automation"
          title={
            <>
              Your browser.
              <br />
              <em className="serif-highlight">A little more capable.</em>
            </>
          }
          description="Turn plain-language instructions into step-by-step browser actions. On-device execution. Complete local control. Meet Alfie."
        />
        <AlfieInstallDemoSlot />
        <p className="legal-note">
          Free for non-commercial personal use · 14-day commercial evaluation.{' '}
          <Link to="/contact" className="text-primary">
            Enquire about a commercial licence.
          </Link>
        </p>
        <div className="legal-note">
          Local browser execution does not replace a review of extension permissions or any connected services.
        </div>

        {/* Alfie YouTube Demo */}
        <div className="mx-auto my-12 max-w-4xl overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-lg">
          <div className="aspect-video w-full">
            <iframe
              className="h-full w-full"
              src={youtubeEmbedUrl}
              title="Alfie browser automation demo"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </div>

      <section className="section-band mt-20">
        <div className="site-container">
          <Eyebrow>Key capabilities</Eyebrow>
          <h2 className="section-heading mb-12">
            Less clicking. More <em className="serif-highlight">doing.</em>
          </h2>
          <div className="capabilities">
            {[
              {
                Icon: Cpu,
                title: '100% on-device execution',
                text: 'Browser actions run on your device, under your local control.',
              },
              {
                Icon: ShieldCheck,
                title: 'Ask-First safety gate',
                text: 'A deliberate confirmation boundary for your browser workflow.',
              },
              {
                Icon: Keyboard,
                title: 'Keyboard-first navigation',
                text: 'Alt+Shift+M keeps the workflow close at hand.',
              },
              {
                Icon: Mic,
                title: 'On-device voice input',
                text: 'Alt+Shift+S lets you give instructions with your voice.',
              },
            ].map(({ Icon, title, text }) => (
              <article className="capability" key={title}>
                <Icon strokeWidth={1.4} />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <h3 className="mt-14 text-lg">Supported Chromium environments</h3>
          <div className="supported-row">
            {site.alfie.supportedBrowsers.map((browser) => (
              <span key={browser}>{browser}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Saul Section */}
      <section className="section-band">
        <div className="site-container">
          <Eyebrow>Saul Goodbot AI · Legal Research</Eyebrow>
          <h2 className="section-heading">
            Legal research, meet <em className="serif-highlight">Saul.</em>
          </h2>
          <p className="page-lead mt-5 max-w-2xl">
            Your private legal research and drafting partner. Sensitive client details are redacted in your
            browser before anything leaves your device—and every factual claim is backed by verifiable
            citations.
          </p>

          <div className="capabilities mt-10">
            {[
              {
                Icon: Lock,
                title: 'Browser-side PII redaction',
                text: 'Names, case numbers, and confidential identifiers are masked locally before any prompt is sent.',
              },
              {
                Icon: BookOpen,
                title: 'Citations on every fact',
                text: 'Every legal proposition links directly to primary statutes, BNSS/BNS provisions, and case law.',
              },
              {
                Icon: FileCheck2,
                title: 'Structured legal drafting',
                text: 'Draft bail applications, notices, and research memos with consistent legal formatting.',
              },
              {
                Icon: Sparkles,
                title: 'Multi-model flexibility',
                text: 'Works seamlessly with OpenAI, Anthropic, Gemini, and local models.',
              },
            ].map(({ Icon, title, text }) => (
              <article className="capability" key={title}>
                <Icon strokeWidth={1.4} />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>

          {/* Saul YouTube Demo */}
          <div className="mx-auto my-12 max-w-4xl overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-lg">
            <div className="aspect-video w-full">
              <iframe
                className="h-full w-full"
                src={youtubeEmbedUrl}
                title="Saul Goodbot AI legal research demo"
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button asChild variant="brass">
              <a href={site.saulUrl}>
                Try Saul AI <ArrowUpRight />
              </a>
            </Button>
            <Button asChild variant="glass">
              <Link to="/plans">
                View Plans <ArrowUpRight />
              </Link>
            </Button>
            <Link to="/integrations" className="text-link ml-2">
              Custom integrations <ArrowUpRight />
            </Link>
          </div>
        </div>
      </section>

      {/* Saul Goodbot Model List (Hugging Face) */}
      <section className="section-band">
        <div className="site-container">
          <Eyebrow>Open Weights · Hugging Face</Eyebrow>
          <h2 className="section-heading">
            Saul Goodbot <em className="serif-highlight">Model List.</em>
          </h2>
          <p className="page-lead mt-5 max-w-2xl">
            Explore our open-weight legal language models, fine-tuned for Indian and international legal
            reasoning, citation accuracy, and local deployment.
          </p>
          <div className="mt-7">
            <Button asChild variant="brass">
              <a
                href="https://huggingface.co/LawGlitch/Saul-Goodbot"
                target="_blank"
                rel="noopener noreferrer"
              >
                Explore on Hugging Face <ArrowUpRight />
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section className="section-band">
        <div className="site-container">
          <Eyebrow>A few answers</Eyebrow>
          <h2 className="section-heading">Good questions.</h2>
          <Faq items={alfieFaq} />
        </div>
      </section>
    </main>
  );
}
