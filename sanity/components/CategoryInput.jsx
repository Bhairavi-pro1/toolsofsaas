import { createManagedOptionInput } from './ManagedOptionInput';

export const CategoryInput = createManagedOptionInput({
  docType: 'category',
  docTitle: 'Categories',
  idPrefix: 'category',
  toolFields: ['tag', 'subCategories'],
  maxLength: 48,
  itemSingular: 'category',
  itemPlural: 'categories',
  defaultInputId: 'tool-main-category-input',
});
