import { render } from '@testing-library/vue';
import NeonTopNav from './NeonTopNav.vue';
import { describe, expect, it } from 'vitest';

describe('NeonTopNav', () => {
  it('renders default slot contents', () => {
    // given
    const { html } = render(NeonTopNav, { slots: { default: '<p>test</p>' } });
    // when / then
    expect(html()).toMatch('<p>test</p>');
  });
});
