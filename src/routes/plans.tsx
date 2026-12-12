import { createFileRoute, Link } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Info, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { pageHead } from '@/config/seo';

interface PlansConfig {
  plans: {
    starter: { paymentFormUrl: string };
    practice: { paymentFormUrl: string };
    chambers: { paymentFormUrl: string };
    payg: { paymentFormUrl: string };
  };
}

export const Route = createFileRoute('/plans')({
  head: () =>
    pageHead(
      'Plans & Pricing',
      'Choose a Saul Goodbot AI plan: Starter ($20), Practice ($99), Chambers ($199), Pay As You Go credits, or Enterprise.',
      '/plans',
    ),
  component: PlansPage,
});

function PlansPage() {
  const [config, setConfig] = useState<PlansConfig | null>(null);
  const [customCredits, setCustomCredits] = useState('50');

  useEffect(() => {
    fetch('/plans-config.json')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) setConfig(data);
      })
      .catch(() => {});
  }, []);

  const getPaymentHref = (key: 'starter' | 'practice' | 'chambers' | 'payg') => {
    const url = config?.plans?.[key]?.paymentFormUrl;
    if (!url) return null;
    if (key === 'payg' && customCredits) {
      const sep = url.includes('?') ? '&' : '?';
      return `${url}${sep}credits=${encodeURIComponent(customCredits)}`;
    }
    return url;
  };

  const tiers = [
    {
      key: 'starter' as const,
      name: 'Starter',
      price: '$20',
      period: '/ month',
      description: 'For solo practitioners getting started with private legal research.',
      features: [
        'Browser-side PII redaction',
        'Verified legal research with citations',
        'Standard monthly credit allowance',
      ],
      popular: false,
    },
    {
      key: 'practice' as const,
      name: 'Practice',
      price: '$99',
      period: '/ month',
      description: 'Our most popular plan for active small law firms and daily drafting.',
      features: [
        'Everything in Starter',
        '5x higher monthly credit allowance',
        'Priority citation & case-law synthesis',
        'Alfie browser automation workflows',
      ],
      popular: true,
    },
    {
      key: 'chambers' as const,
      name: 'Chambers',
      price: '$199',
      period: '/ month',
      description: 'Built for multi-matter chambers needing maximum throughput.',
      features: [
        'Everything in Practice',
        '12x monthly credit allowance',
        'Multi-document brief & contract analysis',
        'Priority email support',
      ],
      popular: false,
    },
  ];

  return (
    <div className="site-container page-body">
      <section className="page-intro">
        <span className="eyebrow">Pricing · Saul Goodbot AI</span>
        <h1 className="page-title">Plans built for legal work.</h1>
        <p className="page-lead">
          Predictable monthly tiers, flexible pay-as-you-go credits, or custom enterprise deployments.
        </p>
      </section>

      <div className="grid gap-6 md:grid-cols-3">
        {tiers.map((tier) => {
          const href = getPaymentHref(tier.key);
          return (
            <div
              key={tier.key}
              className={`relative flex flex-col justify-between rounded-2xl border p-6 transition-colors ${
                tier.popular
                  ? 'border-[#d4a55a]/60 bg-[#d4a55a]/[0.06]'
                  : 'border-[var(--border)] bg-[var(--surface)]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-xl font-medium text-[var(--text)]">{tier.name}</h2>
                  {tier.popular && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#d4a55a]/20 px-2.5 py-0.5 text-xs font-medium text-[#f0b45e]">
                      <Sparkles className="h-3 w-3" /> Popular
                    </span>
                  )}
                </div>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-semibold tracking-tight text-[var(--text)]">
                    {tier.price}
                  </span>
                  <span className="text-sm text-[var(--muted)]">{tier.period}</span>
                </div>
                <p className="mt-3 text-sm text-[var(--muted)]">{tier.description}</p>
                <ul className="mt-6 space-y-2.5 text-sm text-[var(--text)]/90">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#d4a55a]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                {href ? (
                  <Button asChild variant={tier.popular ? 'brass' : 'outline'} className="w-full">
                    <a href={href} target="_blank" rel="noreferrer">
                      Choose {tier.name} <ArrowUpRight className="ml-1 h-4 w-4" />
                    </a>
                  </Button>
                ) : (
                  <Button
                    variant={tier.popular ? 'brass' : 'outline'}
                    className="w-full opacity-80"
                    disabled
                    title="Configure paymentFormUrl in public/plans-config.json"
                  >
                    Payment link coming soon
                  </Button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Pay As You Go & Enterprise */}
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <div>
            <h2 className="text-xl font-medium text-[var(--text)]">Pay As You Go</h2>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Top up your Saul Goodbot AI account with custom credits whenever you need them.
            </p>
            <div className="mt-5">
              <label
                htmlFor="custom-credits"
                className="block text-xs uppercase tracking-wider text-[var(--muted)]"
              >
                Custom credit amount
              </label>
              <input
                id="custom-credits"
                type="number"
                min={5}
                step={5}
                value={customCredits}
                onChange={(e) => setCustomCredits(e.target.value)}
                placeholder="Enter credit amount (e.g. 50)"
                className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[#0a0907]/70 px-4 py-2.5 text-base text-[var(--text)] outline-none focus:border-[#d4a55a]"
              />
            </div>
          </div>
          <div className="mt-6">
            {getPaymentHref('payg') ? (
              <Button asChild variant="outline" className="w-full">
                <a href={getPaymentHref('payg')!} target="_blank" rel="noreferrer">
                  Purchase {customCredits || '0'} Credits <ArrowUpRight className="ml-1 h-4 w-4" />
                </a>
              </Button>
            ) : (
              <Button
                variant="outline"
                className="w-full opacity-80"
                disabled
                title="Configure paymentFormUrl in public/plans-config.json"
              >
                Payment link coming soon
              </Button>
            )}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <div>
            <h2 className="text-xl font-medium text-[var(--text)]">Enterprise</h2>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Dedicated deployments, custom integrations, team-wide provisioning, and SLA support for larger firms.
            </p>
          </div>
          <div className="mt-6">
            <Button asChild variant="brass" className="w-full">
              <Link to="/contact">
                Contact Sales <ArrowUpRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Payment Instructions */}
      <section className="mt-10 rounded-2xl border border-[#d4a55a]/30 bg-[#d4a55a]/[0.04] p-6">
        <div className="flex items-start gap-3">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#d4a55a]" />
          <div className="space-y-2 text-sm text-[var(--text)]/90">
            <h3 className="text-base font-medium text-[var(--text)]">
              Before you complete your purchase
            </h3>
            <ol className="list-inside list-decimal space-y-1.5 text-[var(--muted)]">
              <li>
                Write down your configured email address (the email your{' '}
                <strong className="text-[var(--text)]">Saul Goodbot AI</strong> account is running with)
                inside the form field <strong className="text-[var(--text)]">Connected Email</strong>.
              </li>
              <li>
                If you are topping up in <strong className="text-[var(--text)]">Pay As You Go</strong>,
                select the amount of credits you want to purchase.
              </li>
              <li>
                Complete the purchase. Results may take{' '}
                <strong className="text-[var(--text)]">10 minutes – 3 hours</strong> to take effect.
              </li>
            </ol>
          </div>
        </div>
      </section>
    </div>
  );
}
