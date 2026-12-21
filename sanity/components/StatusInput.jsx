import { createManagedOptionInput } from './ManagedOptionInput';

export const StatusInput = createManagedOptionInput({
  docType: 'toolStatus',
  docTitle: 'Status',
  idPrefix: 'tool-status',
  toolFields: ['status'],
  maxLength: 48,
  itemSingular: 'status',
  itemPlural: 'statuses',
  defaultInputId: 'tool-status-input',
});
