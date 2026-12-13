import { createFileRoute, Link } from '@tanstack/react-router';
import { pageHead } from '@/config/seo';

export const Route = createFileRoute('/terms')({
  head: () =>
    pageHead(
      'Terms of Use & Privacy Policy',
      'Comprehensive Terms of Use, Privacy Policy, Saul AI Terms (v2026-11-25), Alfie commercial revenue thresholds, and AI model licensing for LawGlitch.',
      '/terms',
    ),
  component: TermsPage,
});

function TermsPage() {
  return (
    <div className="site-container page-body">
      <section className="page-intro">
        <span className="eyebrow">Legal · Terms &amp; Privacy</span>
        <h1 className="page-title">Terms of Use &amp; Privacy Policy</h1>
        <p className="page-lead">
          Terms of Use | Version 2026-11-25 · Applies globally across all jurisdictions to{' '}
          <code>lawglitch.com</code>, Saul AI (<code>saul.lawglitch.com</code>), Alfie, and LawGlitch AI models.
        </p>
      </section>

      <article className="article-prose max-w-3xl space-y-6">
        <section>
          <h2>1. Operator &amp; Contact Information</h2>
          <p>
            This website (<code>lawglitch.com</code>), Saul AI (<code>saul.lawglitch.com</code>), the Alfie
            browser extension, and our published AI models are operated by <strong>LawGlitch</strong>.
          </p>
          <ul>
            <li>
              <strong>General Inquiries:</strong>{' '}
              <a href="mailto:info@lawglitch.com">info@lawglitch.com</a>
            </li>
            <li>
              <strong>Commercial Licensing &amp; Sales:</strong>{' '}
              <a href="mailto:contact@lawglitch.com">contact@lawglitch.com</a> or via our{' '}
              <Link to="/contact">Contact page</Link>
            </li>
            <li>
              <strong>Support, Privacy &amp; Accessibility:</strong>{' '}
              <a href="mailto:support@lawglitch.com">support@lawglitch.com</a>
            </li>
          </ul>
        </section>

        <section>
          <h2>2. Saul AI — Special Terms of Use (Version 2026-11-25)</h2>
          <p>
            By accessing or using LawGlitch and Saul AI (<code>saul.lawglitch.com</code>), you acknowledge and
            agree to the following binding terms:
          </p>
          <ul>
            <li>
              <strong>Account Authorization:</strong> By using LawGlitch and Saul AI, you authorize Saul AI to
              create, configure, and maintain an account profile and gateway credential on your behalf, and to
              associate your usage, credits, and subscription entitlements with your designated account email.
            </li>
            <li>
              <strong>Professional Responsibility:</strong> AI-generated content is provided solely to assist with
              legal research, drafting, and workflow preparation, and must be independently verified against
              primary legal authorities. It does not constitute legal advice, does not create an attorney-client
              or fiduciary relationship, and is not a substitute for advice from a qualified, licensed lawyer in
              the relevant jurisdiction. You remain solely responsible for the accuracy, legality, and completeness
              of all information you submit and for obtaining professional review of all AI-generated outputs.
            </li>
            <li>
              <strong>Data Processing:</strong> Authentication and account data are processed by a trusted
              third-party database platform. Prompts are transmitted only to your selected AI provider, which
              may process them in accordance with its own terms and privacy policies. Models hosted by LawGlitch
              and Saul AI are subject to the terms published on our website.
            </li>
            <li>
              <strong>Confidential Information:</strong> Do not submit privileged, attorney-client confidential,
              or statutorily protected information unless you are legally authorized to do so, have applied the
              browser-side redaction tool, and have independently reviewed the redacted output prior to submission.
            </li>
            <li>
              <strong>Choice of Provider:</strong> You may stop using hosted providers and switch to a custom or
              local provider at any time.
            </li>
          </ul>
        </section>

        <section>
          <h2>3. Alfie Licensing &amp; Commercial Revenue Threshold</h2>
          <p>
            Alfie is free to use for individuals, solo practitioners, non-profits, and organizations whose
            gross annual revenue is <strong>$100,000 USD or less</strong> (or equivalent local currency).
          </p>
          <p>
            <strong>Commercial Restriction:</strong> Alfie is <strong>not free</strong> for companies or
            commercial entities with annual revenue exceeding <strong>$100,000 USD</strong>. Such organizations
            must obtain a valid commercial license prior to production or commercial deployment by contacting{' '}
            <a href="mailto:contact@lawglitch.com">contact@lawglitch.com</a>.
          </p>
        </section>

        <section>
          <h2>4. AI Model Licensing</h2>
          <p>
            Our open-weight and hosted AI models (including models published on{' '}
            <a
              href="https://huggingface.co/LawGlitch/Saul-Goodbot"
              target="_blank"
              rel="noopener noreferrer"
            >
              Hugging Face
            </a>
            ) possess specific licensing terms as stated in their respective model listings. You must review
            and comply with the applicable license in each model&apos;s listing before downloading, modifying,
            redistributing, or using any model.
          </p>
        </section>

        <section>
          <h2>5. Scope &amp; Separation of Systems</h2>
          <p>
            LawGlitch maintains strict architectural separation across its services:
          </p>
          <ul>
            <li>
              <strong>Public Web Portal (lawglitch.com):</strong> Provides product documentation,
              legal research resources, and service information without requiring user accounts or
              maintaining personal browsing profiles.
            </li>
            <li>
              <strong>Alfie Browser Extension:</strong> Executes locally inside your Chromium-based browser
              without telemetry or remote session scraping.
            </li>
            <li>
              <strong>Saul AI (saul.lawglitch.com):</strong> Private legal research workspace with browser-side
              redaction before any query is transmitted.
            </li>
          </ul>
        </section>

        <section>
          <h2>6. Lawful Bases (GDPR, UK GDPR, India DPDP Act &amp; Global Privacy)</h2>
          <p>
            We process personal data only where a valid lawful basis applies under applicable law, including
            the EU/UK GDPR, India&apos;s Digital Personal Data Protection (DPDP) Act, and equivalent international
            frameworks:
          </p>
          <ul>
            <li><strong>Consent:</strong> When you submit a contact inquiry or register for a service.</li>
            <li><strong>Contractual Necessity:</strong> To deliver requested licenses, credits, or support.</li>
            <li><strong>Legitimate Interests:</strong> To maintain security, prevent abuse, and ensure availability.</li>
          </ul>
        </section>

        <section>
          <h2>7. Cookies &amp; Zero Trackers</h2>
          <p>
            <code>lawglitch.com</code> does not use advertising cookies, third-party behavioral trackers, or
            cross-site fingerprinting. Essential technical storage is used only where strictly necessary.
          </p>
        </section>

        <section>
          <h2>8. Hosting, International Transfers &amp; Security</h2>
          <p>
            This site is served via Cloudflare Pages. Standard edge network logs may be processed transiently
            for DDoS protection and delivery. We enforce HTTPS/TLS, strict Content Security Policy headers,
            and minimal third-party dependencies.
          </p>
        </section>

        <section>
          <h2>9. Retention, Deletion &amp; User Rights</h2>
          <p>
            Contact form submissions are retained only as long as necessary to resolve your inquiry or maintain
            business records. You may exercise your rights of access, correction, or erasure at any time by
            emailing <a href="mailto:support@lawglitch.com">support@lawglitch.com</a>.
          </p>
        </section>

        <section>
          <h2>10. Paid Plans, Credits &amp; Provisioning</h2>
          <p>
            Paid plans and pay-as-you-go credits for Saul AI are billed through our configured payment forms.
            Credit provisioning typically completes within 10 minutes to 3 hours of confirmed payment.
          </p>
        </section>

        <section>
          <h2>11. Acceptable Use, Disclaimers &amp; Governing Law</h2>
          <p>
            You agree not to misuse LawGlitch services, attempt unauthorized access, or use our tools for
            unlawful purposes. Services are provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo; without
            warranties of any kind, express or implied, to the fullest extent permitted by applicable law.
            These terms are governed by the laws of India, without prejudice to mandatory consumer or data
            protection rights in your jurisdiction.
          </p>
        </section>

        <section>
          <h2>12. Accessibility Statement</h2>
          <p>
            We are committed to keeping LawGlitch accessible across keyboard navigation, screen readers, and
            mobile devices. Report any accessibility barrier to{' '}
            <a href="mailto:support@lawglitch.com">support@lawglitch.com</a>.
          </p>
        </section>
      </article>
    </div>
  );
}
