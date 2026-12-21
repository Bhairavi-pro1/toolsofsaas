import { createManagedMultiOptionInput } from './ManagedOptionInput';

export const PlatformInput = createManagedMultiOptionInput({
  docType: 'platformType',
  docTitle: 'Platform Type',
  idPrefix: 'platform-type',
  toolFields: ['platform'],
  maxLength: 48,
  itemSingular: 'platform',
  itemPlural: 'platforms',
  defaultInputId: 'tool-platform-input',
});
