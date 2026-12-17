import { render } from '@testing-library/vue';
import NeonSkeletonLoader from './NeonSkeletonLoader.vue';
import { describe, expect, it } from 'vitest';

describe('NeonNotificationCounter', () => {
  const count = 5;

  it('renders correct number of loading bars', () => {
    const { html } = render(NeonSkeletonLoader, { props: { count } });
    expect(html()).toEqual(`<div aria-busy="true" class="neon-skeleton-loader" role="status">
  <div class="neon-skeleton-loader__item"></div>
  <div class="neon-skeleton-loader__item"></div>
  <div class="neon-skeleton-loader__item"></div>
  <div class="neon-skeleton-loader__item"></div>
  <div class="neon-skeleton-loader__item"></div>
</div>`);
  });
});
