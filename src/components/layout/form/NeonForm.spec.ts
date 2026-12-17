import { nextTick } from 'vue';
import type { RenderResult } from '@testing-library/vue';
import { render } from '@testing-library/vue';
import NeonForm from './NeonForm.vue';
import { NeonFormButtonPositionType } from '@/model/layout/form/NeonFormButtonPositionType';
import { NeonLayoutSize } from '@/model/common/layout/NeonLayoutSize';
import { NeonDebounceUtils } from '@/utils/common/debounce/NeonDebounceUtils';

describe('NeonForm', () => {
  const originalInnerHeight = window.innerHeight;
  let harness: RenderResult;

  const createRect = (top: number, height: number): DOMRect =>
    ({
      x: 0,
      y: top,
      width: 0,
      height,
      top,
      right: 0,
      bottom: top + height,
      left: 0,
      toJSON: () => ({}),
    }) as DOMRect;

  beforeEach(() => {
    harness = render(NeonForm, {
      props: {},
      slots: {
        content: '<p>form content</p>',
        actions: '<button type="button">Save</button>',
      },
    });
  });

  afterEach(() => {
    Object.defineProperty(window, 'innerHeight', {
      configurable: true,
      value: originalInnerHeight,
    });
  });

  it('renders content slot contents', () => {
    // given
    const { html } = harness;
    // when / then
    expect(html()).toMatch('<p>form content</p>');
  });

  it('renders actions slot contents', () => {
    // given
    const { html } = harness;
    // when / then
    expect(html()).toMatch('<button type="button">Save</button>');
  });

  it('renders actions in a div by default', () => {
    // given
    const { container } = harness;
    // when / then
    expect(container.querySelector('.neon-form__actions-container')).not.toBeNull();
    expect(container.querySelector('.neon-form__actions-container--sticky')).toBeNull();
  });

  it('renders default stack gap', () => {
    // given
    const { html } = harness;
    // when / then
    expect(html()).toMatch('neon-stack--gap-l');
  });

  it('renders custom stack gap', async () => {
    // given
    const { html, rerender } = harness;
    await rerender({ gap: NeonLayoutSize.Small });
    // when / then
    expect(html()).toMatch('neon-stack--gap-s');
  });

  it('renders full height modifier when fullHeight is enabled', async () => {
    // given
    const { container, rerender } = harness;

    // when
    await rerender({ fullHeight: true });

    // then
    expect(container.querySelector('.neon-form--full-height')).not.toBeNull();
  });

  it('uses the debounce utility for overflow updates', () => {
    // given
    const debounceSpy = vi.spyOn(NeonDebounceUtils, 'debounce');

    // when
    render(NeonForm, {
      slots: {
        content: '<p>form content</p>',
        actions: '<button type="button">Save</button>',
      },
    });

    // then
    expect(debounceSpy).toHaveBeenCalledWith(expect.any(Function), 100);
  });

  it('renders sticky actions when buttonPositionType is sticky', async () => {
    // given
    const { container, rerender } = harness;
    await rerender({ buttonPositionType: NeonFormButtonPositionType.Sticky });
    // when / then
    expect(container.querySelector('.neon-form__actions-container--sticky')).not.toBeNull();
  });

  it('renders sticky actions when buttonPositionType is auto and content overflows the form height', async () => {
    // given
    vi.useFakeTimers();
    const { container } = harness;
    const form = container.querySelector('.neon-form') as HTMLElement;
    const content = container.querySelector('.neon-form__content') as HTMLElement;
    const actions = container.querySelector('.neon-form__actions') as HTMLElement;

    form.getBoundingClientRect = vi.fn(() => createRect(40, 180));
    content.getBoundingClientRect = vi.fn(() => createRect(0, 150));
    actions.getBoundingClientRect = vi.fn(() => createRect(0, 40));

    // when
    window.dispatchEvent(new Event('resize'));
    vi.advanceTimersByTime(100);
    await nextTick();
    await nextTick();

    // then
    expect(container.querySelector('.neon-form__actions-container--sticky')).not.toBeNull();

    vi.useRealTimers();
  });

  it('does not render sticky actions when buttonPositionType is auto and content fits inside the form height', async () => {
    // given
    vi.useFakeTimers();
    const { container } = harness;
    const form = container.querySelector('.neon-form') as HTMLElement;
    const content = container.querySelector('.neon-form__content') as HTMLElement;
    const actions = container.querySelector('.neon-form__actions') as HTMLElement;

    form.getBoundingClientRect = vi.fn(() => createRect(40, 260));
    content.getBoundingClientRect = vi.fn(() => createRect(0, 150));
    actions.getBoundingClientRect = vi.fn(() => createRect(0, 40));

    // when
    window.dispatchEvent(new Event('resize'));
    vi.advanceTimersByTime(100);
    await nextTick();
    await nextTick();

    // then
    expect(container.querySelector('.neon-form__actions-container--sticky')).toBeNull();

    vi.useRealTimers();
  });

  it('does not render sticky actions when buttonPositionType is free', async () => {
    // given
    const { container, rerender } = harness;
    await rerender({ buttonPositionType: NeonFormButtonPositionType.Free });

    // when / then
    expect(container.querySelector('.neon-form__actions-container--sticky')).toBeNull();
  });

  it('prevents default submit and emits submitted', async () => {
    // given
    const { container, emitted } = harness;
    const form = container.querySelector('.neon-form') as HTMLFormElement;

    // when
    await form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));

    // then
    expect(emitted().submitted).toEqual([[]]);
  });

  it('does not render an actions container without the actions slot', () => {
    // given
    const { container } = render(NeonForm, {
      slots: {
        content: '<p>form content</p>',
      },
    });
    // when / then
    expect(container.querySelector('.neon-form__actions-container')).toBeNull();
  });
});
