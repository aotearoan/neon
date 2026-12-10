import { render } from '@testing-library/vue';
import NeonFocusLayout from './NeonFocusLayout.vue';
import { router } from '@/../test/unit/test-router';

describe('NeonFocusLayout', () => {
  it('renders default', () => {
    const slotContents = 'test slot';
    const { container, getByText, html } = render(NeonFocusLayout, {
      slots: {
        default: `<p>${slotContents}</p>`,
      },
    });
    expect(container.querySelector('.neon-basic-layout--with-sticky-buttons')).toBeNull();
    getByText(slotContents);
    expect(html()).toMatchSnapshot();
  });

  it('renders with sticky buttons', () => {
    const { container } = render(NeonFocusLayout, {
      props: {
        stickyButtons: true,
      },
      global: { plugins: [router] },
    });
    expect(container.querySelector('.neon-basic-layout--with-sticky-buttons')).toBeDefined();
  });
});
