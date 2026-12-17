import { defineComponent, onMounted, onUnmounted, ref, watch } from 'vue';
import type { NeonCarouselImage } from '@/model/presentation/image-carousel/NeonCarouselImage';
import NeonLink from '@/components/navigation/link/NeonLink.vue';
import NeonButton from '@/components/user-input/button/NeonButton.vue';
import NeonInline from '@/components/layout/inline/NeonInline.vue';
import NeonStack from '@/components/layout/stack/NeonStack.vue';

/**
 * <p>
 *   The <strong>NeonImageCarousel</strong> is used to display a carousel of images for the user to swipe
 *   through. NOTE: It is recommended to explicitly set the width & height of the carousel via CSS, this will
 *   ensure it will not be impacted by images with different aspect ratios. Images are automatically resized to fit the
 *   carousel dimensions.
 * </p>
 */
export default defineComponent({
  name: 'NeonImageCarousel',
  components: {
    NeonButton,
    NeonInline,
    NeonLink,
    NeonStack,
  },
  props: {
    /**
     * The expanded state of the image carousel.
     */
    expanded: { type: Boolean, default: false },
    /**
     * The images to be displayed in the carousel.
     */
    images: { type: Array as () => NeonCarouselImage[], required: true },
    /**
     * Provide an alternative image count label. This can be useful for translations. The default is e.g.
     * <em>2 images</em>.
     */
    imageCountLabel: { type: String, default: undefined },
    /**
     * Hide the label under the dot navigation.
     */
    hideLabel: { type: Boolean, default: false },
    /**
     * Provide an alternative label for the Previous button.
     */
    closeLabel: { type: String, default: 'Close' },
    /**
     * Provide an alternative label for the Previous button.
     */
    previousLabel: { type: String, default: 'Previous' },
    /**
     * Provide an alternative label for the Next button.
     */
    nextLabel: { type: String, default: 'Next' },
  },
  emits: [
    /**
     * The index of the currently visible image.
     *
     * @type {number}
     */
    'current-image',
    /**
     * The current expanded state of the image carousel.
     *
     * @type {boolean}
     */
    'update:expanded',
  ],
  setup(props, { emit }) {
    const initialised = ref<boolean>(false);
    const currentImage = ref<number>(0);
    const carouselItems = ref<HTMLUListElement | null>(null);
    const carouselItem = ref<HTMLLIElement[]>([]);
    const observers = ref<IntersectionObserver[]>([]);
    const isExpanded = ref<boolean>(false);

    const changeImage = (index: number) => {
      if (index !== currentImage.value) {
        currentImage.value = index;
        emit('current-image', index);
      }
    };

    const scrollTo = (index: number) => {
      if (carouselItems.value && props.images.length > 0) {
        changeImage(index);
        carouselItems.value.scrollTo(carouselItems.value.clientWidth * index, 0);
      }
    };

    const next = () => {
      if (currentImage.value < props.images.length - 1) {
        scrollTo(currentImage.value + 1);
      }
    };

    const previous = () => {
      if (currentImage.value !== 0) {
        scrollTo(currentImage.value - 1);
      }
    };

    const isVideoFilename = (filenameOrUrl: string): boolean => {
      if (!filenameOrUrl) {
        return false;
      }

      const hasExtension = filenameOrUrl.includes('.');
      const extension = filenameOrUrl.split('.').pop()?.toLowerCase();

      return (hasExtension && extension && ['mp4'].includes(extension)) || false;
    };

    const pauseVideoPlayback = (slideIndex: number): void => {
      if (!carouselItems.value) {
        return;
      }

      const leavingSlide: HTMLElement | undefined = Array.from(
        carouselItems.value.querySelectorAll('.neon-image-carousel__item'),
      )
        .filter((x) => x)
        .at(slideIndex) as HTMLElement | undefined;

      if (leavingSlide) {
        const video: HTMLVideoElement | null = leavingSlide.querySelector('.neon-image-carousel__video');
        video?.pause();
      }
    };

    onMounted(() => {
      const options = {
        root: carouselItems.value,
        rootMargin: '0px',
        threshold: 0.6,
      };

      observers.value = carouselItem.value.map((el, index) => {
        const obs = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            // filter out the observations on initialization
            if (initialised.value && entry.isIntersecting) {
              changeImage(index);
            }
          });
        }, options);
        obs.observe(el);

        return obs;
      });

      setTimeout(() => {
        // initialise scroll position to first element
        if (carouselItems.value && carouselItems.value.scrollLeft !== 0) {
          carouselItems.value.scrollLeft = 0;
        }
        initialised.value = true;
      }, 50);
    });

    onUnmounted(() => {
      observers.value.forEach((observer) => {
        observer.disconnect();
      });
    });

    const toggleExpanded = () => {
      isExpanded.value = !isExpanded.value;
      emit('update:expanded', isExpanded.value);
    };

    watch(
      () => isExpanded.value,
      (value: boolean) => {
        if (value) {
          document.body.classList.add('neon-closable--open');
        } else {
          document.body.classList.remove('neon-closable--open');
        }
      },
      { immediate: true },
    );

    watch(
      () => currentImage.value,
      (newValue: number, oldValue: number | undefined) => {
        if (typeof oldValue !== 'undefined') {
          pauseVideoPlayback(oldValue);
        }
      },
    );

    watch(
      () => props.expanded,
      (value: boolean) => {
        if (isExpanded.value !== value) {
          isExpanded.value = value;
        }
      },
      { immediate: true },
    );

    return {
      emit,
      currentImage,
      carouselItem,
      carouselItems,
      initialised,
      isExpanded,
      next,
      previous,
      scrollTo,
      toggleExpanded,
      isVideoFilename,
    };
  },
});
