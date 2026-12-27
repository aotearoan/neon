<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import {
  NeonButton,
  NeonButtonColor,
  NeonButtonSize,
  NeonButtonStyle,
  NeonCard,
  NeonCardBody,
  NeonHorizontalPosition,
  NeonInline,
  NeonLayoutSize,
  NeonNote,
  NeonNoteColor,
  NeonResponsive,
  NeonStack,
  NeonState,
} from '@/neon';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Styled HTML buttons');

const sizeExamples = `<neon-button :size="xs" label="Extra Small button" />
<neon-button size="s" label="Small button" />
<neon-button size="m" label="Medium button" />
<neon-button size="l" label="Large button" />
<neon-button :size="xl" label="Extra Large button" />`;

const neutralColorExamples = `<neon-button color="low-contrast" label="Low contrast" />
<neon-button color="high-contrast" label="High contrast" />
<div class="example--padded example--info">
  <neon-button color="inverse" label="Inverse" />
</div>`;

const brandColorExamples = `<neon-button color="brand" label="Brand" />
<neon-button color="primary" label="Primary" />`;

const functionalColorExamples = `<neon-button color="info" label="Info" />
<neon-button color="success" label="Success" />
<neon-button color="warn" label="Warn" />
<neon-button color="error" label="Error" />`;

const gradientExamples = `<neon-note color="warn">
  <p>Use with care! It is recommended to avoid using too many variations of these buttons on a single site.</p>
</neon-note>
<br />
<neon-inline class="example--wrap">
  <neon-button color="primary" alternate-color="primary" label="Primary" />
  <neon-button color="success" alternate-color="info" label="Success" />
  <neon-button color="brand" alternate-color="primary" label="Mixed" />
  <neon-button color="brand" alternate-color="info" :circular="true" icon="plus" />
</neon-inline>`;

const styleExamples = `<neon-button button-style="solid" label="Solid button" />
<neon-button button-style="outline" label="Outline button" />
<neon-button button-style="text" label="Text button" />
<neon-note color="info">
  <span><strong>Note:</strong> add an <em>href</em> to buttons and they will be rendered as links</span>
</neon-note>
<neon-button target="_blank" href="/" label="Link button" />
<neon-button :full-width="true" button-style="outline" label="Full width button" />`;

const responsiveExample = `<div class="neon-button-group">
  <neon-button button-style="text" color="primary" label="Cancel"/>
  <neon-button color="primary" label="Accept"/>
</div>`;

const withIconExamples = `<neon-button icon="plus" label="With icon" />
<neon-button icon="plus" icon-position="right" label="Positioned right" />`;

const iconOnlyExamples = `<neon-button icon="plus" />
<neon-button :circular="true" icon="plus" />`;

const stateExamples = `<neon-button :disabled="true" label="Disabled solid" button-style="solid" />
<neon-button :disabled="true" button-style="solid" href="https://example.com" label="Disabled Link" />
<neon-button button-style="solid" href="https://example.com" label="Enabled Link" />
<neon-button :disabled="true" label="Disabled outline" button-style="outline" />
<neon-button :disabled="true" label="Disabled text" button-style="text" />
<neon-button state="loading" color="primary" label="Loading" />
<neon-button state="loading" color="primary" label="Loading button with icon" icon="plus" />
<neon-button state="success" color="primary" label="Success" />
<neon-button
  state="success"
  color="primary"
  label="Success button with icon"
  icon="plus"
/>
<neon-button state="error" color="error" label="Error" />
<neon-button
  state="error"
  color="error"
  label="Error button with icon"
  icon="plus"
/>`;

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonButton')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <p>
          <strong>NeonButton</strong> is a wrapper around HTML button elements which provides multiple styles, colors
          and extra functionality. For example, adding an <em>href</em> to a button will render it semantically as a
          link. There are also multiple supported button states, which can be useful for indicating success, error and
          loading states.
        </p>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Button sizes</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-inline :breakpoint="NeonResponsive.Desktop" :gap="NeonLayoutSize.Large">
            <neon-button :size="NeonButtonSize.ExtraSmall" label="Extra Small button" />
            <neon-button :size="NeonButtonSize.Small" label="Small button" />
            <neon-button :size="NeonButtonSize.Medium" label="Medium button" />
            <neon-button :size="NeonButtonSize.Large" label="Large button" />
            <neon-button :size="NeonButtonSize.ExtraLarge" label="Extra Large button" />
          </neon-inline>
          <editor :model-value="sizeExamples" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Neutral colors</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-inline :gap="NeonLayoutSize.Large" class="example--wrap">
            <neon-button :color="NeonButtonColor.LowContrast" label="Low contrast" />
            <neon-button :color="NeonButtonColor.HighContrast" label="High contrast" />
            <div class="example--padded example--info">
              <neon-button :color="NeonButtonColor.Inverse" label="Inverse" />
            </div>
          </neon-inline>
          <editor :model-value="neutralColorExamples" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Brand colors</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-inline :gap="NeonLayoutSize.Large" class="example--wrap">
            <neon-button :color="NeonButtonColor.Brand" label="Brand" />
            <neon-button :color="NeonButtonColor.Primary" label="Primary" />
          </neon-inline>
          <editor :model-value="brandColorExamples" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Functional colors</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-inline :gap="NeonLayoutSize.Large" class="example--wrap">
            <neon-button :color="NeonButtonColor.Info" label="Info" />
            <neon-button :color="NeonButtonColor.Success" label="Success" />
            <neon-button :color="NeonButtonColor.Warn" label="Warn" />
            <neon-button :color="NeonButtonColor.Error" label="Error" />
          </neon-inline>
          <editor :model-value="functionalColorExamples" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Gradient buttons</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <div>
            <neon-note :color="NeonNoteColor.Warn">
              <p>
                Use with care! It is recommended to avoid using too many variations of these buttons on a single site.
              </p>
            </neon-note>
            <br />
            <neon-inline :gap="NeonLayoutSize.Large" class="example--wrap">
              <neon-button
                :alternate-color="NeonButtonColor.Primary"
                :color="NeonButtonColor.Primary"
                label="Primary"
              />
              <neon-button :alternate-color="NeonButtonColor.Info" :color="NeonButtonColor.Success" label="Success" />
              <neon-button :alternate-color="NeonButtonColor.Primary" :color="NeonButtonColor.Brand" label="Mixed" />
              <neon-button
                :alternate-color="NeonButtonColor.Info"
                :circular="true"
                :color="NeonButtonColor.Brand"
                icon="plus"
              />
            </neon-inline>
          </div>
          <editor :model-value="gradientExamples" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Button styles</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Large">
            <neon-button :button-style="NeonButtonStyle.Solid" label="Solid button" />
            <neon-button
              :button-style="NeonButtonStyle.Outline"
              :color="NeonButtonColor.HighContrast"
              icon="times"
              label="Outline button"
            />
            <neon-button :button-style="NeonButtonStyle.Text" icon="moon" label="Text button" />
            <neon-note :color="NeonNoteColor.Info">
              <span><strong>Note:</strong> add an <em>href</em> to buttons and they will be rendered as links</span>
            </neon-note>
            <neon-button href="/" label="Link button" target="_blank" />
            <neon-button :button-style="NeonButtonStyle.Outline" :full-width="true" label="Full width button" />
          </neon-stack>
          <editor :model-value="styleExamples" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Responsive buttons</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-note :color="NeonNoteColor.Info">
            <span
              >Use the <em>neon-button-group</em> class to wrap a group of buttons to make them responsive. On mobile
              they will switch to a reverse column layout & become full width.</span
            >
          </neon-note>
          <div class="neon-button-group">
            <neon-button :button-style="NeonButtonStyle.Text" :color="NeonButtonColor.Primary" label="Cancel" />
            <neon-button :color="NeonButtonColor.Primary" label="Accept" />
          </div>
          <editor :model-value="responsiveExample" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Buttons with icons</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-inline :gap="NeonLayoutSize.Large">
            <neon-button icon="plus" label="With icon" />
            <neon-button :icon-position="NeonHorizontalPosition.Right" icon="plus" label="Positioned right" />
          </neon-inline>
          <editor :model-value="withIconExamples" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Icon only buttons</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-inline :gap="NeonLayoutSize.Large">
            <neon-button icon="plus" />
            <neon-button :circular="true" icon="plus" />
          </neon-inline>
          <editor :model-value="iconOnlyExamples" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Button states</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Large">
            <neon-note :color="NeonNoteColor.Info">
              <span>
                <strong>Note:</strong> add button states (<strong>loading, success, error</strong>) to indicate the
                result of actions. Buttons will be disabled until set back to the <strong>ready</strong> state.
              </span>
            </neon-note>
            <neon-button :button-style="NeonButtonStyle.Solid" :disabled="true" label="Disabled solid" />
            <neon-button
              :button-style="NeonButtonStyle.Solid"
              :disabled="true"
              href="https://example.com"
              label="Disabled Link"
            />
            <neon-button :button-style="NeonButtonStyle.Solid" href="https://example.com" label="Enabled Link" />
            <neon-button :button-style="NeonButtonStyle.Outline" :disabled="true" label="Disabled outline" />
            <neon-button :button-style="NeonButtonStyle.Text" :disabled="true" label="Disabled text" />
            <neon-button :color="NeonButtonColor.Primary" :state="NeonState.Loading" label="Loading" />
            <neon-button
              :color="NeonButtonColor.Primary"
              :state="NeonState.Loading"
              icon="plus"
              label="Loading button with icon"
            />
            <neon-button :color="NeonButtonColor.Primary" :state="NeonState.Success" label="Success" />
            <neon-button
              :color="NeonButtonColor.Primary"
              :state="NeonState.Success"
              icon="plus"
              label="Success button with icon"
            />
            <neon-button :color="NeonButtonColor.Error" :state="NeonState.Error" label="Error" />
            <neon-button
              :color="NeonButtonColor.Error"
              :state="NeonState.Error"
              icon="plus"
              label="Error button with icon"
            />
          </neon-stack>
          <editor :model-value="stateExamples" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>

<style lang="scss">
@use '../../../../sass/includes/layout';

.buttons {
  h4,
  .neon-button__label {
    text-transform: capitalize;
  }
}

.full-width-buttons {
  .neon-button:not(:last-child) {
    margin-bottom: var(--neon-space-16);
  }
}

.link-buttons {
  @include layout.padding;
}
</style>
