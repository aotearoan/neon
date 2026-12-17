import type { RenderResult } from '@testing-library/vue';
import { fireEvent, render } from '@testing-library/vue';
import NeonImageCarousel from './NeonImageCarousel.vue';
import { router } from '@/../test/unit/test-router';
import type { MockInstance } from 'vitest';
import { beforeEach, describe, expect, it, vi } from 'vitest';

describe('NeonImageCarousel', () => {
  const images = [
    {
      src: '/images/image-carousel/pic-01.jpg',
      alt: 'Pic 1 alt',
      title: 'Pic 1 title',
    },
    {
      src: '/images/image-carousel/pic-02.jpg',
      alt: 'Pic 2 alt',
      title: 'Pic 2 title',
    },
    {
      src: '/images/image-carousel/video-01.mp4',
      alt: 'Video 1 alt',
      title: 'Video 1 title',
    },
    {
      src: '',
      alt: 'Video 1 alt',
      title: 'Video 1 title',
    },
  ];

  let harness: RenderResult;
  let scrollToMock: MockInstance;

  beforeEach(() => {
    scrollToMock = vi.fn();
    HTMLUListElement.prototype.scrollTo = scrollToMock as unknown as typeof HTMLUListElement.prototype.scrollTo;

    harness = render(NeonImageCarousel, {
      props: { images },
      global: {
        plugins: [router],
      },
    });
  });

  it(`renders carousel`, () => {
    const { html } = harness;
    expect(html()).toMatchSnapshot();
  });

  it(`renders carousel without label`, async () => {
    const { html, rerender } = harness;
    await rerender({ hideLabel: true });
    expect(html()).toMatchSnapshot();
  });

  it(`renders previous disabled when first element`, () => {
    const { getByTitle } = harness;
    expect(getByTitle<HTMLButtonElement>('Previous').disabled).toEqual(true);
    expect(getByTitle<HTMLButtonElement>('Next').disabled).toEqual(false);
  });

  it(`renders next disabled when last element`, async () => {
    const { getByTitle } = harness;
    await fireEvent.click(getByTitle('Next'));
    await fireEvent.click(getByTitle('Next'));
    await fireEvent.click(getByTitle('Next'));
    expect(getByTitle<HTMLButtonElement>('Previous').disabled).toEqual(false);
    expect(getByTitle<HTMLButtonElement>('Next').disabled).toEqual(true);
  });

  it(`updates image styles when next is clicked`, async () => {
    const { container, getByTitle } = harness;
    // check image item styles
    expect(container.querySelectorAll('.neon-image-carousel__item')[0].className).toMatch(
      'neon-image-carousel__item--active',
    );
    expect(container.querySelectorAll('.neon-image-carousel__item')[1].className).not.toMatch(
      'neon-image-carousel__item--active',
    );

    await fireEvent.click(getByTitle('Next'));

    // check image item styles
    expect(container.querySelectorAll('.neon-image-carousel__item')[0].className).not.toMatch(
      'neon-image-carousel__item--active',
    );
    expect(container.querySelectorAll('.neon-image-carousel__item')[1].className).toMatch(
      'neon-image-carousel__item--active',
    );
  });

  it(`updates nav styles when next is clicked`, async () => {
    const { container, getByTitle } = harness;
    // check nav buttons
    expect(container.querySelectorAll('.neon-image-carousel__nav-item')[0].className).toMatch(
      'neon-image-carousel__nav-item--active',
    );
    expect(container.querySelectorAll('.neon-image-carousel__nav-item')[1].className).not.toMatch(
      'neon-image-carousel__nav-item--active',
    );

    await fireEvent.click(getByTitle('Next'));

    // check nav buttons
    expect(container.querySelectorAll('.neon-image-carousel__nav-item')[0].className).not.toMatch(
      'neon-image-carousel__nav-item--active',
    );
    expect(container.querySelectorAll('.neon-image-carousel__nav-item')[1].className).toMatch(
      'neon-image-carousel__nav-item--active',
    );
  });

  it(`checks image styles when previous is clicked`, async () => {
    const { container, getByTitle } = harness;
    await fireEvent.click(getByTitle('Next'));
    await fireEvent.click(getByTitle('Previous'));

    // check image styles
    expect(container.querySelectorAll('.neon-image-carousel__item')[0].className).toMatch(
      'neon-image-carousel__item--active',
    );
    expect(container.querySelectorAll('.neon-image-carousel__item')[1].className).not.toMatch(
      'neon-image-carousel__item--active',
    );
  });

  it(`checks nav styles when previous is clicked`, async () => {
    const { container, getByTitle } = harness;
    await fireEvent.click(getByTitle('Next'));
    await fireEvent.click(getByTitle('Previous'));

    // check nav buttons
    expect(container.querySelectorAll('.neon-image-carousel__nav-item')[0].className).toMatch(
      'neon-image-carousel__nav-item--active',
    );
    expect(container.querySelectorAll('.neon-image-carousel__nav-item')[1].className).not.toMatch(
      'neon-image-carousel__nav-item--active',
    );
  });

  it(`navigates to image when a nav button is clicked`, async () => {
    const { container } = harness;

    await fireEvent.click(container.querySelectorAll('.neon-image-carousel__nav-item')[1]);

    // check image styles
    expect(container.querySelectorAll('.neon-image-carousel__item')[0].className).not.toMatch(
      'neon-image-carousel__item--active',
    );
    expect(container.querySelectorAll('.neon-image-carousel__item')[1].className).toMatch(
      'neon-image-carousel__item--active',
    );

    // check nav buttons
    expect(container.querySelectorAll('.neon-image-carousel__nav-item')[0].className).not.toMatch(
      'neon-image-carousel__nav-item--active',
    );
    expect(container.querySelectorAll('.neon-image-carousel__nav-item')[1].className).toMatch(
      'neon-image-carousel__nav-item--active',
    );
  });

  it('emits current-image event', async () => {
    const { emitted, getByTitle } = harness;
    await fireEvent.click(getByTitle('Next'));
    expect(emitted()['current-image']).toEqual([[1]]);
  });

  it('expanded when clicking on the image', async () => {
    const { container } = harness;
    await fireEvent.click(container.querySelectorAll<HTMLImageElement>('.neon-image-carousel__image')[0]);
    expect(container.querySelector('.neon-image-carousel--expanded'));
  });

  it('expanded when clicking on a video', async () => {
    const { container } = harness;
    await fireEvent.click(container.querySelectorAll<HTMLVideoElement>('.neon-image-carousel__video')[0]);
    expect(container.querySelector('.neon-image-carousel--expanded'));
  });

  it('renders a video for an *.mp4', async () => {
    const { container } = harness;
    const firstVideoIndex = images.findIndex((item) => item.src.includes('.mp4'));
    const videoElement = container.querySelector(
      '.neon-image-carousel__item:nth-child(' + (firstVideoIndex + 1) + ') video',
    );
    expect(videoElement).toBeTruthy();
    expect(videoElement.classList.contains('neon-image-carousel__video')).toBe(true);
  });

  it('closes when clicking the close button', async () => {
    const { container, getByTitle } = harness;
    await fireEvent.click(container.querySelectorAll<HTMLImageElement>('.neon-image-carousel__image')[0]);
    await fireEvent.click(getByTitle('Close'));
    expect(container.querySelector('.neon-image-carousel--expanded')).toBeNull();
  });

  it('overrides close button title', async () => {
    const { container, getByTitle, rerender } = harness;
    await rerender({ closeLabel: 'Close me' });
    await fireEvent.click(container.querySelectorAll<HTMLImageElement>('.neon-image-carousel__image')[0]);
    await fireEvent.click(getByTitle('Close me'));
    expect(container.querySelector('.neon-image-carousel--expanded')).toBeNull();
  });

  it('emits update:expanded events', async () => {
    const { container, emitted, getByTitle } = harness;
    await fireEvent.click(container.querySelectorAll<HTMLImageElement>('.neon-image-carousel__image')[0]);
    await fireEvent.click(getByTitle('Close'));

    expect(emitted()['update:expanded']).toEqual([[true], [false]]);
  });

  it('pauses a video when leaving the slide', async () => {
    const { container, getByTitle } = harness;
    await fireEvent.click(getByTitle('Next'));
    await fireEvent.click(getByTitle('Next'));

    const video: HTMLVideoElement | null = container.querySelector(
      '.neon-image-carousel__item--active .neon-image-carousel__video',
    );

    expect(video).toBeTruthy();
    video.play();

    await fireEvent.click(getByTitle('Previous'));

    expect(video.paused).toBe(true);
  });
});
