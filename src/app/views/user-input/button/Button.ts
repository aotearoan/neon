import { defineComponent, onMounted, ref } from 'vue';
import { NeonButton, NeonButtonSize, NeonCard, NeonCardBody, NeonInline, NeonNote, NeonStack } from '@/neon';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';

export default defineComponent({
  // eslint-disable-next-line vue/no-reserved-component-names
  name: 'Button',
  components: {
    NeonCard,
    NeonCardBody,
    NeonButton,
    NeonNote,
    NeonStack,
    NeonInline,
    ComponentDocumentation,
    Editor,
  },
  setup() {
    const menuModel = ref<MenuModel | null>(null);
    const headline = ref('Styled HTML buttons');

    const sizeExamples = `<neon-button :size="xs" label="Extra Small button" />
<neon-button size="s" label="Small button" />
<neon-button size="m" label="Medium button" />
<neon-button size="l" label="Large button" />
<neon-button :size="xl" label="Extra Large button" />`;

    const neutralColorExamples = `<neon-button color="low-contrast" label="Low contrast" />
<neon-button color="neutral" label="Neutral" />
<neon-button color="high-contrast" label="High contrast" />
<div class="example--padded example--info">
  <neon-button :inverse="true" label="Inverse" />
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

    return {
      NeonButtonSize,
      menuModel,
      headline,
      sizeExamples,
      neutralColorExamples,
      brandColorExamples,
      functionalColorExamples,
      gradientExamples,
      styleExamples,
      responsiveExample,
      withIconExamples,
      iconOnlyExamples,
      stateExamples,
    };
  },
});
