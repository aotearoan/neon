import NeonSplashLoader from './NeonSplashLoader.vue';
import { NeonFunctionalColor } from '@/model/common/color/NeonFunctionalColor';
import { render } from '@testing-library/vue';
import { describe, expect, it } from 'vitest';
import { NeonSplashLoaderSize } from '@/model/feedback/splash-loader/NeonSplashLoaderSize';

describe('NeonSplashLoader', () => {
  it('renders default color', async () => {
    const { html } = render(NeonSplashLoader, { props: {} });
    await new Promise((resolve) => setTimeout(resolve));
    expect(html()).toMatch('neon-icon--brand');
  });

  it('renders color', async () => {
    const { html } = render(NeonSplashLoader, { props: { color: NeonFunctionalColor.Primary } });
    await new Promise((resolve) => setTimeout(resolve));
    expect(html()).toMatch('neon-icon--primary');
  });

  it('renders default size', async () => {
    const { html } = render(NeonSplashLoader, { props: {} });
    await new Promise((resolve) => setTimeout(resolve));
    expect(html()).toMatch('neon-splash-loader--l');
  });

  it('renders size', async () => {
    const { html } = render(NeonSplashLoader, { props: { size: NeonSplashLoaderSize.Medium } });
    await new Promise((resolve) => setTimeout(resolve));
    expect(html()).toMatch('neon-splash-loader--m');
  });

  it('renders overlay', async () => {
    const { html } = render(NeonSplashLoader, { props: {} });
    await new Promise((resolve) => setTimeout(resolve));
    expect(html()).toMatch('neon-splash-loader--with-overlay');
  });

  it('renders without overlay', async () => {
    const { html } = render(NeonSplashLoader, { props: { overlay: false } });
    await new Promise((resolve) => setTimeout(resolve));
    expect(html()).not.toMatch('neon-splash-loader--with-overlay');
  });

  it('renders fullscreen', async () => {
    const { html } = render(NeonSplashLoader, { props: { fullscreen: true } });
    await new Promise((resolve) => setTimeout(resolve));
    expect(html()).toMatch('neon-splash-loader--fullscreen');
  });

  it('renders without fullscreen', async () => {
    const { html } = render(NeonSplashLoader, { props: {} });
    await new Promise((resolve) => setTimeout(resolve));
    expect(html()).not.toMatch('neon-splash-loader--fullscreen');
  });
});
