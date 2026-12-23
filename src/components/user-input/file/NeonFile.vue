<template>
  <div
    :aria-disabled="disabled"
    :class="[
      `neon-file--${color}`,
      `neon-file--${size}`,
      { 'neon-file--disabled': disabled, 'neon-file--single': !multiple, 'neon-file--direct-upload': directUpload },
    ]"
    class="neon-file"
  >
    <neon-list
      v-if="!directUpload"
      :color="color"
      :disabled="disabled"
      :model-value="fileList"
      :size="size"
      class="neon-file__list"
      @close="remove"
    />
    <neon-input
      :id="id"
      ref="fileInput"
      v-model="fileInputModel"
      :accept="accept"
      :disabled="disabled"
      :multiple="multiple"
      :tabindex="-1"
      class="neon-file__input"
      type="file"
      @input="onInput"
    />
    <div class="neon-button-group neon-file__actions">
      <neon-button
        v-if="multiple && !directUpload"
        :disabled="disabled || files.length === 0"
        :label="clearLabel"
        :size="size"
        button-style="text"
        color="low-contrast"
        @click="clearAll()"
      />
      <neon-button
        :aria-controls="id ? id : undefined"
        :button-style="buttonStyle"
        :circular="circular"
        :color="color"
        :disabled="disabled"
        :icon="icon"
        :label="label"
        :size="size"
        :state="state"
        :title="title"
        @click="openFileDialog"
      />
    </div>
  </div>
</template>

<script lang="ts" src="./NeonFile.ts" />

<style lang="scss" scoped>
@use '../../../sass/includes/layout';

@mixin single-file-size($size) {
  .neon-list__item {
    height: var(--neon-size-#{$size});
    @include layout.padding(0.5);
  }
}

.neon-file {
  .neon-file__input {
    display: none;
  }

  .neon-file__list {
    margin-bottom: var(--neon-space-16);
  }

  .neon-file--single {
    flex-direction: row;
    align-items: center;
    width: 100%;
    max-width: 100%;
    flex: 1 1 auto;

    .neon-file__list {
      margin-right: var(--neon-space-8);
      flex: 1 1 auto;
      margin-bottom: 0;
      max-width: 100%;
      width: 100%;
    }

    &.neon-file--s {
      @include single-file-size('s');
    }

    &.neon-file--m {
      @include single-file-size('m');
    }

    &.neon-file--l {
      @include single-file-size('l');
    }
  }

  .neon-file--direct-upload {
    width: fit-content;

    .neon-file__actions {
      width: fit-content;
    }
  }

  gap: var(--neon-space-16);
}
</style>
