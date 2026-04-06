import { render } from '@testing-library/vue';
import NeonBasicLayout from './NeonBasicLayout.vue';
import { router } from '@/../test/unit/test-router';
import { describe, expect, it } from 'vitest';

describe('NeonBasicLayout', () => {
  it('renders title', () => {
    const title = 'test title';
    const { getByText } = render(NeonBasicLayout, {
      props: {
        title,
      },
      global: { plugins: [router] },
    });
    getByText(title);
  });

  it('renders with subtitle', () => {
    const subtitle = 'test subtitle';
    const { getByText } = render(NeonBasicLayout, {
      props: { title: 'test title', subtitle },
      global: { plugins: [router] },
    });
    getByText(subtitle);
  });

  it('renders with sticky buttons', () => {
    const { container } = render(NeonBasicLayout, {
      props: {
        title: 'test title',
        stickyButtons: true,
      },
      global: { plugins: [router] },
    });
    expect(container.querySelector('.neon-basic-layout--with-sticky-buttons')).toBeDefined();
  });

  it('renders with a header when the named header slot is used', () => {
    const { container } = render(NeonBasicLayout, {
      props: {
        title: 'test title',
      },
      global: { plugins: [router] },
      slots: {
        header: '<p>test title</p>',
      },
    });
    expect(container.querySelector('.neon-header')).toBeDefined();
  });

  it('renders with a header when the named actions slot is used', () => {
    const { container } = render(NeonBasicLayout, {
      props: {
        title: 'test title',
      },
      global: { plugins: [router] },
      slots: {
        actions: '<p>test title</p>',
      },
    });
    expect(container.querySelector('.neon-header')).toBeDefined();
  });

  it('renders with subtitle slot', () => {
    const { container, getByText } = render(NeonBasicLayout, {
      props: {
        title: 'test title',
      },
      global: { plugins: [router] },
      slots: {
        subtitle: '<p>test subtitle</p>',
      },
    });
    expect(container.querySelector('.neon-header')).toBeDefined();
    getByText('test subtitle');
  });

  it('renders labels slot', () => {
    const { container, getByText } = render(NeonBasicLayout, {
      props: {
        title: 'test title',
      },
      global: { plugins: [router] },
      slots: {
        title: 'test title',
        labels: '<p>labels</p>',
      },
    });
    expect(container.querySelector('.neon-header')).toBeDefined();
    getByText('labels');
  });

  it('renders banner slot', () => {
    const { getByText } = render(NeonBasicLayout, {
      props: {
        title: 'test title',
      },
      global: { plugins: [router] },
      slots: {
        banner: '<p>banner</p>',
      },
    });
    getByText('banner');
  });

  it('does not render with a header when the named header slot, title and actions are missing', () => {
    const { container } = render(NeonBasicLayout);
    expect(container.querySelector('.neon-header')).toBeNull();
  });
});
