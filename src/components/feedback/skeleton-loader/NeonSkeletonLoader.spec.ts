import { render } from '@testing-library/vue';
import NeonSkeletonLoader from './NeonSkeletonLoader.vue';
import { describe, expect, it } from 'vitest';

describe('NeonSkeletonLoader', () => {
  const count = 5;

  it('renders correct number of loading bars', () => {
    const { html } = render(NeonSkeletonLoader, { props: { count } });
    expect(html()).toEqual(`<div data-v-7ae26c2d="" aria-busy="true" class="neon-skeleton-loader" role="status">
  <div data-v-7ae26c2d="" class="neon-skeleton-loader__item"></div>
  <div data-v-7ae26c2d="" class="neon-skeleton-loader__item"></div>
  <div data-v-7ae26c2d="" class="neon-skeleton-loader__item"></div>
  <div data-v-7ae26c2d="" class="neon-skeleton-loader__item"></div>
  <div data-v-7ae26c2d="" class="neon-skeleton-loader__item"></div>
</div>`);
  });
});
