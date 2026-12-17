import type { RenderResult } from '@testing-library/vue';
import { render } from '@testing-library/vue';
import NeonAlert from './NeonAlert.vue';
import { beforeEach, describe, expect, it } from 'vitest';

describe('NeonAlert', () => {
  let harness: RenderResult;

  beforeEach(() => {
    harness = render(NeonAlert, {
      props: { dismissible: true, duration: 1000 },
    });
  });

  it('matches snapshot', async () => {
    // given
    const { html } = harness;
    // then
    expect(html()).toMatchSnapshot();
  });
});
