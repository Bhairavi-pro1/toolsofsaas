import { defineField, defineType } from 'sanity';
import { OrderInput } from '../components/OrderInput';
import { BadgeInput } from '../components/BadgeInput';
import { PlatformInput } from '../components/PlatformInput';
import { CategoryInput } from '../components/CategoryInput';
import { SubCategoryInput } from '../components/SubCategoryInput';
import { StatusInput } from '../components/StatusInput';
import { AccountRequirementInput } from '../components/AccountRequirementInput';

export default defineType({
  name: 'tool',
  title: 'Tool',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required().max(200),
    }),
    defineField({
      name: 'iconImage',
      title: 'Icon Image',
      type: 'image',
      options: { hotspot: true },
      description: 'Optional tool icon. If not uploaded, the icon area will show as empty space.',
    }),
    defineField({
      name: 'badge',
      title: 'Badge',
      type: 'string',
      description: 'Search and select an existing badge from the dropdown, or type a new label to create & save it.',
      initialValue: 'Free',
      components: {
        input: BadgeInput,
      },
      validation: (Rule) => Rule.max(32),
    }),
    defineField({
      name: 'tag',
      title: 'Main Category',
      type: 'string',
      description: 'Search and select the primary category from Categories, or type a new one to create & save it (e.g. "#Productivity", "#Programming").',
      components: {
        input: CategoryInput,
      },
      validation: (Rule) => Rule.max(48),
    }),
    defineField({
      name: 'subCategories',
      title: 'Sub Category',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Select one or more additional categories from Categories, or type a new one to create & save it.',
      components: {
        input: SubCategoryInput,
      },
    }),
    defineField({
      name: 'href',
      title: 'URL',
      type: 'string',
      validation: (Rule) => Rule.required(),
      description: 'Link to the tool. Can be external (e.g., https://example.com) or internal (e.g., /tools/random-team-generator)',
    }),
    defineField({
      name: 'isAffiliate',
      title: 'Affiliate Link?',
      type: 'boolean',
      initialValue: false,
      description: 'Turn ON if the URL is an affiliate/referral link. Automatically adds rel="sponsored noopener noreferrer" and shows a disclosure note on the tool page.',
    }),
    defineField({
      name: 'author',
      title: 'Author / Provider Name',
      type: 'string',
      description: 'e.g. "API Dojo", "HarvestAPI", "Apify", or "Tools of SaaS"',
    }),
    defineField({
      name: 'authorAvatar',
      title: 'Author Avatar',
      type: 'image',
      options: { hotspot: true },
      description: 'Optional creator avatar. If not uploaded, no avatar will be displayed.',
    }),
    defineField({
      name: 'subtitle',
      title: 'Subtitle / Handle',
      type: 'string',
      description: 'Optional subheader or handle, e.g. "apidojo/tweet-scraper"',
    }),
    defineField({
      name: 'pricing',
      title: 'Pricing Type',
      type: 'string',
      description: 'Search and select from shared Tool Badge documents, or type a new label to create & save it (e.g. "Free", "Freemium", "Paid", "Free Trial").',
      components: {
        input: BadgeInput,
      },
      validation: (Rule) => Rule.max(32),
    }),
    defineField({
      name: 'features',
      title: 'Key Features / Highlights',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'List of top features for the detail page',
    }),
    defineField({
      name: 'platform',
      title: 'Platform Type',
      type: 'array',
      of: [{ type: 'string' }],
      initialValue: ['Web Application'],
      description: 'Search and select one or more options from Platform Type documents, or type a new label to create & save it (e.g. "Web Application", "Desktop App", "Mobile App", "Chrome Extension").',
      components: {
        input: PlatformInput,
      },
    }),
    defineField({
      name: 'accountRequirement',
      title: 'Account / Login Requirement',
      type: 'string',
      initialValue: 'Instant Access / No Login',
      description: 'Search and select from Account Requirement documents, or type a new one to create & save it (e.g. "Instant Access / No Login", "Free Sign-up Required", "No Credit Card Needed").',
      components: {
        input: AccountRequirementInput,
      },
      validation: (Rule) => Rule.max(64),
    }),
    defineField({
      name: 'officialDomain',
      title: 'Official Domain Name',
      type: 'string',
      description: 'Optional custom domain display (e.g. "errorfixer.toolsofsaas.com"). If empty, extracted automatically from URL.',
    }),
    defineField({
      name: 'status',
      title: 'Status',
      type: 'string',
      initialValue: 'Live & Active',
      description: 'Search and select from Status documents, or type a new one to create & save it (e.g. "Live & Active", "In Development", "Beta", "Maintenance").',
      components: {
        input: StatusInput,
      },
      validation: (Rule) => Rule.max(48),
    }),
    defineField({
      name: 'body',
      title: 'Detailed Description',
      type: 'array',
      of: [
        {
          type: 'block',
        },
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            {
              name: 'alt',
              type: 'string',
              title: 'Alternative Text',
              description: 'Important for accessibility and SEO',
            },
          ],
        },
      ],
      description: 'Rich-text overview with headings, paragraphs, bullet points, formatting, and screenshots.',
    }),
    defineField({
      name: 'faqs',
      title: 'FAQs (Question & Answer)',
      type: 'array',
      description: 'Optional frequently asked questions shown on the tool page and added to FAQPage schema for SEO.',
      of: [
        {
          type: 'object',
          name: 'faqItem',
          title: 'FAQ Item',
          fields: [
            defineField({
              name: 'question',
              title: 'Question',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'answer',
              title: 'Answer',
              type: 'text',
              rows: 3,
              validation: (Rule) => Rule.required(),
            }),
          ],
          preview: {
            select: { title: 'question', subtitle: 'answer' },
          },
        },
      ],
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      initialValue: 0,
      description: 'Lower numbers appear first in the grid (e.g., 0, 1, 2, ...)',
      components: {
        input: OrderInput,
      },
      validation: (Rule) =>
        Rule.custom(async (value, context) => {
          if (value === undefined || value === null) return true;
          const client = context.getClient({ apiVersion: '2024-01-01' });
          const id = (context.document?._id || '').replace(/^drafts\./, '');
          const docType = context.document?._type || 'tool';

          const duplicates = await client.fetch(
            `*[_type == $docType && !(_id in [$id, "drafts." + $id]) && !(_id in path("drafts.**")) && !(_id in path("versions.**")) && order == $value]{ title, order }`,
            { docType, id, value }
          );

          if (duplicates && duplicates.length > 0) {
            const first = duplicates[0];
            return `Warning: Order ${value} is already assigned to "${first.title || 'another tool'}".`;
          }
          return true;
        }).warning(),
    }),
  ],
  orderings: [
    {
      title: 'Display Order',
      name: 'orderAsc',
      by: [{ field: 'order', direction: 'asc' }],
    },
  ],
  preview: {
    select: { title: 'title', subtitle: 'badge', media: 'iconImage' },
  },
});
