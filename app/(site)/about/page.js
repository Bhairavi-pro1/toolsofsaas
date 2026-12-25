import Link from 'next/link';
import PageWrapper from '@/components/PageWrapper';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://toolsofsaas.com';

export const metadata = {
  title: 'About Us – Curated Web Tools, Utilities & SaaS Directory',
  description:
    'Learn about ToolsOfSaaS—an independent directory combining built-in browser utilities with curated open-source web apps, SaaS platforms, and AI tools.',
  alternates: {
    canonical: `${siteUrl}/about/`,
  },
  openGraph: {
    title: 'About Us – Curated Web Tools & SaaS Directory | ToolsOfSaaS',
    description:
      'Learn how ToolsOfSaaS curates built-in browser utilities, open-source web apps, and vetted SaaS and AI tools with transparent pricing and privacy specs.',
    url: `${siteUrl}/about/`,
    type: 'website',
    images: [
      {
        url: `${siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: 'About ToolsOfSaaS',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Us – ToolsOfSaaS',
    description:
      'Learn how ToolsOfSaaS curates browser utilities, open-source apps, and vetted SaaS & AI tools.',
    images: [`${siteUrl}/og-image.png`],
  },
};

const aboutSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'AboutPage',
      '@id': `${siteUrl}/about/#webpage`,
      url: `${siteUrl}/about/`,
      name: 'About Us – ToolsOfSaaS',
      description:
        'ToolsOfSaaS is an independent curated directory of built-in browser utilities, open-source web apps, and vetted SaaS and AI tools.',
      isPartOf: {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: `${siteUrl}/`,
        name: 'ToolsOfSaaS',
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${siteUrl}/about/#breadcrumb`,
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
          name: 'About Us',
          item: `${siteUrl}/about/`,
        },
      ],
    },
  ],
};

export default function AboutPage() {
  return (
    <PageWrapper>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />
      <div className="container content-page">
        <h1>About Us</h1>
        <div className="about-content">
          <p>
            Welcome to <strong>ToolsOfSaaS</strong>, an independent curated directory of practical web tools, built-in browser utilities, open-source web apps, and vetted SaaS and AI platforms. We help developers, creators, marketers, educators, and everyday users discover reliable tools without digging through noisy link dumps.
          </p>

          <div className="highlight-box">
            <h3>Our Mission</h3>
            <p>
              To make discovering useful software simple, transparent, and trustworthy by listing every tool with clear specs—pricing model, supported platforms, categories, and account requirements—before you click.
            </p>
          </div>

          <h2>What You Will Find Here</h2>
          <p>
            ToolsOfSaaS brings together three types of tools in one organized catalog:
          </p>
          <ul>
            <li>
              <strong>Built-In Browser Utilities:</strong> Lightweight tools hosted directly on ToolsOfSaaS—such as our Random Team Generator, Fair Chore Assigner, and Amazon Affiliate Commission Calculator—that run locally in your browser with no account required.
            </li>
            <li>
              <strong>Open-Source Web Apps:</strong> Widely trusted community and open-source tools (such as draw.io, Squoosh, and CyberChef) linked directly to their official sources with clear license attribution.
            </li>
            <li>
              <strong>Curated SaaS &amp; AI Platforms:</strong> Useful third-party cloud tools (free, freemium, and paid) covering PDF workflows, writing, productivity, and marketing—clearly labeled with their pricing and login requirements.
            </li>
          </ul>

          <h2>How We Maintain Accuracy &amp; Transparency</h2>
          <p>
            Every external listing links directly to the provider&apos;s official website—never scraped or wrapped in iframes. All third-party product names and trademarks belong to their respective owners, and ToolsOfSaaS is not affiliated with listed vendors unless explicitly stated. Where a listing includes an affiliate link, it is clearly marked with an inline disclosure note and described in our{' '}
            <Link href="/affiliate-disclosure/" style={{ color: 'var(--primary)' }}>
              Affiliate Disclosure
            </Link>.
          </p>

          <h2>Start Exploring</h2>
          <p>
            Use the{' '}
            <Link href="/tools/" style={{ color: 'var(--primary)' }}>
              Tools Directory
            </Link>{' '}
            to search and filter across Main Category, Sub Category, Pricing, Platform, and Account Requirement, or reach out via our{' '}
            <Link href="/contact/" style={{ color: 'var(--primary)' }}>
              Contact page
            </Link>{' '}
            to suggest a tool or request a listing update.
          </p>
        </div>
      </div>
    </PageWrapper>
  );
}
