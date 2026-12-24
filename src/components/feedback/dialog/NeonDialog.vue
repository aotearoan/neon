<template>
  <neon-modal :opaque="opaque" :open="open" class="neon-dialog" @keydown.esc="cancel()">
    <neon-card class="neon-dialog__card" size="m">
      <neon-card-body class="neon-dialog__card-body">
        <div>
          <h6 class="neon-dialog__title">{{ title }}</h6>
          <div class="neon-dialog__question" v-html="question"></div>
        </div>
        <div ref="actions">
          <neon-button
            :aria-label="cancelLabel"
            :full-width="true"
            :label="cancelLabel"
            class="neon-dialog__button neon-dialog__cancel-button"
            color="low-contrast"
            size="s"
            @click="cancel()"
          />
          <neon-button
            :alternate-color="alternateColor"
            :aria-label="confirmLabel"
            :color="color"
            :full-width="true"
            :label="confirmLabel"
            class="neon-dialog__button neon-dialog__confirm-button"
            size="s"
            @click="confirm()"
          />
        </div>
      </neon-card-body>
    </neon-card>
  </neon-modal>
</template>

<script lang="ts" src="./NeonDialog.ts" />

<style lang="scss" scoped>
.neon-dialog {
  .neon-dialog__card {
    max-width: var(--neon-max-width-dialog);
  }

  .neon-dialog__card-body {
    min-height: var(--neon-min-height-dialog);
    justify-content: space-between;
    padding: var(--neon-space-24);
  }

  .neon-dialog__button {
    margin-top: var(--neon-space-8);
  }

  &__title {
    margin-bottom: var(--neon-space-8);
  }

  &__question {
    margin-bottom: var(--neon-space-24);
    font-size: var(--neon-font-size-s);
    font-style: var(--neon-font-style-dialog);
    letter-spacing: var(--neon-letter-spacing-s);
  }
}
</style>
