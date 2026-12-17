<template>
  <div
    :class="[{ 'neon-modal--open': open, 'neon-modal--no-offset': noOffset }, `neon-modal--breakpoint-${breakpoint}`]"
    class="neon-modal"
    role="dialog"
  >
    <div ref="modal" class="neon-modal__container">
      <!-- @slot modal contents -->
      <slot></slot>
      <neon-button
        v-if="dismissible"
        :circular="true"
        :transparent="true"
        button-style="text"
        class="neon-modal__close"
        color="high-contrast"
        icon="times"
        size="s"
        tabindex="0"
        @click="close"
      />
    </div>
    <div
      :class="{ 'neon-modal__overlay--opaque': opaque, 'neon-modal__overlay--show-top-nav': showTopNav }"
      class="neon-modal__overlay"
    ></div>
  </div>
</template>

<script lang="ts" src="./NeonModal.ts"></script>
