import { render } from '@testing-library/vue';
import NeonCardFooter from './NeonCardFooter.vue';
import { describe, expect, it } from 'vitest';

describe('NeonCardFooter', () => {
  it('renders default slot contents', () => {
    // given
    const { html } = render(NeonCardFooter, { slots: { default: '<p>test</p>' } });
    // when / then
    expect(html()).toMatch('<p>test</p>');
  });
});
