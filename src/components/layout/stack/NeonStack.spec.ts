import type { RenderResult } from '@testing-library/vue';
import { render } from '@testing-library/vue';
import NeonStack from './NeonStack.vue';
import { NeonSize } from '@/model/common/size/NeonSize';
import { beforeEach, describe, expect, it } from 'vitest';

describe('NeonStack', () => {
  let harness: RenderResult;

  beforeEach(() => {
    harness = render(NeonStack, {
      props: {},
      slots: { default: '<p>test</p>' },
    });
  });

  it('renders slot contents', () => {
    // given
    const { html } = harness;
    // when / then
    expect(html()).toMatchSnapshot();
  });

  it('renders default gap', () => {
    // given
    const { html } = harness;
    // when / then
    expect(html()).toMatch('neon-stack--gap-none');
  });

  it('renders gap', async () => {
    // given
    const { html, rerender } = harness;
    await rerender({ gap: NeonSize.Small });
    // when / then
    expect(html()).toMatch('neon-stack--gap-s');
  });
});
