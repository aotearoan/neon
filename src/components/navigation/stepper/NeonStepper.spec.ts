import type { RenderResult } from '@testing-library/vue';
import { fireEvent, render } from '@testing-library/vue';
import NeonStepper from './NeonStepper.vue';
import { NeonFunctionalColor } from '@/model/common/color/NeonFunctionalColor';
import { beforeEach, describe, expect, it } from 'vitest';

describe('NeonStepper.vue', () => {
  let harness: RenderResult;

  beforeEach(() => {
    harness = render(NeonStepper, {
      props: {
        steps: ['Parties', 'Artwork', 'Additional Terms', 'Duration', 'Review'],
        completedIndex: 3,
        modelValue: 2,
      },
    });
  });

  it('matches snapshot', () => {
    const { html } = harness;
    expect(html()).toMatchSnapshot();
  });

  it('emits update when clicking on previous step', async () => {
    const { emitted, getByText } = harness;

    await fireEvent.click(getByText('Artwork'));
    expect(emitted()['update:modelValue']).toEqual([[1]]);
  });

  it('emits update when keydown on previous step', async () => {
    const { emitted, container } = harness;

    await fireEvent.keyDown(container.querySelectorAll<HTMLDivElement>('.neon-stepper__step-indicator')[1], {
      key: 'Enter',
      code: 'Enter',
    });
    expect(emitted()['update:modelValue']).toEqual([[1]]);
  });

  it('renders in default color', () => {
    const { container } = harness;
    expect(container.querySelector('.neon-stepper--primary')).toBeDefined();
  });

  it('renders alternative color', async () => {
    const { container, rerender } = harness;
    await rerender({ color: NeonFunctionalColor.Error });
    expect(container.querySelector('.neon-stepper--error')).toBeDefined();
  });

  it('does not emit input when clicking on active step', async () => {
    const { emitted, getByText } = harness;

    await fireEvent.click(getByText('Additional Terms'));
    expect(emitted()['update:modelValue']).toBeUndefined();
  });

  it('does not emit input when clicking on future step', async () => {
    const { emitted, getByText } = harness;

    await fireEvent.click(getByText('Review'));
    expect(emitted()['update:modelValue']).toBeUndefined();
  });
});
