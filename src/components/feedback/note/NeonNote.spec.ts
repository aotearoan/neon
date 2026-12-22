import type { RenderResult } from '@testing-library/vue';
import { fireEvent, render } from '@testing-library/vue';
import NeonNote from './NeonNote.vue';
import { NeonNoteColor } from '@/model/feedback/note/NeonNoteColor';
import { beforeEach, describe, expect, it } from 'vitest';

describe('NeonNote', () => {
  let harness: RenderResult;

  beforeEach(() => {
    harness = render(NeonNote, { props: {}, slots: { default: '<p>test</p>' } });
  });

  it('renders correct color class', async () => {
    const { html, rerender } = harness;
    await rerender({ color: NeonNoteColor.Error });
    // when / then
    expect(html()).toMatch('neon-note--error');
  });

  it('renders with title', async () => {
    const { container, getByText, rerender } = harness;
    const title = 'test title';
    await rerender({ title });
    // when / then
    getByText('test title');
    expect(container.querySelector('.neon-note--with-title')).toBeDefined();
  });

  it('renders with title only', () => {
    const title = 'test title';
    const { container } = render(NeonNote, { props: { title } });
    // when / then
    expect(container.querySelector('.neon-note--with-title-only')).toBeDefined();
  });

  it('clicking close emits close event', async () => {
    const { container, emitted, rerender } = harness;
    await rerender({ closable: true, color: NeonNoteColor.Error });
    await fireEvent.click(container.querySelector('.neon-note__close')!);
    // when / then
    expect(emitted()['close-note']).toBeDefined();
  });

  it('space keydown on close emits close event', async () => {
    const { container, emitted, rerender } = harness;
    await rerender({ closable: true, color: NeonNoteColor.Error });
    await fireEvent.keyDown(container.querySelector('.neon-note__close')!, {
      key: 'Space',
      code: 'Space',
    });
    // when / then
    expect(emitted()['close-note']).toBeDefined();
  });

  it('enter keydown on close emits close event', async () => {
    const { container, emitted, rerender } = harness;
    await rerender({ closable: true, color: NeonNoteColor.Error });
    await fireEvent.keyDown(container.querySelector('.neon-note__close')!, {
      key: 'Enter',
      code: 'Enter',
    });
    // when / then
    expect(emitted()['close-note']).toBeDefined();
  });

  it('close button missing when closable = false', async () => {
    const { html, rerender } = harness;
    await rerender({ closable: false, color: NeonNoteColor.Error });
    // when / then
    expect(html()).not.toMatch('neon-note__close');
  });

  it('renders default slot contents', async () => {
    const { html, rerender } = harness;
    await rerender({ color: NeonNoteColor.Error });
    // when / then
    expect(html()).toMatch('<p>test</p>');
  });
});
