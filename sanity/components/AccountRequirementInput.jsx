import { createManagedOptionInput } from './ManagedOptionInput';

export const AccountRequirementInput = createManagedOptionInput({
  docType: 'accountRequirement',
  docTitle: 'Account Requirement',
  idPrefix: 'account-requirement',
  toolFields: ['accountRequirement'],
  maxLength: 64,
  itemSingular: 'requirement',
  itemPlural: 'requirements',
  defaultInputId: 'tool-account-requirement-input',
});
