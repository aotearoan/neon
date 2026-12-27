<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import {
  NeonAvatar,
  NeonBadgeColor,
  NeonBadgeSize,
  NeonCard,
  NeonCardBody,
  NeonInline,
  NeonLayoutSize,
  NeonStack,
} from '@/neon';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Display user avatars and profile pictures');

const baseExample = `<neon-avatar name="John Doe" />
<neon-avatar image-url="/path/to/image.jpg" />`;

const sizesExample = `<neon-avatar name="John Doe" size="s" />
<neon-avatar name="John Doe" size="m" />
<neon-avatar name="John Doe" size="l" />
<neon-avatar name="John Doe" size="xl" />
<neon-avatar name="John Doe" size="xxl" />
<neon-avatar name="John Doe" size="xxxl" />`;

const initialsExample = `<!-- Full name generates two initials from first and last name -->
<neon-avatar name="John Doe" />
<!-- Single name generates first two letters -->
<neon-avatar name="John" />
<!-- Long names still use first and last initials -->
<neon-avatar name="Johann Sebastian Bach" />`;

const shapesExample = `<!-- Circular avatar (default) -->
<neon-avatar name="John Doe" />
<!-- Square avatar -->
<neon-avatar name="John Doe" :circular="false" />`;

const colorExample = `<neon-avatar name="John Doe" color="brand" />
<neon-avatar name="John Doe" color="accent" />
<neon-avatar name="John Doe" color="primary" />`;

const baseUrl = import.meta.env.VITE_BASE_URL;

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonAvatar')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <neon-stack :gap="NeonLayoutSize.Large">
          <p>
            NeonAvatar is a component for displaying user avatars that can show either an image or automatically
            generated initials. When displaying initials, it generates a background color based on the user's name.
          </p>
        </neon-stack>
      </neon-card-body>

      <neon-card-body>
        <h2 class="neon-h3">Basic Usage</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-inline :gap="NeonLayoutSize.Medium">
            <neon-avatar name="John Doe" />
            <neon-avatar :image-url="baseUrl + 'images/doge.jpg'" />
          </neon-inline>
          <editor :model-value="baseExample" />
        </neon-stack>
      </neon-card-body>

      <neon-card-body>
        <h2 class="neon-h3">Avatar Sizes</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-inline :gap="NeonLayoutSize.Medium">
            <neon-avatar :size="NeonBadgeSize.Small" name="John Doe" />
            <neon-avatar :size="NeonBadgeSize.Medium" name="John Doe" />
            <neon-avatar :size="NeonBadgeSize.Large" name="John Doe" />
            <neon-avatar :size="NeonBadgeSize.ExtraLarge" name="John Doe" />
            <neon-avatar :size="NeonBadgeSize.ExtraExtraLarge" name="John Doe" />
            <neon-avatar :size="NeonBadgeSize.ExtraExtraExtraLarge" name="John Doe" />
          </neon-inline>
          <editor :model-value="sizesExample" />
        </neon-stack>
      </neon-card-body>

      <neon-card-body>
        <h2 class="neon-h3">Avatar Shapes</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-inline :gap="NeonLayoutSize.Medium">
            <neon-avatar name="John Doe" />
            <neon-avatar :circular="false" name="John Doe" />
          </neon-inline>
          <editor :model-value="shapesExample" />
        </neon-stack>
      </neon-card-body>

      <neon-card-body>
        <h2 class="neon-h3">Profile Initials</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-inline :gap="NeonLayoutSize.Medium">
            <neon-avatar name="John Doe" />
            <neon-avatar name="John" />
            <neon-avatar name="Johann Sebastian Bach" />
          </neon-inline>
          <editor :model-value="initialsExample" />
        </neon-stack>
      </neon-card-body>

      <neon-card-body>
        <h2 class="neon-h3">Profile Color</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-inline :gap="NeonLayoutSize.Medium">
            <div class="color-example">
              <neon-avatar name="Alice Smith" />
              <span class="color-example__name">Alice Smith</span>
            </div>
            <div class="color-example">
              <neon-avatar name="Bob Johnson" />
              <span class="color-example__name">Bob Johnson</span>
            </div>
            <div class="color-example">
              <neon-avatar name="Carol White" />
              <span class="color-example__name">Carol White</span>
            </div>
          </neon-inline>
        </neon-stack>
      </neon-card-body>

      <neon-card-body>
        <h2 class="neon-h3">Custom Color</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-inline :gap="NeonLayoutSize.Medium">
            <neon-avatar :color="NeonBadgeColor.Brand" name="John Doe" />
            <neon-avatar :color="NeonBadgeColor.Accent" name="John Doe" />
            <neon-avatar :color="NeonBadgeColor.Primary" name="John Doe" />
          </neon-inline>
          <editor :model-value="colorExample" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>

<style lang="scss" scoped>
.color-example {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--neon-base-space);

  &__name {
    font-size: 14rem;
  }
}
</style>
