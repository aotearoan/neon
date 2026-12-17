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
    <neon-icon v-if="error" :alt="alt" :disabled="true" :style="{ aspectRatio }" name="exclamation-circle" />
    <neon-skeleton-loader :style="{ aspectRatio }" />
  </div>
</template>

<script lang="ts" src="./NeonImageLoader.ts" />
