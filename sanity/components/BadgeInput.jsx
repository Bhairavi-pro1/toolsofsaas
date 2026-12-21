import { createManagedOptionInput } from './ManagedOptionInput';

export const BadgeInput = createManagedOptionInput({
  docType: 'badge',
  docTitle: 'Tool Badge',
  idPrefix: 'tool-badge',
  toolFields: ['badge', 'pricing'],
  maxLength: 32,
  itemSingular: 'badge',
  itemPlural: 'badges',
  defaultInputId: 'tool-badge-input',
});
