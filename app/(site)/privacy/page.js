import PageWrapper from '@/components/PageWrapper';

const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'Bhairavi.co@gmail.com';
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://toolsofsaas.com';

export const metadata = {
  title: 'Privacy Policy – Data Handling, Cookies & Third-Party Tools',
  description:
    'Learn how ToolsOfSaaS handles browsing data, cookies, analytics, local browser utilities, and links to external third-party SaaS tools.',
  alternates: {
    canonical: `${siteUrl}/privacy/`,
  },
  openGraph: {
    title: 'Privacy Policy – ToolsOfSaaS',
    description:
      'Learn how ToolsOfSaaS handles browsing data, cookies, analytics, and third-party tool links.',
    url: `${siteUrl}/privacy/`,
    type: 'website',
    images: [
      {
        url: `${siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: 'ToolsOfSaaS Privacy Policy',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Privacy Policy – ToolsOfSaaS',
    description:
      'Learn how ToolsOfSaaS handles browsing data, cookies, analytics, and third-party tool links.',
    images: [`${siteUrl}/og-image.png`],
  },
};

const privacySchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${siteUrl}/privacy/#webpage`,
      url: `${siteUrl}/privacy/`,
      name: 'Privacy Policy – ToolsOfSaaS',
      description: 'Privacy policy and data handling guidelines for ToolsOfSaaS.',
      isPartOf: {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: `${siteUrl}/`,
        name: 'ToolsOfSaaS',
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${siteUrl}/privacy/#breadcrumb`,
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
          name: 'Privacy Policy',
          item: `${siteUrl}/privacy/`,
        },
      ],
    },
  ],
};

export default function PrivacyPage() {
  return (
    <PageWrapper>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(privacySchema) }}
      />
      <div className="container content-page">
        <h1>Privacy Policy</h1>
        <p style={{ textAlign: 'center' }}>Last Updated: December 25, 2026</p>

        <section>
          <h2>1. Introduction</h2>
          <p>
            Welcome to ToolsOfSaaS. We respect your privacy and want to be transparent about how data is handled across our directory, our built-in browser utilities, and the external third-party tools we link to.
          </p>
        </section>

        <section>
          <h2>2. Data We Collect &amp; Browser Storage</h2>
          <p>
            You do not need to create an account to browse ToolsOfSaaS or use our built-in utilities. When you visit the site:
          </p>
          <ul>
            <li>
              <strong>Built-In Tool Inputs:</strong> Inputs entered into ToolsOfSaaS built-in utilities (such as team rosters, chore lists, or calculator prices) are processed locally inside your browser and are not stored on our servers.
            </li>
            <li>
              <strong>Local Preferences:</strong> Your browser may save minor preferences locally, such as your selected dark/light theme (`localStorage`) and a temporary catalog cache (`sessionStorage`) for faster search.
            </li>
            <li>
              <strong>Analytics &amp; Technical Data:</strong> We use privacy-standard analytics (such as Google Analytics) to understand aggregate site traffic, device/browser types, and pages visited so we can improve the directory.
            </li>
          </ul>
        </section>

        <section>
          <h2>3. Cookies &amp; Advertising Partners</h2>
          <p>
            ToolsOfSaaS may use cookies and similar technologies to measure site performance, remember preferences, and display advertisements served by third-party ad networks (such as Google AdSense or partner networks). These providers may use cookies in accordance with their own privacy policies. You can manage or disable cookies through your browser settings at any time.
          </p>
        </section>

        <section>
          <h2>4. External Third-Party Tools &amp; Affiliate Links</h2>
          <p>
            Many listings in our directory link directly to external third-party websites, open-source projects, and cloud SaaS/AI platforms. Some external links are affiliate links (which may use referral tracking parameters to attribute referrals). Once you leave ToolsOfSaaS, the external website&apos;s own privacy policy, security practices, and terms apply. We do not control external services and recommend reviewing their policies before uploading sensitive data or creating an account.
          </p>
        </section>

        <section>
          <h2>5. Contact Information</h2>
          <p>
            If you have any questions about this privacy policy, please contact us at{' '}
            <a href={`mailto:${contactEmail}`} style={{ color: 'var(--primary)' }}>
              {contactEmail}
            </a>.
          </p>
        </section>
      </div>
    </PageWrapper>
  );
}
