import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'accountRequirement',
  title: 'Account Requirement',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Requirement Label',
      type: 'string',
      description: 'Account/login requirement shown on tool pages (e.g., "Instant Access / No Login", "Free Sign-up Required", "No Credit Card Needed").',
      validation: (Rule) => Rule.required().max(64),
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
        title: title || 'Untitled Requirement',
        subtitle: 'Reusable Account Requirement',
      };
    },
  },
});
