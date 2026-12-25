const FAQS = [
  {
    q: "What is ToolsOfSaaS?",
    a: "ToolsOfSaaS is a curated directory of free browser utilities, open-source web apps, and vetted SaaS and AI tools across productivity, PDF, diagramming, image optimization, developer diagnostics, and marketing. Each listing clearly labels its pricing model, platform support, and login requirements so you can pick the right tool quickly.",
  },
  {
    q: "Are all tools on ToolsOfSaaS free to use?",
    a: "No—ToolsOfSaaS lists both free and freemium/paid tools. Our built-in browser utilities (such as the Random Team Generator, Chore Assigner, and Amazon Affiliate Commission Calculator) and open-source tools (like draw.io, Squoosh, and CyberChef) are free. External SaaS and AI tools may offer free tiers with optional paid upgrades, which are labeled on each tool card and detail page.",
  },
  {
    q: "How do ToolsOfSaaS listings handle privacy and data security?",
    a: "Privacy depends on where a tool runs. ToolsOfSaaS built-in utilities and select open-source web apps run locally inside your browser, meaning your inputs stay on your device. External cloud-based SaaS and AI tools process data on their own servers under their respective privacy policies and terms—always review a third-party provider’s policy before uploading sensitive files.",
  },
  {
    q: "What types of tools can I find on ToolsOfSaaS?",
    a: "You can discover built-in browser micro-tools, open-source web utilities, developer and debugging tools, PDF and document workflows, image compressors and converters, diagramming and whiteboard apps, time utilities, affiliate calculators, and AI writing tools. Use the /tools/ directory to filter by Main Category, Sub Category, Pricing, Platform, and Account Requirement.",
  },
  {
    q: "Is ToolsOfSaaS affiliated with the third-party tools listed on the site?",
    a: "No. ToolsOfSaaS is an independent directory and is not owned by, sponsored by, or officially partnered with third-party tool providers unless explicitly stated. Some external listings may contain affiliate links—always clearly labeled with a disclosure note and rel=\"sponsored\"—which may earn ToolsOfSaaS a commission at no extra cost to you.",
  },
  {
    q: "Do I need an account to browse ToolsOfSaaS or use listed tools?",
    a: "You never need an account to browse, search, or filter ToolsOfSaaS. Built-in utilities and many open-source tools work immediately without logging in, while certain external SaaS or AI platforms require a free or paid account on their own website—noted clearly under Account Requirement on each listing.",
  },
];

export const homeSeoData = {
  h1: "Curated Directory of Web Tools, Browser Utilities & SaaS Apps",

  whyChooseUs: {
    title: "Why Use ToolsOfSaaS to Discover Better Tools",
    description:
      "ToolsOfSaaS brings together practical, hand-picked tools in one clean directory—combining our own privacy-first browser utilities with trusted open-source web apps and vetted third-party SaaS and AI platforms. Every listing focuses on transparent specs so you know the pricing, platform, and login model before you click.",
    points: [
      {
        title: "Clear Specs Before You Click",
        desc: "Every tool page breaks down pricing (Free, Freemium, or Paid), supported platforms, main and sub categories, and account requirements up front—saving you from surprise signups or hidden limits.",
      },
      {
        title: "Built-In Browser Utilities & Curated SaaS",
        desc: "Use fast, client-side tools built directly by ToolsOfSaaS alongside standout open-source projects (like draw.io, Squoosh, and CyberChef) and reputable cloud SaaS and AI platforms.",
      },
      {
        title: "Honest Privacy Distinctions",
        desc: "We clearly distinguish local browser-based utilities (where inputs stay on your device) from cloud-processed external services that follow their own privacy policies and terms.",
      },
      {
        title: "Independent & Transparent Disclosures",
        desc: "All descriptions are written independently to help you evaluate tools objectively. Any listing using an affiliate link is clearly labeled and follows transparent disclosure practices.",
      },
    ],
  },

  howToUse: {
    title: "How to Find the Right Tool on ToolsOfSaaS",
    steps: [
      {
        title: "Browse or Search the Catalog",
        desc: "Explore featured utilities directly on the homepage or open the full Tools Directory to search across titles, descriptions, main categories, and sub categories in real time.",
      },
      {
        title: "Filter by Your Exact Needs",
        desc: "On the /tools/ page, filter by Main Category, Sub Category, Pricing model (Free or Freemium), Platform (Web, Desktop, Mobile, Self-Hosted), and Account Requirement.",
      },
      {
        title: "Review Features, Specs & FAQs",
        desc: "Open any tool’s detail page for a concise overview, key highlights, technical specs, and frequently asked questions covering licensing, privacy, and usage.",
      },
      {
        title: "Launch Directly with Zero Detours",
        desc: "Built-in ToolsOfSaaS utilities launch right inside the site, while external tools link directly to the provider’s official website—never wrapped in iframes or deceptive redirects.",
      },
    ],
  },

  benefits: {
    title: "Who ToolsOfSaaS Is Built For",
    items: [
      {
        title: "Developers & Technical Teams",
        desc: "Quickly access HTTP error diagnostics, data encoding/decoding (CyberChef), diagramming (draw.io), and browser-based dev utilities without hunting through cluttered forums.",
      },
      {
        title: "Creators, Marketers & Affiliates",
        desc: "Estimate Amazon Associates earnings across global storefronts, compress web images into WebP/AVIF, manage PDFs, and discover vetted writing and workflow software.",
      },
      {
        title: "Educators, Teams & Households",
        desc: "Split rosters into balanced multi-day teams, assign weighted household chores fairly, and stay on schedule with instant browser-based planners and timers.",
      },
      {
        title: "Everyday Productivity Users",
        desc: "Find reliable, modern alternatives across desktop, tablet, and mobile devices with fast page loads and adaptive dark/light themes.",
      },
    ],
  },

  keyFeatures: {
    title: "Platform Highlights & Directory Standards",
    cards: [
      {
        title: "Structured Multi-Facet Filtering",
        desc: "Combine Main Category, Sub Category, Pricing, Platform, and Account Requirement filters to pinpoint tools in seconds on both desktop and mobile.",
      },
      {
        title: "Official Links & Clear Attribution",
        desc: "External tools link directly to their official source with provider attribution, independent listing notes, and explicit affiliate disclosures where applicable.",
      },
      {
        title: "Adaptive Dark & Light Mode",
        desc: "Comfortable reading and tool navigation in any lighting environment with automatic theme support and responsive mobile-first layouts.",
      },
      {
        title: "Regularly Curated & Updated",
        desc: "Every new addition includes structured metadata, practical highlights, and FAQ guidance so both humans and search engines understand what the tool does.",
      },
    ],
  },

  comparison: {
    title: "How ToolsOfSaaS Compares with Generic Directories",
    headers: [
      "Criteria",
      "ToolsOfSaaS",
      "Massive Unvetted Lists",
      "Vendor-Only Landing Pages",
    ],
    rows: [
      {
        metric: "Tool Variety",
        ours: "Built-in utilities + open-source + vetted SaaS & AI",
        others: [
          "Thousands of mixed or outdated links",
          "Single product with no alternatives",
        ],
      },
      {
        metric: "Pricing Transparency",
        ours: "Clear Free / Freemium / Paid labels on every card",
        others: [
          "Often missing or outdated pricing tags",
          "May require demos or signup to see plans",
        ],
      },
      {
        metric: "Privacy Clarity",
        ours: "Distinguishes local browser vs. cloud-processed tools",
        others: [
          "Rarely explains where data is processed",
          "Often buried in long legal pages",
        ],
      },
      {
        metric: "Navigation & Filtering",
        ours: "Live search + 5-group filter modal (desktop & mobile)",
        others: [
          "Cluttered menus and noisy popups",
          "N/A",
        ],
      },
      {
        metric: "Affiliate Disclosure",
        ours: "Explicitly labeled with rel=\"sponsored\" & disclosure page",
        others: [
          "Hidden or unlabeled referral redirects",
          "N/A",
        ],
      },
      {
        metric: "Built-In Utilities",
        ours: "Instant browser tools directly on ToolsOfSaaS",
        others: [
          "Outbound links only",
          "Account usually required",
        ],
      },
    ],
  },

  faqs: FAQS,

  schemas: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://toolsofsaas.com/#organization",
        name: "ToolsOfSaaS",
        url: "https://toolsofsaas.com/",
        logo: {
          "@type": "ImageObject",
          url: "https://toolsofsaas.com/favicon.png",
        },
        description:
          "Independent curated directory of free browser utilities, open-source web apps, and vetted SaaS and AI tools.",
      },
      {
        "@type": "WebSite",
        "@id": "https://toolsofsaas.com/#website",
        url: "https://toolsofsaas.com/",
        name: "ToolsOfSaaS",
        description:
          "Discover curated browser utilities, free open-source web apps, and vetted SaaS and AI tools with clear pricing, platform, and login specs.",
        publisher: {
          "@id": "https://toolsofsaas.com/#organization",
        },
        potentialAction: {
          "@type": "SearchAction",
          target: "https://toolsofsaas.com/tools/?search={search_term_string}",
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "FAQPage",
        "@id": "https://toolsofsaas.com/#faq",
        mainEntity: FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a,
          },
        })),
      },
    ],
  },
};
