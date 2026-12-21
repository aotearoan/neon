import type { RenderResult } from '@testing-library/vue';
import { render } from '@testing-library/vue';
import NeonIcon from './NeonIcon.vue';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { NeonIconColor } from '@/model/presentation/icon/NeonIconColor';

describe('NeonIcon', () => {
  const name = 'check';
  const color = NeonIconColor.Warn;

  let harness: RenderResult;

  beforeEach(() => {
    harness = render(NeonIcon, { props: { name, color } });
  });

  it('renders default color', () => {
    const { html } = render(NeonIcon, { props: { name } });
    expect(html()).toMatch(`neon-icon--high-contrast`);
  });

  it('renders color', () => {
    const { html } = harness;
    expect(html()).toMatch(`neon-icon--${color}`);
  });

  it('renders with id replacement', () => {
    const { html } = render(NeonIcon, { props: { name: 'add', id: 'test' } });
    expect(html()).toMatchSnapshot();
  });

  it('renders inverse', async () => {
    const { html, rerender } = harness;

    await rerender({ name, color: NeonIconColor.Inverse });
    expect(html()).toMatch('neon-icon--inverse');
  });

  it('renders disabled', async () => {
    const { html, rerender } = harness;

    await rerender({ name, disabled: true });
    expect(html()).toMatch('neon-icon--disabled');
  });

  it('gets icon', () => {
    const { html } = harness;
    expect(html()).toMatch('<svg');
  });

  it('does not render missing icon', async () => {
    const { rerender } = harness;
    const errorFn = global.console.error;
    global.console.error = vi.fn();

    await rerender({ name: 'xdd' });
    expect(global.console.error).toHaveBeenCalled();
    global.console.error = errorFn;
  });
});
