import type { RenderResult } from '@testing-library/vue';
import { fireEvent, render } from '@testing-library/vue';
import NeonChipInput from './NeonChipInput.vue';
import { NeonFunctionalColor } from '@/model/common/color/NeonFunctionalColor';
import type { NeonChipInputItem } from '@/model/user-input/chip-input/NeonChipInputItem';
import { NeonSize } from '@/model/common/size/NeonSize';
import { NeonState } from '@/model/common/state/NeonState';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

describe('NeonChipInput', () => {
  const modelValue: NeonChipInputItem[] = [];
  const placeholder = 'Enter values';

  let harness: RenderResult;

  beforeEach(() => {
    harness = render(NeonChipInput, { props: { modelValue, placeholder } });
  });

  afterEach(() => {
    vi.resetAllMocks();
  });

  it('renders default props', () => {
    // given
    const { container } = harness;
    // when / then
    expect(container.querySelector('.neon-chip-input__container--primary')).toBeDefined();
    expect(container.querySelector('.neon-chip-input__container--m')).toBeDefined();
    expect(container.querySelector('.neon-chip-input__input input')?.getAttribute('placeholder')).toEqual(placeholder);
  });

  it('renders with color', async () => {
    // given
    const { container, rerender } = harness;
    await rerender({ color: NeonFunctionalColor.Brand });
    // when / then
    expect(container.querySelector('.neon-chip-input__container--brand')).toBeDefined();
  });

  it('renders with size', async () => {
    // given
    const { container, rerender } = harness;
    await rerender({ size: NeonSize.Large });
    // when / then
    expect(container.querySelector('.neon-chip-input__container--l')).toBeDefined();
  });

  it('renders disabled', async () => {
    // given
    const { container, rerender } = harness;
    await rerender({ disabled: true });
    // when / then
    expect(container.querySelector('.neon-chip-input__container--disabled')).toBeDefined();
    expect((container.querySelector('.neon-chip-input__input input') as HTMLInputElement)?.disabled).toBe(true);
  });

  it('renders with existing chips', async () => {
    // given
    const modelValue: NeonChipInputItem[] = [
      { key: 'chip1', label: 'test@example.com' },
      { key: 'chip2', label: 'user@domain.com', chipColor: NeonFunctionalColor.Brand },
    ];
    const { container, rerender } = harness;
    await rerender({ modelValue });
    // when / then
    expect(container.querySelectorAll('.neon-chip')).toHaveLength(2);
    expect(container.querySelector('.neon-chip')?.textContent).toContain('test@example.com');
    expect(container.querySelector('.neon-chip--brand')).toBeDefined();
  });

  it('adds chip on comma input', async () => {
    // given
    const { container, emitted } = harness;
    const input = container.querySelector('.neon-chip-input__input input') as HTMLInputElement;
    // when
    input.value = 'test@example.com,';
    await fireEvent.input(input);
    // then
    expect(emitted()['update:modelValue'][0][0]).toHaveLength(1);
    expect(emitted()['update:modelValue'][0][0][0].label).toBe('test@example.com');
  });

  it('adds chip with chipColor prop', async () => {
    // given
    const { container, emitted, rerender } = harness;
    await rerender({ chipColor: NeonFunctionalColor.Success });
    const input = container.querySelector('.neon-chip-input__input input') as HTMLInputElement;
    // when
    input.value = 'test@example.com,';
    await fireEvent.input(input);
    // then
    expect(emitted()['update:modelValue'][0][0]).toHaveLength(1);
    expect(emitted()['update:modelValue'][0][0][0].label).toBe('test@example.com');
    expect(emitted()['update:modelValue'][0][0][0].chipColor).toBe(NeonFunctionalColor.Success);
  });

  it('adds chip with default primary color when chipColor prop is not provided', async () => {
    // given
    const { container, emitted } = harness;
    const input = container.querySelector('.neon-chip-input__input input') as HTMLInputElement;
    // when
    input.value = 'test@example.com,';
    await fireEvent.input(input);
    // then
    expect(emitted()['update:modelValue'][0][0]).toHaveLength(1);
    expect(emitted()['update:modelValue'][0][0][0].label).toBe('test@example.com');
    expect(emitted()['update:modelValue'][0][0][0].chipColor).toBe(NeonFunctionalColor.Primary);
  });

  it('adds chip on Enter when enterSeparated is true', async () => {
    // given
    const { container, emitted, rerender } = harness;
    await rerender({ enterSeparated: true });
    const input = container.querySelector('.neon-chip-input__input input') as HTMLInputElement;
    // when
    input.value = 'test@example.com';
    await fireEvent.input(input);
    await fireEvent.keyDown(input, { key: 'Enter' });
    // then
    expect(emitted()['update:modelValue'][0][0]).toHaveLength(1);
    expect(emitted()['update:modelValue'][0][0][0].label).toBe('test@example.com');
  });

  it('adds chip with chipColor on Enter when enterSeparated is true', async () => {
    // given
    const { container, emitted, rerender } = harness;
    await rerender({ enterSeparated: true, chipColor: NeonFunctionalColor.Warn });
    const input = container.querySelector('.neon-chip-input__input input') as HTMLInputElement;
    // when
    input.value = 'test@example.com';
    await fireEvent.input(input);
    await fireEvent.keyDown(input, { key: 'Enter' });
    // then
    expect(emitted()['update:modelValue'][0][0]).toHaveLength(1);
    expect(emitted()['update:modelValue'][0][0][0].label).toBe('test@example.com');
    expect(emitted()['update:modelValue'][0][0][0].chipColor).toBe(NeonFunctionalColor.Warn);
  });

  it('does not add chip on delimiter when delimiterSeparated is false', async () => {
    // given
    const { container, emitted, rerender } = harness;
    await rerender({ delimiterSeparated: false });
    const input = container.querySelector('.neon-chip-input__input input') as HTMLInputElement;
    // when
    input.value = 'test@example.com,';
    await fireEvent.input(input);
    // then
    expect(emitted()['update:modelValue']).toBeUndefined();
  });

  it('processes multiple delimiter-separated values on paste', async () => {
    // given
    const { container, emitted } = harness;
    const input = container.querySelector('.neon-chip-input__input input') as HTMLInputElement;
    // when
    input.value = 'test1@example.com, test2@example.net, test3@example.org';
    await fireEvent.input(input);
    // then
    expect(emitted()['update:modelValue'][0][0]).toHaveLength(2);
    expect(emitted()['update:modelValue'][0][0][0].label).toBe('test1@example.com');
    expect(emitted()['update:modelValue'][0][0][1].label).toBe('test2@example.net');
  });

  it('processes multiple delimiter-separated values with chipColor', async () => {
    // given
    const { container, emitted, rerender } = harness;
    await rerender({ chipColor: NeonFunctionalColor.Error });
    const input = container.querySelector('.neon-chip-input__input input') as HTMLInputElement;
    // when
    input.value = 'test1@example.com, test2@example.net, test3@example.org';
    await fireEvent.input(input);
    // then
    expect(emitted()['update:modelValue'][0][0]).toHaveLength(2);
    expect(emitted()['update:modelValue'][0][0][0].label).toBe('test1@example.com');
    expect(emitted()['update:modelValue'][0][0][0].chipColor).toBe(NeonFunctionalColor.Error);
    expect(emitted()['update:modelValue'][0][0][1].label).toBe('test2@example.net');
    expect(emitted()['update:modelValue'][0][0][1].chipColor).toBe(NeonFunctionalColor.Error);
  });

  it('uses custom delimiter', async () => {
    // given
    const { container, emitted, rerender } = harness;
    await rerender({ delimiter: ';' });
    const input = container.querySelector('.neon-chip-input__input input') as HTMLInputElement;
    // when
    input.value = 'test1@example.com;test2@example.net;test3@example.org';
    await fireEvent.input(input);
    // then
    expect(emitted()['update:modelValue'][0][0]).toHaveLength(2);
    expect(emitted()['update:modelValue'][0][0][0].label).toBe('test1@example.com');
    expect(emitted()['update:modelValue'][0][0][1].label).toBe('test2@example.net');
  });

  it('handles empty values in batch processing', async () => {
    // given
    const { container, emitted } = harness;
    const input = container.querySelector('.neon-chip-input__input input') as HTMLInputElement;
    // when
    input.value = 'test1@example.com,, test2@example.net,';
    await fireEvent.input(input);
    // then
    expect(emitted()['update:modelValue'][0][0]).toHaveLength(2);
    expect(emitted()['update:modelValue'][0][0][0].label).toBe('test1@example.com');
    expect(emitted()['update:modelValue'][0][0][1].label).toBe('test2@example.net');
  });

  it('validates input with validation function in batch processing', async () => {
    // given
    const validateItem = vi.fn().mockReturnValueOnce(true).mockReturnValueOnce('Invalid email');
    const { container, emitted, rerender } = harness;
    await rerender({ validateItem });
    const input = container.querySelector('.neon-chip-input__input input') as HTMLInputElement;
    // when
    input.value = 'valid@example.com,invalid-email,another@example.com,';
    await fireEvent.input(input);
    // then
    expect(validateItem).toHaveBeenCalledTimes(2);
    expect(validateItem).toHaveBeenCalledWith('valid@example.com');
    expect(validateItem).toHaveBeenCalledWith('invalid-email');
    expect(emitted()['validation-error'][0]).toEqual(['Invalid email']);
    expect(emitted()['update:modelValue']).toBeUndefined();
  });

  it('prevents duplicate chips in batch processing', async () => {
    // given
    const { container, emitted } = harness;
    const input = container.querySelector('.neon-chip-input__input input') as HTMLInputElement;
    // when
    input.value = 'test@example.com,test@example.com,';
    await fireEvent.input(input);
    // then
    expect(emitted()['validation-error'][0]).toEqual(['Value already exists']);
    expect(emitted()['update:modelValue']).toBeUndefined();
  });

  it('prevents duplicate chips with existing chips in batch processing', async () => {
    // given
    const modelValue: NeonChipInputItem[] = [{ key: 'chip1', label: 'existing@example.com' }];
    const { container, emitted, rerender } = harness;
    await rerender({ modelValue });
    const input = container.querySelector('.neon-chip-input__input input') as HTMLInputElement;
    // when
    input.value = 'new@example.com,existing@example.com,';
    await fireEvent.input(input);
    // then
    expect(emitted()['validation-error'][0]).toEqual(['Value already exists']);
    expect(emitted()['update:modelValue']).toBeUndefined();
  });

  it('prevents duplicate chips (case-insensitive) in batch processing', async () => {
    // given
    const { container, emitted } = harness;
    const input = container.querySelector('.neon-chip-input__input input') as HTMLInputElement;
    // when
    input.value = 'test@example.com,TEST@EXAMPLE.COM,';
    await fireEvent.input(input);
    // then
    expect(emitted()['validation-error'][0]).toEqual(['Value already exists']);
    expect(emitted()['update:modelValue']).toBeUndefined();
  });

  it('trims whitespace in batch processing', async () => {
    // given
    const { container, emitted } = harness;
    const input = container.querySelector('.neon-chip-input__input input') as HTMLInputElement;
    // when
    input.value = ' test1@example.com , test2@example.net , test3@example.org';
    await fireEvent.input(input);
    // then
    expect(emitted()['update:modelValue'][0][0]).toHaveLength(2);
    expect(emitted()['update:modelValue'][0][0][0].label).toBe('test1@example.com');
    expect(emitted()['update:modelValue'][0][0][1].label).toBe('test2@example.net');
  });

  it('validates input with validation function', async () => {
    // given
    const validateItem = vi.fn().mockReturnValue('Invalid email');
    const { container, emitted, rerender } = harness;
    await rerender({ validateItem });
    const input = container.querySelector('.neon-chip-input__input input') as HTMLInputElement;
    // when
    input.value = 'invalid-email,';
    await fireEvent.input(input);
    // then
    expect(validateItem).toHaveBeenCalledWith('invalid-email');
    expect(emitted()['validation-error'][0]).toEqual(['Invalid email']);
    expect(emitted()['update:modelValue']).toBeUndefined();
  });

  it('prevents duplicate chips', async () => {
    // given
    const modelValue: NeonChipInputItem[] = [{ key: 'chip1', label: 'test@example.com' }];
    const { container, emitted, rerender } = harness;
    await rerender({ modelValue });
    const input = container.querySelector('.neon-chip-input__input input') as HTMLInputElement;
    // when
    input.value = 'test@example.com,';
    await fireEvent.input(input);
    // then
    expect(emitted()['validation-error'][0]).toEqual(['Value already exists']);
    expect(emitted()['update:modelValue']).toBeUndefined();
  });

  it('prevents duplicate chips (case-insensitive)', async () => {
    // given
    const modelValue: NeonChipInputItem[] = [{ key: 'chip1', label: 'test@example.com' }];
    const { container, emitted, rerender } = harness;
    await rerender({ modelValue });
    const input = container.querySelector('.neon-chip-input__input input') as HTMLInputElement;
    // when
    input.value = 'TEST@EXAMPLE.COM,';
    await fireEvent.input(input);
    // then
    expect(emitted()['validation-error'][0]).toEqual(['Value already exists']);
    expect(emitted()['update:modelValue']).toBeUndefined();
  });

  it('removes chip when close button is clicked', async () => {
    // given
    const modelValue: NeonChipInputItem[] = [
      { key: 'chip1', label: 'test@example.com' },
      { key: 'chip2', label: 'user@domain.com' },
    ];
    const { container, emitted, rerender } = harness;
    await rerender({ modelValue });
    // when
    await fireEvent.click(container.querySelector('.neon-chip .neon-icon')!);
    // then
    expect(emitted()['update:modelValue'][0][0]).toHaveLength(1);
    expect(emitted()['update:modelValue'][0][0][0].label).toBe('user@domain.com');
  });

  it('clears validation error when removing chip', async () => {
    // given
    const validateItem = vi.fn().mockReturnValue('Invalid email');
    const modelValue: NeonChipInputItem[] = [{ key: 'chip1', label: 'test@example.com' }];
    const { container, rerender } = harness;
    await rerender({ modelValue, validateItem });

    const input = container.querySelector('.neon-chip-input__input input') as HTMLInputElement;
    input.value = 'invalid-email,';
    await fireEvent.input(input);

    expect(container.querySelector('.neon-chip-input__error')?.textContent).toBe('Invalid email');

    // when
    await fireEvent.click(container.querySelector('.neon-chip .neon-icon')!);

    // then
    expect(container.querySelector('.neon-chip-input__error')).toBeNull();
  });

  it('does not process Enter key when enterSeparated is false', async () => {
    // given
    const { container, emitted } = harness;
    const input = container.querySelector('.neon-chip-input__input input') as HTMLInputElement;
    // when
    input.value = 'test@example.com';
    await fireEvent.input(input);
    await fireEvent.keyDown(input, { key: 'Enter' });
    // then
    expect(emitted()['update:modelValue']).toBeUndefined();
  });

  it('shows error state when validation fails', async () => {
    // given
    const { container, rerender } = harness;
    await rerender({ state: NeonState.Error, errorMessage: 'Validation failed' });
    // when / then
    expect(container.querySelector('.neon-chip-input__container--error')).toBeDefined();
    expect(container.querySelector('.neon-chip-input__error')?.textContent).toBe('Validation failed');
  });

  it('shows computed error state when validation error exists', async () => {
    // given
    const validateItem = vi.fn().mockReturnValue('Invalid email');
    const { container, rerender } = harness;
    await rerender({ validateItem });
    const input = container.querySelector('.neon-chip-input__input input') as HTMLInputElement;
    // when
    input.value = 'invalid-email,';
    await fireEvent.input(input);
    // then
    expect(container.querySelector('.neon-chip-input__container--error')).toBeDefined();
    expect(container.querySelector('.neon-chip-input__error')?.textContent).toBe('Invalid email');
  });

  it('clears validation error when typing', async () => {
    // given
    const validateItem = vi.fn().mockReturnValue('Invalid email');
    const { container, rerender } = harness;
    await rerender({ validateItem });
    const input = container.querySelector('.neon-chip-input__input input') as HTMLInputElement;
    input.value = 'invalid-email,';
    await fireEvent.input(input);
    // when
    input.value = 'valid@example.com';
    await fireEvent.input(input);
    // then
    expect(container.querySelector('.neon-chip-input__error')).toBeNull();
  });

  it('handles boolean validation result', async () => {
    // given
    const validateItem = vi.fn().mockReturnValue(false);
    const { container, emitted, rerender } = harness;
    await rerender({ validateItem });
    const input = container.querySelector('.neon-chip-input__input input') as HTMLInputElement;
    // when
    input.value = 'invalid-email,';
    await fireEvent.input(input);
    // then
    expect(emitted()['validation-error'][0]).toEqual(['Invalid value']);
    expect(emitted()['update:modelValue']).toBeUndefined();
  });

  it('emits focus event when input gains focus', async () => {
    // given
    const { container, emitted } = harness;
    const input = container.querySelector('.neon-chip-input__input input') as HTMLInputElement;
    // when
    await fireEvent.focus(input);
    // then
    expect(emitted()['focus']).toBeDefined();
    expect(emitted()['focus']).toHaveLength(1);
  });

  it('emits blur event when input loses focus', async () => {
    // given
    const { container, emitted } = harness;
    const input = container.querySelector('.neon-chip-input__input input') as HTMLInputElement;
    // when
    await fireEvent.blur(input);
    // then
    expect(emitted()['blur']).toBeDefined();
    expect(emitted()['blur']).toHaveLength(1);
  });
});
