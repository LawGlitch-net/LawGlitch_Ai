import { createFileRoute, Link } from '@tanstack/react-router';
import { pageHead } from '@/config/seo';

export const Route = createFileRoute('/terms')({
  head: () =>
    pageHead(
      'Terms of Use & Privacy Policy',
      'Full Terms of Use, Privacy Policy, DPDP/GDPR lawful bases, data practices, and licensing for LawGlitch, Saul AI, and Alfie.',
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
          Effective Date: March 2026 · Last Updated: March 2026. Applies to lawglitch.com, Saul AI, and Alfie.
        </p>
      </section>

      <article className="article-prose max-w-3xl space-y-6">
        <section>
          <h2>1. Operator and Contact Information</h2>
          <p>
            This website (<code>lawglitch.com</code>), Saul AI (<code>saul.lawglitch.com</code>), and the Alfie
            browser extension are operated by <strong>LawGlitch</strong>.
          </p>
          <p>
            For legal, privacy, licensing, or support inquiries, contact us at{' '}
            <a href="mailto:lawglitch@outlook.com">lawglitch@outlook.com</a> or via our{' '}
            <Link to="/contact">Contact page</Link>.
          </p>
        </section>

        <section>
          <h2>2. Scope &amp; Separation of Systems</h2>
          <p>
            LawGlitch operates distinct systems with strict data separation:
          </p>
          <ul>
            <li>
              <strong>Static Marketing Website (lawglitch.com):</strong> Purely informational. Does not require
              user accounts or store personal browsing profiles.
            </li>
            <li>
              <strong>Alfie Browser Extension:</strong> Executes locally inside your Chromium-based browser.
              No telemetry, no remote tracking, and no cloud scraping of your browsing session.
            </li>
            <li>
              <strong>Saul AI (saul.lawglitch.com):</strong> Private legal research and drafting workspace with
              browser-side redaction before any query is sent.
            </li>
          </ul>
        </section>

        <section>
          <h2>3. Data Practices &amp; Local Execution</h2>
          <p>
            Where possible, document parsing, PII redaction, and browser automation run locally on your device.
            When you submit our contact form, we collect only the name, email, and message you explicitly provide
            in order to respond to your inquiry.
          </p>
        </section>

        <section>
          <h2>4. Lawful Bases (GDPR, UK GDPR, and India DPDP Act)</h2>
          <p>
            We process personal data only where a valid lawful basis applies:
          </p>
          <ul>
            <li><strong>Consent:</strong> When you submit a contact inquiry or sign up for a service.</li>
            <li><strong>Contractual Necessity:</strong> To deliver requested software licenses, credits, or support.</li>
            <li><strong>Legitimate Interests:</strong> To maintain security, prevent abuse, and ensure service availability.</li>
          </ul>
        </section>

        <section>
          <h2>5. Cookies &amp; Tracking (Zero Trackers)</h2>
          <p>
            <code>lawglitch.com</code> does not use advertising cookies, third-party analytics trackers, or
            cross-site fingerprinting. Essential technical storage is used only when required for core functionality.
          </p>
        </section>

        <section>
          <h2>6. Hosting &amp; Infrastructure</h2>
          <p>
            This site is served via Cloudflare Pages. Standard edge network logs (such as IP address and request
            metadata) may be processed transiently by Cloudflare for DDoS protection and delivery.
          </p>
        </section>

        <section>
          <h2>7. International Transfers</h2>
          <p>
            Where infrastructure providers process requests outside your jurisdiction, transfers are governed by
            standard contractual safeguards and encryption in transit.
          </p>
        </section>

        <section>
          <h2>8. Retention &amp; Deletion Schedule</h2>
          <p>
            Contact form submissions are retained only as long as necessary to resolve your inquiry or maintain
            business records. You may request deletion at any time by emailing{' '}
            <a href="mailto:lawglitch@outlook.com">lawglitch@outlook.com</a>.
          </p>
        </section>

        <section>
          <h2>9. Technical Security Measures</h2>
          <p>
            We enforce HTTPS/TLS everywhere, strict Content Security Policy headers, minimal third-party
            dependencies, and browser-side redaction workflows.
          </p>
        </section>

        <section>
          <h2>10. User Rights &amp; Requests</h2>
          <p>
            Under GDPR, UK GDPR, and the India Digital Personal Data Protection (DPDP) Act, you have the right
            to access, correct, or erase your personal data, and to withdraw consent at any time.
          </p>
        </section>

        <section>
          <h2>11. Planned Cloud AI &amp; Pro Services</h2>
          <p>
            Paid plans and pay-as-you-go credits for Saul AI are billed through configured payment links.
            Credit provisioning typically completes within 10 minutes to 3 hours of confirmed payment.
          </p>
        </section>

        <section>
          <h2>12. Advertising Disclosures</h2>
          <p>
            LawGlitch does not sell user data or display third-party advertisements.
          </p>
        </section>

        <section>
          <h2>13. Terms of Use &amp; Acceptable Use</h2>
          <p>
            You agree not to misuse LawGlitch services, attempt unauthorized access, reverse-engineer proprietary
            components where prohibited, or use our tools for unlawful activities. LawGlitch provides AI-assisted
            legal research tools and does not constitute formal legal advice or create an attorney-client relationship.
          </p>
        </section>

        <section>
          <h2>14. Personal Use &amp; Commercial Licensing</h2>
          <p>
            Alfie is free for non-commercial personal use. Commercial use includes a 14-day trial, after which a
            commercial license is required.
          </p>
        </section>

        <section>
          <h2>15. Disclaimers &amp; Governing Law</h2>
          <p>
            Services are provided &ldquo;as is&rdquo; without warranties of any kind. Always verify AI-generated
            citations and legal outputs against primary sources. These terms are governed by applicable law in India.
          </p>
        </section>

        <section>
          <h2>16. Accessibility Statement</h2>
          <p>
            We are committed to keeping LawGlitch accessible across keyboard navigation, screen readers, and
            mobile devices. Report any accessibility barrier to{' '}
            <a href="mailto:lawglitch@outlook.com">lawglitch@outlook.com</a>.
          </p>
        </section>
      </article>
    </div>
  );
}
