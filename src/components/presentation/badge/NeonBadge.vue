<template>
  <div
    :class="[
      `neon-badge--${color}`,
      alternateColor ? `neon-badge--alternate-color-${alternateColor}` : '',
      `neon-badge--${size}`,
      {
        'neon-badge--with-label': label,
        'neon-badge--disabled': disabled,
        'neon-badge--with-image': image,
        'neon-badge--with-icon': icon,
        'neon-badge--editable': editable,
      },
      circular ? 'neon-badge--circular' : 'neon-badge--square',
    ]"
    class="neon-badge"
  >
    <div v-if="jazziconId" class="neon-badge__image" v-html="svg" />
    <span v-else-if="label" class="neon-badge__label">{{ label }}</span>
    <img v-else-if="image" :alt="imageAlt" :src="image" class="neon-badge__image" />
    <neon-icon
      v-else-if="icon"
      :color="color !== 'inverse' ? 'inverse' : 'high-contrast'"
      :disabled="disabled"
      :name="icon"
      class="neon-badge__icon"
    />
    <neon-file
      v-if="editable"
      :accept="accept"
      :circular="circular"
      :color="color"
      :direct-upload="true"
      :disabled="disabled"
      :size="size"
      :title="editButtonTitle"
      class="neon-badge__upload"
      icon="pencil"
      @update:model-value="emit('change-image', $event)"
    />
  </div>
</template>

<script lang="ts" src="./NeonBadge.ts" />

<style lang="scss" scoped>
@use '../../../sass/includes/palettes';

.neon-badge {
  position: relative;
  color: var(--neon-color-inverse);

  &--with-icon,
  &--with-label {
    @each $color in palettes.$neon-badge-colors {
      &.neon-badge--#{$color}:not(.neon-badge--disabled) {
        $neon-badge-color: var(--neon-background-color-badge-#{$color});
        background: $neon-badge-color;

        @each $alternateColor in palettes.$neon-badge-colors {
          &.neon-badge--alternate-color-#{$alternateColor} {
            background: linear-gradient(
              var(--neon-background-gradient-angle-badge),
              $neon-badge-color,
              var(--neon-background-color-badge-#{$alternateColor})
            );
          }
        }
      }
    }

    &.neon-badge--inverse:not(.neon-badge--disabled) {
      color: var(--neon-color-text-primary);
    }
  }

  &--editable {
    :deep(.neon-badge__upload) {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;

      .neon-button-group {
        width: 100%;
        height: 100%;
      }

      .neon-button {
        width: 100%;
        height: 100%;

        &--circular {
          border-radius: 50%;
        }
      }
    }

    .neon-badge__clear {
      position: absolute;
      top: 0;
      right: 0;
    }

    &.neon-badge--xxl {
      :deep(.neon-button) {
        svg {
          width: 40%;
          height: 40%;
        }
      }
    }

    &:not(.neon-badge--disabled) {
      .neon-badge__upload {
        :deep(.neon-button) {
          background: var(--neon-background-color-editable-badge);
          transition: background-color ease-in-out var(--neon-animation-speed-slow);

          &:focus,
          &:hover {
            background: var(--neon-background-color-editable-badge-hover);
          }
        }
      }
    }
  }

  &--disabled {
    color: var(--neon-color-disabled-text);
    background: var(--neon-color-disabled-background);
    cursor: not-allowed;

    &.neon-badge--editable {
      :deep(.neon-button) {
        background: var(--neon-color-disabled-background);

        svg {
          display: none;
        }
      }
    }
  }

  $neon-badge-sizes: (s, m, l, xl, xxl, xxxl);

  @each $badge-size in $neon-badge-sizes {
    &--#{$badge-size} {
      font-size: var(--neon-font-size-#{$badge-size});

      &,
      .neon-badge__image {
        width: var(--neon-size-#{$badge-size}-badge);
        min-width: var(--neon-size-#{$badge-size}-badge);
        height: var(--neon-size-#{$badge-size}-badge);
        min-height: var(--neon-size-#{$badge-size}-badge);
        object-fit: var(--neon-object-fit-badge-image);
      }

      .neon-badge__icon {
        width: calc(var(--neon-icon-size-multiplier-badge) * var(--neon-size-#{$badge-size}-badge));
        height: calc(var(--neon-icon-size-multiplier-badge) * var(--neon-size-#{$badge-size}-badge));
      }
    }
  }

  text-transform: uppercase;
  font-weight: var(--neon-font-weight-medium);
  letter-spacing: var(--neon-letter-spacing-m);
  display: flex;
  justify-content: center;
  align-items: center;
  user-select: none;

  &__label,
  :deep(svg) {
    display: flex;
    position: relative;
    top: 0;
  }

  &--square {
    &,
    .neon-badge__image {
      border-radius: var(--neon-border-radius-badge);
      overflow: hidden;
    }
  }

  &--circular {
    &,
    .neon-badge__image {
      border-radius: 50%;
      overflow: hidden;
    }
  }
}
</style>
