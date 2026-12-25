import PageWrapper from '@/components/PageWrapper';

const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'Bhairavi.co@gmail.com';
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://toolsofsaas.com';

export const metadata = {
  title: 'Affiliate Disclosure – Transparency & FTC Compliance',
  description:
    'Read our affiliate disclosure policy. ToolsOfSaaS explains how affiliate links are labeled, how commissions work, and how we maintain editorial independence.',
  alternates: {
    canonical: `${siteUrl}/affiliate-disclosure/`,
  },
  openGraph: {
    title: 'Affiliate Disclosure – ToolsOfSaaS',
    description: 'Our commitment to transparency, honest listings, and FTC compliance.',
    url: `${siteUrl}/affiliate-disclosure/`,
    type: 'website',
    images: [
      {
        url: `${siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: 'Affiliate Disclosure ToolsOfSaaS',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Affiliate Disclosure – ToolsOfSaaS',
    description: 'Our commitment to transparency, honest listings, and FTC compliance.',
    images: [`${siteUrl}/og-image.png`],
  },
};

const disclosureSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${siteUrl}/affiliate-disclosure/#webpage`,
      url: `${siteUrl}/affiliate-disclosure/`,
      name: 'Affiliate Disclosure – ToolsOfSaaS',
      description: 'Affiliate disclosure and transparency guidelines for ToolsOfSaaS.',
      isPartOf: {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: `${siteUrl}/`,
        name: 'ToolsOfSaaS',
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${siteUrl}/affiliate-disclosure/#breadcrumb`,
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
          name: 'Affiliate Disclosure',
          item: `${siteUrl}/affiliate-disclosure/`,
        },
      ],
    },
  ],
};

export default function AffiliateDisclosurePage() {
  return (
    <PageWrapper>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(disclosureSchema) }}
      />
      <div className="container content-page">
        <h1>Affiliate Disclosure</h1>
        <p style={{ textAlign: 'center', marginBottom: '30px' }}>Last Updated: December 25, 2026</p>

        <section style={{ marginBottom: '25px' }}>
          <h2>1. Overview and Commitment to Transparency</h2>
          <p>
            In compliance with Federal Trade Commission (FTC) endorsement guidelines and our commitment to transparency, we clearly disclose our affiliate relationships on this page and on individual tool listings.
          </p>
          <p style={{ marginTop: '15px' }}>
            ToolsOfSaaS is an independent directory of built-in browser utilities, open-source web apps, and third-party SaaS and AI tools. To help support hosting, research, and ongoing maintenance of this free-to-browse directory, we participate in select affiliate and referral programs. This means we may earn a commission if you sign up for a paid plan or purchase through an affiliate link.
          </p>
        </section>

        <section style={{ marginBottom: '25px' }}>
          <h2>2. How Affiliate Links Work &amp; Are Labeled</h2>
          <p>
            When a tool listing uses an affiliate link, we mark it clearly in two ways:
          </p>
          <ul style={{ paddingLeft: '20px', marginTop: '10px', lineHeight: '1.6' }}>
            <li style={{ marginBottom: '8px' }}>
              A visible <strong>&quot;Affiliate link · No extra cost to you&quot;</strong> notice directly beneath the outbound button on that tool&apos;s page.
            </li>
            <li style={{ marginBottom: '8px' }}>
              The HTML attribute <code>rel=&quot;sponsored noopener noreferrer&quot;</code> so browsers and search engines recognize the referral link accurately.
            </li>
          </ul>
          <p style={{ marginTop: '15px', fontWeight: 'bold', color: 'var(--primary)' }}>
            Any referral commission is paid by the vendor and adds zero extra cost to you.
          </p>
        </section>

        <section style={{ marginBottom: '25px' }}>
          <h2>3. Editorial Independence</h2>
          <p>
            Affiliate relationships do not dictate which tools we list or how we describe them:
          </p>
          <ul style={{ paddingLeft: '20px', marginTop: '10px', lineHeight: '1.6' }}>
            <li style={{ marginBottom: '8px' }}>
              <strong>Balanced Catalog:</strong> Free and open-source tools are featured alongside freemium and paid commercial SaaS platforms.
            </li>
            <li style={{ marginBottom: '8px' }}>
              <strong>Accurate Labeling:</strong> Pricing models, login requirements, and privacy distinctions (local browser vs. cloud-processed) are labeled honestly regardless of affiliate status.
            </li>
            <li style={{ marginBottom: '8px' }}>
              <strong>Official Destinations:</strong> Every listing points directly to the official provider domain—always verify current pricing and terms on the vendor&apos;s website before purchasing.
            </li>
          </ul>
        </section>

        <section style={{ marginBottom: '25px' }}>
          <h2>4. Affiliate Partners</h2>
          <p>
            ToolsOfSaaS may participate in direct SaaS partner programs and affiliate networks such as Amazon Services LLC Associates Program, Impact, ShareASale, CJ Affiliate, or similar programs.
          </p>
        </section>

        <section>
          <h2>5. Questions and Contact</h2>
          <p>
            If you have any questions about our affiliate relationships or disclosures, please contact us at{' '}
            <a href={`mailto:${contactEmail}`} style={{ color: 'var(--primary)' }}>
              {contactEmail}
            </a>.
          </p>
        </section>
      </div>
    </PageWrapper>
  );
}
