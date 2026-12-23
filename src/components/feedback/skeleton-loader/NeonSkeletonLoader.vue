<template>
  <div aria-busy="true" class="neon-skeleton-loader" role="status">
    <div v-for="i in count" :key="i" class="neon-skeleton-loader__item"></div>
  </div>
</template>

<script lang="ts" src="./NeonSkeletonLoader.ts" />

<style lang="scss" scoped>
@keyframes neon-shimmer {
  100% {
    transform: translateX(100%);
  }
}

.neon-skeleton-loader {
  display: flex;
  flex-direction: column;
  flex: 0 1 auto;
  width: var(--neon-width-skeleton-loader);
  gap: var(--neon-gap-skeleton-loader);

  &__item {
    display: flex;
    flex: 1 1 auto;
    width: var(--neon-width-skeleton-loader);
    max-width: var(--neon-width-skeleton-loader);
    height: var(--neon-height-skeleton-loader);
    min-height: var(--neon-height-skeleton-loader);
    border-radius: var(--neon-border-radius-skeleton-loader);
    position: relative;
    overflow: hidden;
    -webkit-backface-visibility: hidden;
    -moz-backface-visibility: hidden;
    -webkit-transform: translate3d(0, 0, 0);
    -moz-transform: translate3d(0, 0, 0);
    background: var(--neon-color-loading-1);

    &:after {
      content: '';
      position: absolute;
      top: 0;
      right: 0;
      bottom: 0;
      left: 0;
      transform: translateX(-100%);
      animation: neon-shimmer 2.5s infinite;
      background-image: linear-gradient(
        90deg,
        var(--neon-color-loading-1) 0,
        var(--neon-color-loading-2) 33%,
        var(--neon-color-loading-3) 66%,
        var(--neon-color-loading-1)
      );
    }
  }
}
</style>
