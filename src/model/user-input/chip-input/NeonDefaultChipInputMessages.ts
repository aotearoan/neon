import type { NeonChipInputMessages } from '@/model/user-input/chip-input/NeonChipInputMessages';

export const NeonDefaultChipInputMessages = (): NeonChipInputMessages => ({
  invalidValueMessage: 'Invalid value',
  duplicateValueMessage: 'Value already exists',
});
