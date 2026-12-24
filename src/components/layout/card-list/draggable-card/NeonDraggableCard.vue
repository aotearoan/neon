<script lang="ts" setup>
import { computed, ref } from 'vue';
import NeonIcon from '@/components/presentation/icon/NeonIcon.vue';
import NeonInline from '@/components/layout/inline/NeonInline.vue';
import { NeonIconColor } from '@/model/presentation/icon/NeonIconColor';

/**
 * Draggable card component for use with NeonCardList.
 */
const props = defineProps<{
  /**
   * Whether the card is draggable.
   */
  draggable: boolean;
  /**
   * The color used for the card hover states.
   */
  color?: NeonIconColor;
  /**
   * The index of the card currently being dragged.
   */
  dragIndex?: number;
  /**
   * The index of this card.
   */
  index: number;
}>();

const emit = defineEmits([
  /**
   * Emitted when a card is dropped on this card.
   * @type {number, number} The index of the card being dragged (startIndex) and the index of this card (endIndex).
   */
  'drop',
  /**
   * Emitted when the card is dragged or dragging stops.
   * @type {number | undefined} The index of the card being dragged or undefined if dragging this card stops.
   */
  'on-drag',
]);

const draggableItem = ref<HTMLDivElement | null>(null);
const isActive = ref(false);

const onDragStart = (e: DragEvent) => {
  if (e.dataTransfer) {
    e.dataTransfer.effectAllowed = 'move';
  }
  emit('on-drag', props.index);
};

const onDragEnd = () => {
  isActive.value = false;
  emit('on-drag', undefined);
};

const onDrop = (e: DragEvent) => {
  e.preventDefault();
  isActive.value = false;
  emit('drop', props.dragIndex, props.index);
};

const onDragOver = (e: DragEvent) => {
  e.preventDefault();
  isActive.value = true;
};

const onDragLeave = (e: DragEvent) => {
  e.preventDefault();
  isActive.value = false;
};

const computedActive = computed<boolean>(() => {
  return isActive.value && props.dragIndex !== undefined;
});

const dragInProgress = computed<boolean>(() => {
  return props.dragIndex !== undefined;
});
</script>

<template>
  <neon-inline
    ref="draggableItem"
    :class="[
      {
        'neon-draggable-card--active': computedActive,
        'neon-draggable-card--drag-in-progress': dragInProgress,
      },
      `neon-draggable-card--${color}`,
    ]"
    :draggable="draggable"
    class="neon-draggable-card"
    @dragend="onDragEnd"
    @dragleave="onDragLeave"
    @dragover="onDragOver"
    @dragstart="onDragStart"
    @drop="onDrop"
  >
    <transition mode="out-in" name="neon-drag-handle-transition">
      <neon-icon
        v-if="draggable"
        :color="NeonIconColor.LowContrast"
        class="neon-draggable-card__handle-icon"
        name="drag-handle"
      />
    </transition>
    <!-- @slot Default slot for displaying the card contents -->
    <slot name="default" />
  </neon-inline>
</template>

<style lang="scss" scoped>
@use '../../../../sass/includes/palettes';

.neon-draggable-card {
  flex-direction: row;
  position: relative;
  border-bottom: var(--neon-border);

  & > :deep(.neon-card-list) {
    .neon-card-list__card:not(:focus-visible) {
      border-bottom: none;
    }
  }

  &[draggable='true'] {
    cursor: grab;
    transition: var(--neon-animation-speed-fast) all ease;

    @each $color in palettes.$neon-card-list-colors {
      &.neon-draggable-card--#{$color} {
        &:hover {
          background-color: rgba(var(--neon-rgb-#{$color}), 0.03125);
        }
      }
    }

    &:hover {
      .neon-draggable-card__handle-icon {
        color: var(--neon-color-high-contrast);
      }
    }

    &.neon-draggable-card--drag-in-progress {
      /* add transparent overlay when dragging over all items. This prevents onDragLeave firing on child elements */
      &:after {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: transparent;
      }

      &.neon-draggable-card--active {
        &:after {
          background-color: var(--neon-background-color-draggable-card-hover);
        }
      }
    }
  }

  &__handle-icon {
    align-self: center;
    margin-left: var(--neon-space-6);
    margin-right: var(--neon-space-4);
    width: 16rem;
    height: 16rem;
  }

  .neon-drag-handle-transition {
    &-enter-active,
    &-leave-active {
      transition: all ease-in-out var(--neon-animation-speed-fast) var(--neon-animation-speed-fast) allow-discrete;
    }

    &-enter-from,
    &-leave-to {
      opacity: 0;
      width: 0;
      margin-left: 0;
      margin-right: 0;
    }
  }
}
</style>
