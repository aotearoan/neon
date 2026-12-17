import { computed, defineComponent, ref } from 'vue';
import NeonSkeletonLoader from '@/components/feedback/skeleton-loader/NeonSkeletonLoader.vue';
import NeonIcon from '@/components/presentation/icon/NeonIcon.vue';
import { NeonImageObjectFit } from '@/model/presentation/image-loader/NeonImageObjectFit';

/**
 * NeonImageLoader is a component for rendering loading & error states for an image while asynchronously loading the
 * image in the background.
 * <br/>
 * Usage: define <em>max-width</em> CSS property on the NeonImageLoader component to control the size of the rendered
 * image in relation to the provided width & height used for calculating the aspect ratio. To use the object-fit
 * property also define a CSS height property and therefore the width/height component properties are not required.
 */
export default defineComponent({
  name: 'NeonImageLoader',
  components: {
    NeonIcon,
    NeonSkeletonLoader,
  },
  props: {
    /**
     * The source url of the image to load.
     */
    src: { type: String, required: true },
    /**
     * The image alt tag to render for accessibility.
     */
    alt: { type: String, default: '' },
    /**
     * The object fit to use for the image.
     */
    objectFit: { type: String as () => NeonImageObjectFit, default: NeonImageObjectFit.NONE },
    /**
     * The actual width of the image. NOTE: This is only used to calculate the aspect ratio of the image.
     */
    width: { type: Number, default: 1 },
    /**
     * The actual height of the image. NOTE: This is only used to calculate the aspect ratio of the image.
     */
    height: { type: Number, default: 1 },
    /**
     * Add a delay to the image loading in milliseconds. NOTE: this is mainly for testing purposes.
     */
    delay: { type: Number, default: 0 },
  },
  emits: [
    /**
     * Emitted when the image is loaded.
     */
    'load',
    /**
     * Emitted when the image loading failed.
     */
    'error',
  ],
  setup: (props, { emit }) => {
    const loaded = ref(false);
    const error = ref(false);

    const imageLoaded = async () => {
      setTimeout(() => {
        loaded.value = true;
        emit('load');
      }, props.delay);
    };

    const loadingError = async () => {
      setTimeout(() => {
        error.value = true;
        emit('error');
      }, props.delay);
    };

    const aspectRatio = computed(() => props.width / props.height);

    return {
      loaded,
      error,
      aspectRatio,
      imageLoaded,
      loadingError,
      NeonImageObjectFit,
    };
  },
});
