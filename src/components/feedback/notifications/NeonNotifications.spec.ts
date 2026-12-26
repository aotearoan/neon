import type { RenderResult } from '@testing-library/vue';
import { render } from '@testing-library/vue';
import NeonNotifications from './NeonNotifications.vue';
import { beforeEach, describe, expect, it } from 'vitest';

describe('NeonNotifications', () => {
  let harness: RenderResult;

  beforeEach(() => {
    harness = render(NeonNotifications, {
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
