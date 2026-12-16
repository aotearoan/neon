import type { PropType } from 'vue';
import { computed, defineComponent, nextTick, onMounted, onUnmounted, onUpdated, ref, useSlots } from 'vue';
import NeonStack from '@/components/layout/stack/NeonStack.vue';
import { NeonFormButtonPositionType } from '@/model/layout/form/NeonFormButtonPositionType';
import { NeonLayoutSize } from '@/model/common/layout/NeonLayoutSize';
import { NeonDebounceUtils } from '@/utils/common/debounce/NeonDebounceUtils';

/**
 * A form container with content and actions slots. The actions area becomes sticky when explicitly enabled or when the
 * form content would overflow the available viewport height.
 */
export default defineComponent({
  name: 'NeonForm',
  components: {
    NeonStack,
  },
  props: {
    /** Set the form container height to 100%. Used to force the buttons at the bottom of the form or another container. */
    fullHeight: { type: Boolean, default: false },
    /** Control whether the actions area is sticky, never sticky, or decided automatically. */
    buttonPositionType: {
      type: String as PropType<NeonFormButtonPositionType>,
      default: NeonFormButtonPositionType.Auto,
    },
    /** Size of the gap between form content and actions. */
    gap: { type: String as PropType<NeonLayoutSize>, default: NeonLayoutSize.Large },
  },
  emits: [
    /**
     * Emitted when the form is submitted.
     * @type {void}
     */
    'submitted',
  ],
  setup(props, { emit }) {
    const slots = useSlots();
    const form = ref<HTMLFormElement | null>(null);
    const content = ref<HTMLDivElement | null>(null);
    const actions = ref<HTMLDivElement | null>(null);
    const isOverflowing = ref(false);
    const stickyMargin = 40;

    const hasActions = computed(() => Boolean(slots.actions));
    const useStickyActions = computed(() => {
      switch (props.buttonPositionType) {
        case NeonFormButtonPositionType.Sticky:
          return true;
        case NeonFormButtonPositionType.Free:
          return false;
        default:
          return isOverflowing.value;
      }
    });

    const onSubmit = () => {
      emit('submitted');
    };

    const updateOverflow = async () => {
      await nextTick();

      if (props.buttonPositionType !== NeonFormButtonPositionType.Auto || !hasActions.value) {
        isOverflowing.value = false;
        return;
      }

      const formElement = form.value;
      const contentElement = content.value;
      const actionsElement = actions.value;

      if (!formElement || !contentElement || !actionsElement) {
        isOverflowing.value = false;
        return;
      }

      const formHeight = formElement.getBoundingClientRect().height;
      const contentHeight = contentElement.getBoundingClientRect().height;
      const actionsHeight = actionsElement.getBoundingClientRect().height;

      if (formHeight <= 0 || contentHeight <= 0 || actionsHeight <= 0) {
        isOverflowing.value = false;
        return;
      }

      const requiredHeight = contentHeight + actionsHeight + stickyMargin;

      isOverflowing.value = requiredHeight > formHeight;
    };

    const updateOverflowDebounced = NeonDebounceUtils.debounce(() => {
      updateOverflow();
    }, 100);

    onMounted(() => {
      window.addEventListener('resize', updateOverflowDebounced, { passive: true });
      updateOverflow();
    });

    onUpdated(() => {
      updateOverflow();
    });

    onUnmounted(() => {
      window.removeEventListener('resize', updateOverflowDebounced);
    });

    return {
      actions,
      content,
      form,
      hasActions,
      NeonFormButtonPositionType,
      onSubmit,
      useStickyActions,
    };
  },
});
