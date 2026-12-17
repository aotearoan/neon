<template>
  <div
    :class="{
      'neon-focus-layout--with-sticky-buttons': stickyButtons,
    }"
    class="neon-focus-layout"
  >
    <div class="neon-focus-layout__container">
      <!-- @slot the page contents -->
      <slot name="default"></slot>
    </div>
  </div>
</template>

<script lang="ts" src="./NeonFocusLayout.ts" />
