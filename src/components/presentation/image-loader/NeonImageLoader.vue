<template>
  <div
    :class="[
      {
        'neon-image-loader--loaded': loaded,
        'neon-image-loader--error': error,
        'neon-image-loader--loading': !loaded && !error,
      },
      `neon-image-loader--${objectFit}`,
    ]"
    :style="!loaded && !error ? { aspectRatio } : {}"
    class="neon-image-loader"
  >
    <img :alt="alt" :src="src" @error="loadingError()" @load="imageLoaded()" />
    <neon-icon
      v-if="error"
      :alt="alt"
      :disabled="true"
      :style="{ aspectRatio }"
      class="neon-image-loader__error-icon"
      name="exclamation-circle"
    />
    <neon-skeleton-loader :style="{ aspectRatio }" class="neon-image-loader__skeleton" />
  </div>
</template>

<script lang="ts" src="./NeonImageLoader.ts" />

<style lang="scss" scoped>
.neon-image-loader {
  flex: 1 0 auto;
  position: relative;
  transition: all var(--neon-animation-speed-fast) ease-in-out;

  img,
  .neon-image-loader__error-icon,
  .neon-image-loader__skeleton {
    border-radius: var(--neon-border-radius-image-loader);
    transition: all var(--neon-animation-speed-fast) ease-in-out;
  }

  .neon-image-loader__skeleton {
    position: absolute;
    flex: 1 0 auto;
    opacity: 1;
  }

  .neon-image-loader__error-icon {
    flex: 1 0 auto;
    width: 100%;

    :deep(svg) {
      width: 24rem;
      height: 24rem;
    }
  }

  img {
    opacity: 0;
  }

  &.neon-image-loader--error,
  &.neon-image-loader--loaded {
    .neon-image-loader__skeleton {
      opacity: 0;
    }
  }

  &.neon-image-loader--loaded {
    img {
      opacity: 1;
    }
  }

  &.neon-image-loader--error {
    img {
      display: none;
    }
  }

  .neon-image-loader__error-icon {
    background-color: var(--neon-color-disabled-background);
  }

  &--contain,
  &--cover {
    width: 100%;
    height: 100%;

    img {
      width: 100%;
      height: 100%;
    }
  }

  &--contain {
    object-fit: contain;
    align-items: center;
    justify-content: center;

    img {
      object-fit: contain;
    }
  }

  &--cover {
    object-fit: cover;

    img {
      object-fit: cover;
    }
  }
}
</style>
