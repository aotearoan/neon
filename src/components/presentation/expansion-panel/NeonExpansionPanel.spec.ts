import { NeonFunctionalColor } from '@/model/common/color/NeonFunctionalColor';
import { NeonHorizontalPosition } from '@/model/common/position/NeonHorizontalPosition';
import { NeonSize } from '@/model/common/size/NeonSize';
import { NeonVerticalPosition } from '@/model/common/position/NeonVerticalPosition';
import type { RenderResult } from '@testing-library/vue';
import { fireEvent, render } from '@testing-library/vue';
import NeonExpansionPanel from './NeonExpansionPanel.vue';
import { beforeEach, describe, expect, it, vi } from 'vitest';

describe('NeonExpansionPanel', () => {
  const content = 'lol';
  const label = 'xdd';
  let harness: RenderResult;

  describe('invalid cases', () => {
    it('should log an error when label or header is not provided', () => {
      const spy = vi.spyOn(console, 'error');
      harness = render(NeonExpansionPanel, {
        props: { modelValue: false },
        slots: { default: `<p>${content}</p>` },
      });
      expect(spy).toHaveBeenCalled();
    });

    it('should render a custom header', () => {
      const { container } = render(NeonExpansionPanel, {
        props: { modelValue: false },
        slots: { header: `<p>${content}</p>` },
      });
      expect(container.querySelector('.neon-expansion-panel--custom-header')).toBeDefined();
    });
  });

  describe('valid cases', () => {
    beforeEach(() => {
      harness = render(NeonExpansionPanel, {
        props: { label, modelValue: false },
        slots: { default: `<p>${content}</p>` },
      });
    });

    it('renders default slot content', () => {
      // given
      const { container } = harness;
      // when / then
      expect(container.querySelector('.neon-expansion-panel__content p')?.textContent).toEqual(content);
    });

    it('renders label', () => {
      // given
      const { container } = harness;
      // when / then
      expect(container.querySelector('.neon-expansion-panel__label')?.textContent).toEqual(label);
    });

    it('renders closed', () => {
      // given
      const { container } = harness;
      // when / then
      expect(container.querySelector('.neon-expansion-panel--expanded')).toBeNull();
      expect(container.querySelector('.neon-expansion-panel__content')?.getAttribute('style')).toEqual(
        'display: none;',
      );
      expect(container.querySelector('.neon-expansion-indicator--expanded')).toBeNull();
    });

    it('renders open', async () => {
      // given
      const { container, rerender } = harness;
      await rerender({ modelValue: true });
      // when / then
      expect(container.querySelector('.neon-expansion-panel--expanded')).toBeDefined();
      expect(container.querySelector('.neon-expansion-panel--expanded')?.getAttribute('aria-expanded')).toEqual('true');
      expect(container.querySelector('.neon-expansion-panel__content')?.getAttribute('style')).toBeFalsy();
      expect(container.querySelector('.neon-expansion-indicator--expanded')).toBeDefined();
    });

    it('renders id', async () => {
      // given
      const id = 'xd';
      const { container, rerender } = harness;
      await rerender({ id });
      // when / then
      expect(container.querySelector('.neon-expansion-panel__header')?.getAttribute('aria-controls')).toEqual(id);
      expect(container.querySelector('.neon-expansion-panel__content')?.id).toEqual(id);
    });

    it('renders no icon', () => {
      // given
      const { container } = harness;
      // when / then
      expect(container.querySelector('.neon-expansion-panel__label-container .neon-icon')).toBeNull();
    });

    it('renders icon', async () => {
      // given
      const icon = 'close';
      const { container, rerender } = harness;
      await rerender({ icon });
      // when / then
      expect(container.querySelector('.neon-expansion-panel__label-container .neon-icon')).toBeDefined();
    });

    it('renders default no indent', () => {
      // given
      const { container } = harness;
      // when / then
      expect(container.querySelector('.neon-expansion-panel--indented')).toBeNull();
    });

    it('renders indented', async () => {
      // given
      const { container, rerender } = harness;
      await rerender({ indent: true });
      // when / then
      expect(container.querySelector('.neon-expansion-panel--indented')).toBeDefined();
    });

    it('renders default position', () => {
      // given
      const { container } = harness;
      // when / then
      expect(container.querySelector('.neon-expansion-panel--top')).toBeDefined();
    });

    it('renders position', async () => {
      // given
      const position = NeonVerticalPosition.Bottom;
      const { container, rerender } = harness;
      await rerender({ position });
      // when / then
      expect(container.querySelector('.neon-expansion-panel--bottom')).toBeDefined();
    });

    it('renders indicator position', async () => {
      // given
      const indicatorPosition = NeonHorizontalPosition.Left;
      const { container, rerender } = harness;
      await rerender({ indicatorPosition });
      // when / then
      expect(container.querySelector(`.neon-expansion-panel__header--${indicatorPosition}`)).toBeDefined();
    });

    it('renders default size', () => {
      // given
      const { container } = harness;
      // when / then
      expect(container.querySelector('.neon-expansion-panel--m')).toBeDefined();
    });

    it('renders size', async () => {
      // given
      const size = NeonSize.Large;
      const { container, rerender } = harness;
      await rerender({ size });
      // when / then
      expect(container.querySelector('.neon-expansion-panel--l')).toBeDefined();
    });

    it('renders default full width', () => {
      // given
      const { container } = harness;
      // when / then
      expect(container.querySelector('.neon-expansion-panel--full-width')).toBeNull();
    });

    it('renders full width', async () => {
      // given
      const fullWidth = true;
      const { container, rerender } = harness;
      await rerender({ fullWidth });
      // when / then
      expect(container.querySelector('.neon-expansion-panel--full-width')).toBeDefined();
    });

    it('renders default color', async () => {
      // given
      const icon = 'close';
      const { container, rerender } = harness;
      await rerender({ icon });
      // when / then
      expect(container.querySelector('.neon-expansion-panel--low-contrast')).toBeDefined();
      expect(container.querySelector('.neon-expansion-indicator--low-contrast')).toBeDefined();
      expect(container.querySelector('.neon-expansion-panel__label-container .neon-icon--low-contrast')).toBeDefined();
    });

    it('renders color', async () => {
      // given
      const icon = 'close';
      const color = NeonFunctionalColor.Primary;
      const { container, rerender } = harness;
      await rerender({ icon, color });
      // when / then
      expect(container.querySelector('.neon-expansion-panel--primary')).toBeDefined();
      expect(container.querySelector('.neon-expansion-indicator--primary')).toBeDefined();
      expect(container.querySelector('.neon-expansion-panel__label-container .neon-icon--primary')).toBeDefined();
    });

    it('renders not disabled', async () => {
      // given
      const icon = 'close';
      const { container, rerender } = harness;
      await rerender({ icon });
      // when / then
      expect(container.querySelector('.neon-expansion-panel--disabled')).toBeNull();
      expect(container.querySelector('.neon-expansion-panel')?.getAttribute('aria-disabled')).toEqual('false');
      expect(container.querySelector('.neon-expansion-indicator--disabled')).toBeNull();
      expect(container.querySelector('.neon-expansion-panel__label-container .neon-icon--disabled')).toBeNull();
    });

    it('renders disabled', async () => {
      // given
      const icon = 'close';
      const disabled = true;
      const { container, rerender } = harness;
      await rerender({ icon, disabled });
      // when / then
      expect(container.querySelector('.neon-expansion-panel--disabled')).toBeDefined();
      expect(container.querySelector('.neon-expansion-panel')?.getAttribute('aria-disabled')).toEqual('true');
      expect(container.querySelector('.neon-expansion-indicator--disabled')).toBeDefined();
      expect(container.querySelector('.neon-expansion-panel__label-container .neon-icon--disabled')).toBeDefined();
    });

    it('emits input event false', async () => {
      // given
      const { emitted, getByText, rerender } = harness;
      await rerender({ modelValue: true });
      // when
      await fireEvent.click(getByText(label));
      // then
      expect(emitted()['update:modelValue'][0]).toEqual([false]);
    });

    it('emits input event true', async () => {
      // given
      const { emitted, getByText } = harness;
      // when
      await fireEvent.click(getByText(label));
      // then
      expect(emitted()['update:modelValue'][0]).toEqual([true]);
    });

    it('emits input event space', async () => {
      // given
      const { emitted, getByText } = harness;
      // when
      await fireEvent.keyDown(getByText(label), { key: 'Space', code: 'Space' });
      // then
      expect(emitted()['update:modelValue'][0]).toEqual([true]);
    });

    it('emits input event enter', async () => {
      // given
      const { emitted, getByText } = harness;
      // when
      await fireEvent.keyDown(getByText(label), { key: 'Enter', code: 'Enter' });
      // then
      expect(emitted()['update:modelValue'][0]).toEqual([true]);
    });

    it('does not emit input event when disabled', async () => {
      // given
      const { emitted, getByText, rerender } = harness;
      await rerender({ disabled: true });
      // when
      await fireEvent.click(getByText(label));
      // then
      expect(emitted()['update:modelValue']).toBeUndefined();
    });
  });
});
