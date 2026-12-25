import PageWrapper from '@/components/PageWrapper';
import AdBanner from '@/components/AdBanner';
import ToolsGrid from '@/components/ToolsGrid';
import { client } from '@/sanity/lib/client';
import { TOOLS_QUERY, UPCOMING_TOOLS_QUERY } from '@/sanity/lib/queries';

export const revalidate = 86400; // 24-hour cache

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://toolsofsaas.com';

export const metadata = {
  title: 'Web Tools, Browser Utilities & SaaS Directory | ToolsOfSaaS',
  description:
    'Browse and filter free browser utilities, open-source web apps, and vetted SaaS & AI tools by category, pricing, platform, and login requirement.',
  alternates: {
    canonical: `${siteUrl}/tools/`,
  },
  openGraph: {
    title: 'Web Tools, Browser Utilities & SaaS Directory | ToolsOfSaaS',
    description:
      'Browse and filter free browser utilities, open-source web apps, and vetted SaaS & AI tools by category, pricing, platform, and login requirement.',
    url: `${siteUrl}/tools/`,
    type: 'website',
    images: [
      {
        url: `${siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: 'ToolsOfSaaS Web Tools & SaaS Directory',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Web Tools, Browser Utilities & SaaS Directory | ToolsOfSaaS',
    description:
      'Browse and filter free browser utilities, open-source web apps, and vetted SaaS & AI tools by category, pricing, platform, and login requirement.',
  },
};

export default async function ToolsDirectoryPage() {
  let tools = [];
  let upcomingTools = [];

  try {
    tools = await client.fetch(TOOLS_QUERY);
    upcomingTools = await client.fetch(UPCOMING_TOOLS_QUERY);
  } catch (error) {
    console.error('Failed to fetch tools for directory:', error);
  }

  // Build ItemList structured data
  const directorySchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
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
            name: 'Tools',
            item: `${siteUrl}/tools/`,
          },
        ],
      },
      {
        '@type': 'CollectionPage',
        '@id': `${siteUrl}/tools/#webpage`,
        name: 'ToolsOfSaaS Web Tools & SaaS Directory',
        description:
          'Curated directory of free browser utilities, open-source web apps, and vetted SaaS and AI tools.',
        url: `${siteUrl}/tools/`,
      },
      {
        '@type': 'ItemList',
        name: 'All Web Utilities',
        numberOfItems: (tools || []).length,
        itemListElement: (tools || []).map((tool, idx) => {
          const slug = typeof tool.slug === 'string' ? tool.slug : tool.slug?.current;
          const toolUrl = slug
            ? `${siteUrl}/tool/${slug}/`
            : tool.href?.startsWith('http')
              ? tool.href
              : `${siteUrl}${tool.href || ''}`;
          return {
            '@type': 'ListItem',
            position: idx + 1,
            name: tool.title,
            url: toolUrl,
            description: tool.description,
          };
        }),
      },
    ],
  };

  return (
    <PageWrapper>
      <AdBanner position="header" />

      {/* Unified Single Tools Grid with Search & Real-time Filter */}
      <ToolsGrid
        initialTools={tools}
        initialUpcoming={upcomingTools}
        badge="Tools Directory"
        title={
          <>
            Explore Our Curated <span style={{ color: 'var(--primary)' }}>Web Tools &amp; SaaS</span>
          </>
        }
        subtitle="Filter free browser utilities, open-source web apps, and vetted SaaS & AI tools by category, pricing model, platform, and login requirement."
        showCategoryFilter
      />

      {/* Directory Value Proposition & Trust Signals */}
      <section className="seo-section" style={{ marginTop: '70px' }}>
        <h2 className="seo-section-title">Why Browse ToolsOfSaaS?</h2>
        <div className="seo-features-grid" style={{ marginTop: '24px' }}>
          <div className="seo-feature-card">
            <h3 className="seo-feature-title">🔒 Clear Privacy Distinctions</h3>
            <p className="seo-feature-desc">
              Built-in browser utilities run locally on your device, while external cloud SaaS and AI listings link directly to official providers under their own privacy policies.
            </p>
          </div>
          <div className="seo-feature-card">
            <h3 className="seo-feature-title">🏷️ Transparent Pricing & Specs</h3>
            <p className="seo-feature-desc">
              Quickly spot Free, Freemium, and Paid models alongside platform support and account requirements before visiting any tool.
            </p>
          </div>
          <div className="seo-feature-card">
            <h3 className="seo-feature-title">📱 Fast & Responsive Discovery</h3>
            <p className="seo-feature-desc">
              Search and filter across categories on phone, tablet, or desktop with adaptive dark and light themes.
            </p>
          </div>
        </div>
      </section>

      {/* Inject Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(directorySchema),
        }}
      />
    </PageWrapper>
  );
}
