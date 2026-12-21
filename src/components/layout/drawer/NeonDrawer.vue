<template>
  <div
    :class="[
      `neon-drawer--${position}`,
      {
        'neon-drawer--open': open,
        'neon-drawer--with-overlay': overlay,
      },
    ]"
    aria-describedby="neonDrawerDesc"
    class="neon-drawer"
    role="dialog"
  >
    <div class="neon-drawer__overlay"></div>
    <div
      id="neonDrawerDesc"
      ref="drawer"
      :class="{ 'neon-drawer__container--full-width': fullWidth }"
      class="neon-drawer__container"
    >
      <neon-button
        v-if="closeIcon"
        :icon-aria-label="closeLabel"
        button-style="outline"
        class="neon-drawer__close"
        icon="times"
        size="xs"
        @click="onClose"
      />
      <!-- @slot the contents of the drawer -->
      <slot></slot>
    </div>
  </div>
</template>

<script lang="ts" src="./NeonDrawer.ts"></script>
