<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import {
  NeonButtonColor,
  NeonCard,
  NeonCardBody,
  NeonDropdown,
  NeonDropdownPlacement,
  NeonDropdownStyle,
  NeonInline,
  NeonLayoutSize,
  NeonSize,
  NeonStack,
} from '@/neon';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Display content in a popup over the page');

const sOpen = ref(false);
const mOpen = ref(false);
const lOpen = ref(false);
const withIconOpen = ref(false);
const iconOnlyOpen = ref(false);
const noIndicatorOpen = ref(false);
const textOpen = ref(false);
const solidButtonOpen = ref(false);
const primaryOpen = ref(false);
const warnTextOpen = ref(false);
const badgeSquareOpen = ref(false);
const badgeCircularOpen = ref(false);
const trOpen = ref(false);
const blOpen = ref(false);
const hoverOpen = ref(false);

const sizeExamples = `<neon-dropdown v-model="sOpen" label="Small" size="s">
  <neon-card-body>
    <p>Dropdown contents</p>
  </neon-card-body>
</neon-dropdown>
<neon-dropdown v-model="mOpen" label="Medium" size="m">
  <neon-card-body>
    <p>Dropdown contents</p>
  </neon-card-body>
</neon-dropdown>
<neon-dropdown v-model="lOpen" label="Large" size="l">
  <neon-card-body>
    <p>Dropdown contents</p>
  </neon-card-body>
</neon-dropdown>`;

const buttonStyleExamples = `<neon-dropdown v-model="solidButtonOpen"
               dropdown-style="solid"
               label="Solid"
>
  <neon-card-body>
    <p>Dropdown contents</p>
  </neon-card-body>
</neon-dropdown>
<neon-dropdown v-model="textOpen"
               dropdown-style="text"
               label="Text"
>
  <neon-card-body>
    <p>Dropdown contents</p>
  </neon-card-body>
</neon-dropdown>`;

const badgeStyleExamples = `<neon-dropdown v-model="badgeSquareOpen"
               dropdown-style="square-badge"
               label="XD"
>
  <neon-card-body>
    <p>Dropdown contents</p>
  </neon-card-body>
</neon-dropdown>
<neon-dropdown v-model="badgeCircularOpen"
               dropdown-style="circular-badge"
               label="XD"
>
  <neon-card-body>
    <p>Dropdown contents</p>
  </neon-card-body>
</neon-dropdown>`;

const iconExamples = `<neon-dropdown v-model="withIconOpen"
               icon="plus"
               label="With icon"
>
  <neon-card-body>
    <p>Dropdown contents</p>
  </neon-card-body>
</neon-dropdown>
<neon-dropdown v-model="iconOnlyOpen" icon="plus">
  <neon-card-body>
    <p>Dropdown contents</p>
  </neon-card-body>
</neon-dropdown>
<neon-dropdown v-model="badgeSquareOpen"
               dropdown-style="square-badge"
               icon="user"
>
  <neon-card-body>
    <p>Dropdown contents</p>
  </neon-card-body>
</neon-dropdown>
<neon-dropdown v-model="noIndicatorOpen"
               :indicator="false"
               label="No indicator"
>
  <neon-card-body>
    <p>Dropdown contents</p>
  </neon-card-body>
</neon-dropdown>`;

const colorExamples = `<neon-dropdown v-model="primaryOpen"
               color="primary"
               label="Primary"
>
  <neon-card-body>
    <p>Dropdown contents</p>
  </neon-card-body>
</neon-dropdown>
<neon-dropdown v-model="warnTextOpen"
               color="warn"
               dropdown-style="text"
               label="Warning"
>
  <neon-card-body>
    <p>Dropdown contents</p>
  </neon-card-body>
</neon-dropdown>`;

const positionExamples = `<neon-dropdown v-model="blOpen" label="Bottom left aligned">
  <neon-card-body>
    <p>Bacon ipsum dolor amet t-bone ribeye</p>
  </neon-card-body>
</neon-dropdown>
<neon-dropdown v-model="trOpen"
               label="Top right aligned"
               placement="top-right"
>
  <neon-card-body>
    <p>Bacon ipsum dolor amet t-bone ribeye</p>
  </neon-card-body>
</neon-dropdown>`;

const openOnHoverExample = `<neon-dropdown v-model="hoverOpen"
               :open-on-hover="true"
               dropdown-style="text"
               label="Open on hover"
>
  <neon-card-body>
    <p>Bacon ipsum dolor amet t-bone ribeye</p>
  </neon-card-body>
</neon-dropdown>`;

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonDropdown')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <neon-stack :gap="NeonLayoutSize.Large">
          <p>
            A general purpose dropdown component. This component consists of a button, to trigger the dropdown to open,
            and the dropdown content which is displayed above the page when the user clicks the button.
          </p>
          <p>
            This can be useful for secondary (perhaps more complex) actions for which there is not enough space on the
            page or the action is asynchronous allowing the user to perform the action and continue what they were
            doing. Examples are providing links to copy and letting the user send feedback.
          </p>
          <p>
            <strong>NeonDropdown</strong> is the basis for the <strong>NeonDropdownMenu</strong> component and the
            <strong>NeonSelect</strong> form component.
          </p>
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Dropdown sizes</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-inline :gap="NeonLayoutSize.Large">
            <neon-dropdown v-model="sOpen" :size="NeonSize.Small" label="Small">
              <neon-card-body>
                <p>Dropdown contents</p>
              </neon-card-body>
            </neon-dropdown>
            <neon-dropdown v-model="mOpen" :size="NeonSize.Medium" label="Medium">
              <neon-card-body>
                <p>Dropdown contents</p>
              </neon-card-body>
            </neon-dropdown>
            <neon-dropdown v-model="lOpen" :size="NeonSize.Large" label="Large">
              <neon-card-body>
                <p>Dropdown contents</p>
              </neon-card-body>
            </neon-dropdown>
          </neon-inline>
          <editor :model-value="sizeExamples" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Dropdown colors</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-inline :gap="NeonLayoutSize.Large">
            <neon-dropdown v-model="primaryOpen" :color="NeonButtonColor.Primary" label="Primary">
              <neon-card-body>
                <p>Dropdown contents</p>
              </neon-card-body>
            </neon-dropdown>
            <neon-dropdown
              v-model="warnTextOpen"
              :color="NeonButtonColor.Warn"
              :dropdown-style="NeonDropdownStyle.Text"
              label="Warning"
            >
              <neon-card-body>
                <p>Dropdown contents</p>
              </neon-card-body>
            </neon-dropdown>
          </neon-inline>
          <editor :model-value="colorExamples" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Dropdown with icons</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-inline :gap="NeonLayoutSize.Large">
            <neon-dropdown v-model="withIconOpen" icon="plus" label="With icon">
              <neon-card-body>
                <p>Dropdown contents</p>
              </neon-card-body>
            </neon-dropdown>
            <neon-dropdown v-model="iconOnlyOpen" icon="plus">
              <neon-card-body>
                <p>Dropdown contents</p>
              </neon-card-body>
            </neon-dropdown>
            <neon-dropdown v-model="badgeSquareOpen" :dropdown-style="NeonDropdownStyle.SquareBadge" icon="user">
              <neon-card-body>
                <p>Dropdown contents</p>
              </neon-card-body>
            </neon-dropdown>
            <neon-dropdown v-model="noIndicatorOpen" :indicator="false" label="No indicator">
              <neon-card-body>
                <p>Dropdown contents</p>
              </neon-card-body>
            </neon-dropdown>
          </neon-inline>
          <editor :model-value="iconExamples" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Dropdown button styles</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-inline :gap="NeonLayoutSize.Large">
            <neon-dropdown v-model="solidButtonOpen" :dropdown-style="NeonDropdownStyle.SolidButton" label="Solid">
              <neon-card-body>
                <p>Dropdown contents</p>
              </neon-card-body>
            </neon-dropdown>
            <neon-dropdown v-model="textOpen" :dropdown-style="NeonDropdownStyle.Text" label="Text">
              <neon-card-body>
                <p>Dropdown contents</p>
              </neon-card-body>
            </neon-dropdown>
          </neon-inline>
          <editor :model-value="buttonStyleExamples" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Dropdown badge styles</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-inline :gap="NeonLayoutSize.Large">
            <neon-dropdown v-model="badgeSquareOpen" :dropdown-style="NeonDropdownStyle.SquareBadge" label="XD">
              <neon-card-body>
                <p>Dropdown contents</p>
              </neon-card-body>
            </neon-dropdown>
            <neon-dropdown v-model="badgeCircularOpen" :dropdown-style="NeonDropdownStyle.CircularBadge" label="XD">
              <neon-card-body>
                <p>Dropdown contents</p>
              </neon-card-body>
            </neon-dropdown>
          </neon-inline>
          <editor :model-value="badgeStyleExamples" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Dropdown positions</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-inline :gap="NeonLayoutSize.Large">
            <neon-dropdown v-model="blOpen" label="Bottom left aligned">
              <neon-card-body>
                <p>Bacon ipsum dolor amet t-bone ribeye</p>
              </neon-card-body>
            </neon-dropdown>
            <neon-dropdown v-model="trOpen" :placement="NeonDropdownPlacement.TopRight" label="Top right aligned">
              <neon-card-body>
                <p>Bacon ipsum dolor amet t-bone ribeye</p>
              </neon-card-body>
            </neon-dropdown>
          </neon-inline>
          <editor :model-value="positionExamples" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Dropdown open on hover</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-inline :gap="NeonLayoutSize.Large">
            <neon-dropdown
              v-model="hoverOpen"
              :dropdown-style="NeonDropdownStyle.Text"
              :open-on-hover="true"
              label="Open on hover"
            >
              <neon-card-body>
                <p>Bacon ipsum dolor amet t-bone ribeye</p>
              </neon-card-body>
            </neon-dropdown>
          </neon-inline>
          <editor :model-value="openOnHoverExample" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>
