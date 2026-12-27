<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import {
  fileToDataURL,
  NeonBadge,
  NeonBadgeColor,
  NeonBadgeSize,
  NeonCard,
  NeonCardBody,
  NeonInline,
  NeonLayoutSize,
  NeonStack,
} from '@/neon';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('User avatar badges');

const sizesTemplate = `<neon-badge label="SM" size="s" />
<neon-badge label="MD" size="m" />
<neon-badge label="LG" size="l" />
<neon-badge label="XL" size="xl"/>
<neon-badge label="XX" size="xxl"/>`;

const shapesTemplate = `<neon-badge label="SQ" />
<neon-badge :circular="true" label="CI" />`;

const stylesTemplate = `<neon-badge label="LB" />
<neon-badge icon="user" />
<neon-badge :image="baseUrl + 'images/doge.jpg'" />
<neon-badge :circular="true" jazzicon-id="Test user" />`;

const editableTemplate = `<neon-badge
  :circular="true"
    :editable="true"
    :image="editedImage"
    color="high-contrast"
    size="xxl"
    @change-image="updateImage"
/>`;

const colorsTemplate = `<neon-badge label="LB" color="brand" />
<neon-badge color="inverse" label="IV" />
<neon-badge icon="user" color="success" />`;

const gradientsTemplate = `<neon-badge icon="user" color="brand" alternate-color="warn" />
<neon-badge label="LB" color="info" alternate-color="brand" />`;

const editedImage = ref<string>(import.meta.env.VITE_BASE_URL + 'images/doge.jpg');

const updateImage = async (file: File) => {
  editedImage.value = await fileToDataURL(file);
};
const baseUrl = import.meta.env.VITE_BASE_URL;

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonBadge')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <neon-stack :gap="NeonLayoutSize.Large">
          <p>
            Badges are used to display two initials, an icon or an image. It can be useful as a user's avatar on the
            button of dropdown menus and next to user comments but there are a multitude of uses for badges on a site.
          </p>
          <p>Badges are available in a range of sizes, shapes and colors.</p>
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Badge sizes</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-inline :gap="NeonLayoutSize.Large">
            <neon-badge :size="NeonBadgeSize.Small" label="SM" />
            <neon-badge :size="NeonBadgeSize.Medium" label="MD" />
            <neon-badge :size="NeonBadgeSize.Large" label="LG" />
            <neon-badge :size="NeonBadgeSize.ExtraLarge" label="XL" />
            <neon-badge :size="NeonBadgeSize.ExtraExtraLarge" label="XX" />
          </neon-inline>
          <editor :model-value="sizesTemplate" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Badge shapes</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-inline :gap="NeonLayoutSize.Large">
            <neon-badge label="SQ" />
            <neon-badge :circular="true" label="CI" />
          </neon-inline>
          <editor :model-value="shapesTemplate" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Badge styles</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-inline :gap="NeonLayoutSize.Large">
            <neon-badge label="LB" />
            <neon-badge icon="user" />
            <neon-badge :image="baseUrl + 'images/doge.jpg'" />
            <neon-badge :circular="true" jazzicon-id="Test user" />
          </neon-inline>
          <editor :model-value="stylesTemplate" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Editable badge</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-inline :gap="NeonLayoutSize.Large">
            <neon-badge
              :circular="true"
              :color="NeonBadgeColor.HighContrast"
              :editable="true"
              :image="editedImage"
              :size="NeonBadgeSize.ExtraExtraLarge"
              @change-image="updateImage"
            />
          </neon-inline>
          <editor :model-value="editableTemplate" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Badge colors</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-inline :gap="NeonLayoutSize.Large">
            <neon-badge :color="NeonBadgeColor.HighContrast" label="LB" />
            <div class="color-example-inverse-bg">
              <neon-badge :color="NeonBadgeColor.Inverse" label="IV" />
            </div>
            <neon-badge :color="NeonBadgeColor.Success" icon="user" />
          </neon-inline>
          <editor :model-value="colorsTemplate" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Gradient badges</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-inline :gap="NeonLayoutSize.Large">
            <neon-badge :alternate-color="NeonBadgeColor.Warn" :color="NeonBadgeColor.Brand" icon="user" />
            <neon-badge :alternate-color="NeonBadgeColor.Brand" :color="NeonBadgeColor.Info" label="LB" />
          </neon-inline>
          <editor :model-value="gradientsTemplate" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>
