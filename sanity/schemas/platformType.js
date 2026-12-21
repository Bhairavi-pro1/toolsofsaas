import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'platformType',
  title: 'Platform Type',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Platform Name',
      type: 'string',
      description: 'Platform label shown on tool pages (e.g., "Web Application", "Chrome Extension", "Cloud SaaS").',
      validation: (Rule) => Rule.required().max(48),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 64 },
      validation: (Rule) => Rule.required(),
    }),
  ],
  orderings: [
    {
      title: 'Name (A–Z)',
      name: 'titleAsc',
      by: [{ field: 'title', direction: 'asc' }],
    },
  ],
  preview: {
    select: {
      title: 'title',
    },
    prepare({ title }) {
      return {
        title: title || 'Untitled Platform',
        subtitle: 'Reusable Platform Type',
      };
    },
  },
});
