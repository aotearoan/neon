import NeonImageLoader from './NeonImageLoader.vue';
import { render, waitFor } from '@testing-library/vue';
import { NeonImageObjectFit } from '@/model/presentation/image-loader/NeonImageObjectFit';

describe('NeonImageLoader', () => {
  beforeEach(() => {
    // Mock image loading
    global.Image = class MockImage {
      onload: (() => void) | null = null;
      onerror: (() => void) | null = null;
      src = '';
    } as unknown as typeof Image;
  });

  it('renders skeleton loader initially', () => {
    const { container } = render(NeonImageLoader, {
      props: { src: 'https://example.com/image.jpg', alt: 'Test Image' },
    });

    expect(container.querySelector('.neon-skeleton-loader')).toBeDefined();
  });

  it('renders the image when loaded', async () => {
    const imageUrl = 'https://example.com/image.jpg';
    const { getByAltText, container } = render(NeonImageLoader, {
      props: { src: imageUrl, alt: 'Test Image' },
    });

    const img = getByAltText('Test Image') as HTMLImageElement;

    // Simulate image load
    img.dispatchEvent(new Event('load'));

    await waitFor(() => {
      expect(container.querySelector('.neon-image-loader--loaded')).toBeDefined();
    });
  });

  it('emits load event when image loads', async () => {
    const { getByAltText, emitted } = render(NeonImageLoader, {
      props: { src: 'https://example.com/image.jpg', alt: 'Test Image' },
    });

    const img = getByAltText('Test Image') as HTMLImageElement;
    img.dispatchEvent(new Event('load'));

    await waitFor(() => {
      expect(emitted().load).toBeTruthy();
      expect(emitted().load).toHaveLength(1);
    });
  });

  it('renders error icon when image fails to load', async () => {
    const { getByAltText, container } = render(NeonImageLoader, {
      props: { src: 'https://example.com/invalid.jpg', alt: 'Test Image' },
    });

    const img = getByAltText('Test Image') as HTMLImageElement;
    img.dispatchEvent(new Event('error'));

    await waitFor(() => {
      expect(container.querySelector('.neon-image-loader--error')).toBeDefined();
      expect(container.querySelector('.neon-icon')).toBeDefined();
    });
  });

  it('emits error event when image fails to load', async () => {
    const { getByAltText, emitted } = render(NeonImageLoader, {
      props: { src: 'https://example.com/invalid.jpg', alt: 'Test Image' },
    });

    const img = getByAltText('Test Image') as HTMLImageElement;
    img.dispatchEvent(new Event('error'));

    await waitFor(() => {
      expect(emitted().error).toBeTruthy();
      expect(emitted().error).toHaveLength(1);
    });
  });

  it('applies correct aspect ratio style', () => {
    const { container } = render(NeonImageLoader, {
      props: {
        src: 'https://example.com/image.jpg',
        alt: 'Test Image',
        width: 1920,
        height: 1080,
      },
    });

    const aspectRatio = 1920 / 1080;
    const elements = container.querySelectorAll('[style*="aspect-ratio"]');

    elements.forEach((element) => {
      expect((element as HTMLElement).style.aspectRatio).toBe(`${aspectRatio} / 1`);
    });
  });

  it('applies default aspect ratio when width and height not provided', () => {
    const { container } = render(NeonImageLoader, {
      props: { src: 'https://example.com/image.jpg', alt: 'Test Image' },
    });

    const elements = container.querySelectorAll('[style*="aspect-ratio"]');

    elements.forEach((element) => {
      expect((element as HTMLElement).style.aspectRatio).toBe('1 / 1'); // 1/1 = 1
    });
  });

  it('applies object-fit class to image', () => {
    const { getByAltText } = render(NeonImageLoader, {
      props: {
        src: 'https://example.com/image.jpg',
        alt: 'Test Image',
        objectFit: NeonImageObjectFit.COVER,
      },
    });

    const img = getByAltText('Test Image').parentNode as HTMLElement;
    expect(img.classList.contains('neon-image-loader--cover')).toEqual(true);
  });

  it('delays load event when delay prop is set', async () => {
    vi.useFakeTimers();
    const { getByAltText, emitted } = render(NeonImageLoader, {
      props: {
        src: 'https://example.com/image.jpg',
        alt: 'Test Image',
        delay: 1000,
      },
    });

    const img = getByAltText('Test Image') as HTMLImageElement;
    img.dispatchEvent(new Event('load'));

    // Should not emit immediately
    expect(emitted().load).toBeFalsy();

    // Fast-forward time
    vi.advanceTimersByTime(1000);

    await waitFor(() => {
      expect(emitted().load).toBeTruthy();
    });

    vi.useRealTimers();
  });

  it('delays error event when delay prop is set', async () => {
    vi.useFakeTimers();
    const { getByAltText, emitted } = render(NeonImageLoader, {
      props: {
        src: 'https://example.com/invalid.jpg',
        alt: 'Test Image',
        delay: 500,
      },
    });

    const img = getByAltText('Test Image') as HTMLImageElement;
    img.dispatchEvent(new Event('error'));

    // Should not emit immediately
    expect(emitted().error).toBeFalsy();

    // Fast-forward time
    vi.advanceTimersByTime(500);

    await waitFor(() => {
      expect(emitted().error).toBeTruthy();
    });

    vi.useRealTimers();
  });

  it('sets correct src attribute on image', () => {
    const imageUrl = 'https://example.com/image.jpg';
    const { getByAltText } = render(NeonImageLoader, {
      props: { src: imageUrl, alt: 'Test Image' },
    });

    const img = getByAltText('Test Image') as HTMLImageElement;
    expect(img.src).toBe(imageUrl);
  });

  it('renders with empty alt text when not provided', () => {
    const { getByRole } = render(NeonImageLoader, {
      props: { src: 'https://example.com/image.jpg' },
    });

    const img = getByRole<HTMLImageElement>('img');
    expect(img.alt).toEqual('');
  });
});
