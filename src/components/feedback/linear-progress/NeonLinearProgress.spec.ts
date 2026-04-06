import { render } from '@testing-library/vue';
import NeonLinearProgress from './NeonLinearProgress.vue';
import { NeonFunctionalColor } from '@/model/common/color/NeonFunctionalColor';
import { NeonSize } from '@/model/common/size/NeonSize';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

describe('NeonLinearProgress', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders output with total', async () => {
    const { getByText, html } = render(NeonLinearProgress, {
      props: { modelValue: 9, total: 42 },
    });
    getByText('0 / 42');
    await vi.advanceTimersByTimeAsync(1000);
    getByText('9 / 42');
    const result = html();
    expect(result).toMatch('aria-valuemin="0"');
    expect(result).toMatch('aria-valuenow="9"');
    expect(result).toMatch('aria-valuemax="42"');
  });

  it('renders indicator width', async () => {
    const { html } = render(NeonLinearProgress, {
      props: { modelValue: 10, total: 40 },
    });
    await vi.advanceTimersByTimeAsync(1000);
    expect(html()).toMatch('width: 25%;');
  });

  it('renders output as %', async () => {
    const { getByText, html } = render(NeonLinearProgress, {
      props: { modelValue: 0.425 },
    });
    expect(html()).toMatch('width: 0%;');
    await vi.advanceTimersByTimeAsync(2000);
    expect(html()).toMatch('width: 42.5%;');
    getByText('42.5%');
  });

  it('renders output as % with locale', async () => {
    const { getByText, html } = render(NeonLinearProgress, {
      props: { modelValue: 0.425, locale: 'de-DE' },
    });
    expect(html()).toMatch('width: 0%;');
    await vi.advanceTimersByTimeAsync(2000);
    expect(html()).toMatch('width: 42.5%;');
    getByText('42,5%');
  });

  it('renders label', () => {
    const { getByText } = render(NeonLinearProgress, {
      props: { modelValue: 0.4, label: 'XDD' },
    });
    getByText('XDD');
  });

  it('renders color override', () => {
    const { html } = render(NeonLinearProgress, {
      props: { modelValue: 0.4, color: NeonFunctionalColor.Brand },
    });
    expect(html()).toMatch('neon-linear-progress--brand');
  });

  it('renders alternate color override', () => {
    const { html } = render(NeonLinearProgress, {
      props: { modelValue: 0.4, alternateColor: NeonFunctionalColor.Brand },
    });
    expect(html()).toMatch('neon-linear-progress--alternate-color-brand');
  });

  it('renders size override', () => {
    const { html } = render(NeonLinearProgress, {
      props: { modelValue: 0.4, size: NeonSize.Large },
    });
    expect(html()).toMatch('neon-linear-progress--l');
  });

  it('renders completed icon', async () => {
    const { html } = render(NeonLinearProgress, {
      props: { modelValue: 1, decimals: 2, completedIcon: 'check' },
    });
    await vi.advanceTimersByTimeAsync(3000);
    expect(html()).toMatch('neon-linear-progress__indicator--completed');
    expect(html()).toMatch('neon-icon');
  });

  it('renders completed icon color override', async () => {
    const { html } = render(NeonLinearProgress, {
      props: {
        modelValue: 1,
        decimals: 2,
        completedIcon: 'check',
        completedIconColor: NeonFunctionalColor.LowContrast,
      },
    });
    await vi.advanceTimersByTimeAsync(3000);
    expect(html()).toMatch('neon-icon--low-contrast');
  });

  it('renders completed icon alternate color override', async () => {
    const { html } = render(NeonLinearProgress, {
      props: { modelValue: 1, decimals: 2, completedIcon: 'check', alternateColor: NeonFunctionalColor.LowContrast },
    });
    await vi.advanceTimersByTimeAsync(3000);
    expect(html()).toMatch('neon-icon--low-contrast');
  });
});
