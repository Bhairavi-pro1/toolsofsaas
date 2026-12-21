import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'toolStatus',
  title: 'Status',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Status Label',
      type: 'string',
      description: 'Status shown on tool pages (e.g., "Live & Active", "In Development", "Beta", "Maintenance").',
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
        title: title || 'Untitled Status',
        subtitle: 'Reusable Tool Status',
      };
    },
  },
});
