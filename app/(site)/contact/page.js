import PageWrapper from '@/components/PageWrapper';

const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'Bhairavi.co@gmail.com';
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://toolsofsaas.com';

export const metadata = {
  title: 'Contact Us – Tool Submissions, Corrections & Inquiries',
  description:
    'Contact ToolsOfSaaS to suggest a web tool or SaaS app, request a listing update or correction, report a bug, or ask about collaborations.',
  alternates: {
    canonical: `${siteUrl}/contact/`,
  },
  openGraph: {
    title: 'Contact Us – ToolsOfSaaS',
    description:
      'Get in touch with ToolsOfSaaS for tool suggestions, listing updates, removal requests, or feedback.',
    url: `${siteUrl}/contact/`,
    type: 'website',
    images: [
      {
        url: `${siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: 'Contact ToolsOfSaaS',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Us – ToolsOfSaaS',
    description:
      'Get in touch with ToolsOfSaaS for tool suggestions, listing updates, removal requests, or feedback.',
    images: [`${siteUrl}/og-image.png`],
  },
};

const contactSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ContactPage',
      '@id': `${siteUrl}/contact/#webpage`,
      url: `${siteUrl}/contact/`,
      name: 'Contact Us – ToolsOfSaaS',
      description: 'Contact page for ToolsOfSaaS support, tool submissions, and listing updates.',
      isPartOf: {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: `${siteUrl}/`,
        name: 'ToolsOfSaaS',
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${siteUrl}/contact/#breadcrumb`,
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
          name: 'Contact Us',
          item: `${siteUrl}/contact/`,
        },
      ],
    },
  ],
};

export default function ContactPage() {
  return (
    <PageWrapper>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />
      <div className="container content-page">
        <h1>Contact Us</h1>
        <div className="contact-content">
          <p>
            Have a question about a built-in utility or listed tool? Want to suggest a new web app, open-source project, or SaaS product for our directory? Or spotted outdated specs or a bug? We&apos;d love to hear from you.
          </p>
          <p>
            At <strong>ToolsOfSaaS</strong>, we work to keep listings accurate, helpful, and transparent. If you are a tool owner or vendor and would like to update your listing details, clarify attribution, or request removal, please email us with the tool URL and details.
          </p>
          <p>
            We aim to respond to all inquiries within 24–48 business hours.
          </p>

          <div className="highlight-box">
            <h3>Direct Email Support</h3>
            <a href={`mailto:${contactEmail}`} className="email-link">
              {contactEmail}
            </a>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
