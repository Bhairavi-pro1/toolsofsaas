import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'badge',
  title: 'Tool Badge',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Badge Name',
      type: 'string',
      description: 'Short badge label shown on tool cards (e.g., "Free", "Pro", "New", "Beta").',
      validation: (Rule) => Rule.required().max(32),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 48 },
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
        title: title || 'Untitled Badge',
        subtitle: 'Reusable Tool Badge',
      };
    },
  },
});
