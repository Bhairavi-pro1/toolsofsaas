import Link from 'next/link';
import PageWrapper from '@/components/PageWrapper';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://toolsofsaas.com';

export const metadata = {
  title: 'Terms of Service – Directory Guidelines & Disclaimers',
  description:
    'Read the Terms of Service for ToolsOfSaaS covering site usage, third-party tool listings, trademarks, pricing accuracy, and affiliate disclosures.',
  alternates: {
    canonical: `${siteUrl}/terms/`,
  },
  openGraph: {
    title: 'Terms of Service – ToolsOfSaaS',
    description:
      'Guidelines, disclaimers, and third-party listing terms for the ToolsOfSaaS directory.',
    url: `${siteUrl}/terms/`,
    type: 'website',
    images: [
      {
        url: `${siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: 'ToolsOfSaaS Terms of Service',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Terms of Service – ToolsOfSaaS',
    description:
      'Guidelines, disclaimers, and third-party listing terms for the ToolsOfSaaS directory.',
    images: [`${siteUrl}/og-image.png`],
  },
};

const termsSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${siteUrl}/terms/#webpage`,
      url: `${siteUrl}/terms/`,
      name: 'Terms of Service – ToolsOfSaaS',
      description: 'Terms and conditions for using ToolsOfSaaS.',
      isPartOf: {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: `${siteUrl}/`,
        name: 'ToolsOfSaaS',
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${siteUrl}/terms/#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${siteUrl}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Terms of Service',
          item: `${siteUrl}/terms/`,
        },
      ],
    },
  ],
};

export default function TermsPage() {
  return (
    <PageWrapper>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(termsSchema) }}
      />
      <div className="container content-page">
        <h1>Terms of Service</h1>
        <p style={{ textAlign: 'center' }}>Last Updated: December 25, 2026</p>

        <section>
          <h2>1. Agreement to Terms</h2>
          <p>
            By accessing ToolsOfSaaS, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, please discontinue use of the site.
          </p>
        </section>

        <section>
          <h2>2. Directory Content &amp; Built-In Utilities</h2>
          <p>
            ToolsOfSaaS provides built-in browser utilities alongside an independent directory of external web apps, open-source projects, and SaaS/AI services. You may browse the directory and use built-in tools for lawful personal or business purposes. You may not scrape, mirror, or redistribute original site content without permission.
          </p>
        </section>

        <section>
          <h2>3. Third-Party Links, Trademarks &amp; Affiliation</h2>
          <p>
            External listings link directly to third-party websites operated independently of ToolsOfSaaS. All product names, logos, and trademarks mentioned on the site belong to their respective owners and are used solely for identification and informational reference. Inclusion in ToolsOfSaaS does not imply endorsement, partnership, or sponsorship by any listed provider.
          </p>
        </section>

        <section>
          <h2>4. Accuracy of Pricing, Plans &amp; Features</h2>
          <p>
            Third-party providers may change their pricing, free-tier limits, features, privacy practices, or terms of service at any time without notice. While we aim to keep listings accurate and current, ToolsOfSaaS does not warrant that all external specifications are complete or up to date. Always verify details directly on the official provider website before subscribing or uploading sensitive data.
          </p>
        </section>

        <section>
          <h2>5. Affiliate Links</h2>
          <p>
            Some outbound links to third-party services are affiliate links that may generate a referral commission at no extra cost to you. Such links are labeled clearly on tool pages. For full details, please review our{' '}
            <Link href="/affiliate-disclosure/" style={{ color: 'var(--primary)' }}>
              Affiliate Disclosure
            </Link>.
          </p>
        </section>

        <section>
          <h2>6. Disclaimer</h2>
          <p>
            All tools, estimates, calculators, and directory materials on ToolsOfSaaS are provided on an &quot;as is&quot; basis without warranties of any kind, expressed or implied. ToolsOfSaaS is not responsible for outcomes, billing disputes, or content on external third-party websites.
          </p>
        </section>
      </div>
    </PageWrapper>
  );
}
