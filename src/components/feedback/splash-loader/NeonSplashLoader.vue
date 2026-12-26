<template>
  <transition mode="out-in" name="neon-splash-transition">
    <div
      v-if="ready"
      :class="[
        `neon-splash-loader--${size}`,
        { 'neon-splash-loader--fullscreen': fullscreen, 'neon-splash-loader--with-overlay': overlay },
      ]"
      class="neon-splash-loader"
    >
      <neon-icon :color="color" class="neon-splash-loader__loading-icon" name="loading" />
    </div>
  </transition>
</template>

<script lang="ts" src="./NeonSplashLoader.ts"></script>

<style lang="scss" scoped>
.neon-splash-loader {
  opacity: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  position: absolute;
  top: 0;
  left: 0;
  flex: 1 0 auto;
  width: 100%;
  height: 100%;
  z-index: var(--neon-z-index-top);

  &--with-overlay {
    background-color: var(--neon-background-color);
  }

  &--fullscreen {
    position: fixed;
  }

  &--s {
    .neon-splash-loader__loading-icon {
      width: var(--neon-size-s);
      height: var(--neon-size-s);
    }
  }

  &--m {
    .neon-splash-loader__loading-icon {
      width: var(--neon-size-m);
      height: var(--neon-size-m);
    }
  }

  &--l {
    .neon-splash-loader__loading-icon {
      width: var(--neon-size-l);
      height: var(--neon-size-l);
    }
  }

  &--xl {
    .neon-splash-loader__loading-icon {
      width: calc(2 * var(--neon-size-l));
      height: calc(2 * var(--neon-size-l));
    }
  }
}
</style>
