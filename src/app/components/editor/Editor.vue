<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { PrismEditor } from 'vue-prism-editor';
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import Prism from 'prismjs';
import 'vue-prism-editor/dist/prismeditor.min.css';
import 'prismjs/components/prism-markup-templating';
import 'prismjs/components/prism-bash';
import 'prismjs/components/prism-json';
import 'prismjs/components/prism-scss';
import 'prismjs/components/prism-typescript';
import 'prismjs/themes/prism-tomorrow.css';
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import Normalizer from 'prismjs/plugins/normalize-whitespace/prism-normalize-whitespace';
import {
  NeonButton,
  NeonButtonColor,
  NeonButtonSize,
  NeonButtonStyle,
  NeonClipboardService,
  NeonToastService,
} from '@/neon';

interface Props {
  modelValue: string;
  readOnly?: boolean;
  language?: string;
  ghLink?: string;
}

const props = withDefaults(defineProps<Props>(), {
  readOnly: true,
  language: 'html',
});
const emit = defineEmits(['update:modelValue']);

const clipboard = ref(NeonClipboardService);

onMounted(() => {
  Prism.plugins.NormalizeWhitespace = new Normalizer({
    'remove-trailing': true,
    'left-trim': true,
    'right-trim': true,
  });
});

const highlighter = (code: string) => Prism.highlight(code, Prism.languages[props.language], props.language);

const onEdit = (newValue: string) => {
  emit('update:modelValue', newValue);
};

const copyText = () =>
  clipboard.value.copyTo(props.modelValue).then(() => {
    NeonToastService.success({ title: 'Copied text' });
  });
</script>

<template>
  <div class="editor__wrapper">
    <div class="editor__container">
      <prism-editor
        :highlight="highlighter"
        :model-value="modelValue"
        :readonly="true"
        class="editor"
        @update:model-value="onEdit"
      />
    </div>
    <div class="editor__actions">
      <neon-button
        :button-style="NeonButtonStyle.Text"
        :color="NeonButtonColor.HighContrast"
        :size="NeonButtonSize.Small"
        :transparent="true"
        aria-label="Copy"
        class="editor__copy"
        icon="copy"
        @click="copyText"
      />
      <neon-button
        v-if="ghLink"
        :button-style="NeonButtonStyle.Text"
        :color="NeonButtonColor.HighContrast"
        :href="ghLink"
        :size="NeonButtonSize.Small"
        :transparent="true"
        aria-label="View on GitHub"
        class="editor__copy"
        icon="github"
        target="_blank"
      />
    </div>
  </div>
</template>

<style lang="scss">
@use '../../../sass/includes/layout';
@use '../../../sass/includes/responsive';

.editor__wrapper {
  border-radius: 0;
  overflow: hidden;
  position: relative;

  .editor {
    font-family: var(--neon-font-family-monospaced);
    font-variant-ligatures: discretionary-ligatures;
    font-variation-settings: var(--monospaced-font-variation-settings);
    font-size: var(--neon-font-size-m);
    line-height: var(--neon-line-height-ratio);
    width: 100%;
    max-width: var(--neon-max-paragraph-width);
    height: 100%;
    overflow: visible;

    @include responsive.responsive(mobile-large) {
      font-size: var(--neon-font-size-s);
    }

    .tag {
      color: var(--neon-color-error-l3);
    }

    .attr-name {
      color: var(--neon-color-warn-l3);
    }

    .attr-value {
      color: var(--neon-color-success-l3);
    }

    .punctuation {
      color: var(--neon-color-text-secondary-dark);
    }

    &.prism-editor-wrapper .prism-editor {
      &__container {
        display: flex;
        overflow: visible;
        color: var(--neon-color-text-secondary-dark);
      }

      &__editor {
        background-color: var(--neon-background-color-pre);
        @include layout.padding(0.5);
        display: block;
        opacity: 0.85;
      }

      &__textarea {
        @include layout.padding(0.5);
        font-family: var(--neon-font-family-monospaced);
        font-variant-ligatures: discretionary-ligatures;
        font-variation-settings: var(--monospaced-font-variation-settings);

        &:focus {
          outline: none;
        }
      }
    }

    &__container {
      background-color: var(--neon-background-color-pre);
      border: var(--neon-border);
      max-height: 400rem;
      overflow: auto;
    }

    &__actions {
      position: absolute;
      top: 0;
      gap: var(--neon-space-8);
      right: var(--neon-space-4);
      display: flex;
      flex-direction: row;
      align-items: center;
      height: var(--neon-size-l);

      @include responsive.responsive(tablet) {
        height: calc(var(--neon-size-m) + var(--neon-space-4));

        .editor__copy {
          height: var(--neon-size-m);
          width: var(--neon-size-m);
        }
      }

      @include responsive.responsive(mobile-large) {
        height: calc(var(--neon-size-s) + var(--neon-space-4));

        .editor__copy {
          height: var(--neon-size-s);
          width: var(--neon-size-s);
        }
      }
    }

    &__copy.neon-button {
      color: var(--neon-color-text-primary-dark);
      transition: opacity ease-in-out var(--neon-animation-speed-fast);

      &:focus,
      &:hover:not(:disabled) {
        background-color: var(--neon-color-neutral-d3);
        cursor: pointer;
      }

      &:last-child {
        margin-right: var(--neon-space-8);
      }
    }
  }
}
</style>
