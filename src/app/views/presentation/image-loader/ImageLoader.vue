<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import {
  NeonCard,
  NeonCardBody,
  NeonImageLoader,
  NeonImageObjectFit,
  NeonInline,
  NeonLayoutSize,
  NeonStack,
} from '@/neon';
import Editor from '@/app/components/editor/Editor.vue';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Manage async image loading');

const portraitTemplate = `<neon-image-loader
  :src="portraitImage"
  alt="Portrait image with aspect ratio"
  :width="523"
  :height="800"
  class="image-loader__image"
/>
<neon-image-loader
  :src="portraitImage"
  alt="Portrait image without aspect ratio"
  class="image-loader__image"
/>`;

const landscapeTemplate = `<neon-image-loader
  :src="landscapeImage"
  alt="Landscape image with aspect ratio"
  :width="750"
  :height="502"
  class="image-loader__image"
/>
<neon-image-loader
  :src="landscapeImage"
  alt="Landscape image without aspect ratio"
  class="image-loader__image"
/>`;

const containTemplate = `<neon-image-loader
  :src="portraitImage"
  alt="Portrait image with objet fit contain"
  object-fit="contain"
  class="image-loader__image-fixed"
/>
<neon-image-loader
  :src="landscapeImage"
  alt="Landscape image with objet fit contain"
  object-fit="contain"
  class="image-loader__image-fixed"
/>`;

const coverTemplate = `<neon-image-loader
  :src="portraitImage"
  alt="Portrait image with objet fit cover"
  object-fit="cover"
  class="image-loader__image-fixed"
/>
<neon-image-loader
  :src="landscapeImage"
  alt="Landscape image with objet fit cover"
  object-fit="cover"
  class="image-loader__image-fixed"
/>`;

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonImageLoader')));

const baseUrl = import.meta.env.VITE_BASE_URL;

const portraitImage = `${baseUrl}images/image-carousel/pic-01.png`;
const landscapeImage = `${baseUrl}images/image-carousel/pic-03.png`;
const errorImage = `${baseUrl}images/image-carousel/pic-01.jpg`;
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel" class="image-loader">
    <template #default>
      <neon-card>
        <neon-card-body>
          <p>
            NeonImageLoader is a component for rendering loading & error states for an image while asynchronously
            loading the image in the background.
            <br />
            Usage: define <em>max-width</em> CSS property on the NeonImageLoader component to control the size of the
            rendered image in relation to the provided width & height used for calculating the aspect ratio. To use the
            object-fit property also define a CSS height property and therefore the width/height component properties
            are not required.
          </p>
        </neon-card-body>
        <neon-card-body>
          <neon-stack :gap="NeonLayoutSize.Large">
            <h2 class="neon-h3">Neon Image Loader examples</h2>
            <neon-stack :gap="NeonLayoutSize.Small">
              <h3 class="neon-h3">Portrait</h3>
              <neon-inline :gap="NeonLayoutSize.Large" class="image-loader__images">
                <neon-image-loader
                  :delay="3000"
                  :height="800"
                  :src="portraitImage"
                  :width="523"
                  alt="Portrait image with aspect ratio"
                  class="image-loader__image"
                />
                <neon-image-loader
                  :delay="3000"
                  :src="portraitImage"
                  alt="Portrait image without aspect ratio"
                  class="image-loader__image"
                />
              </neon-inline>
              <br />
              <editor :model-value="portraitTemplate" />
            </neon-stack>
            <neon-stack :gap="NeonLayoutSize.Small">
              <h3 class="neon-h3">Landscape</h3>
              <neon-inline :gap="NeonLayoutSize.Large" class="image-loader__images">
                <neon-image-loader
                  :delay="3000"
                  :height="502"
                  :src="landscapeImage"
                  :width="750"
                  alt="Landscape image with aspect ratio"
                  class="image-loader__image"
                />
                <neon-image-loader
                  :delay="3000"
                  :src="landscapeImage"
                  alt="Landscape image without aspect ratio"
                  class="image-loader__image"
                />
              </neon-inline>
              <br />
              <editor :model-value="landscapeTemplate" />
            </neon-stack>
            <neon-stack :gap="NeonLayoutSize.Small">
              <h3 class="neon-h3">Error state</h3>
              <neon-inline :gap="NeonLayoutSize.Large" class="image-loader__images">
                <neon-image-loader
                  :delay="3000"
                  :height="502"
                  :src="errorImage"
                  :width="750"
                  alt="Landscape image with aspect ratio"
                  class="image-loader__image"
                />
                <neon-image-loader
                  :delay="3000"
                  :src="errorImage"
                  alt="Landscape image without aspect ratio"
                  class="image-loader__image"
                />
              </neon-inline>
            </neon-stack>
            <neon-stack :gap="NeonLayoutSize.Small">
              <h3 class="neon-h3">Object fit contain</h3>
              <neon-inline :gap="NeonLayoutSize.Large" class="image-loader__images">
                <neon-image-loader
                  :delay="3000"
                  :object-fit="NeonImageObjectFit.Contain"
                  :src="portraitImage"
                  alt="Portrait image with objet fit contain"
                  class="image-loader__image-fixed"
                />
                <neon-image-loader
                  :delay="3000"
                  :object-fit="NeonImageObjectFit.Contain"
                  :src="landscapeImage"
                  alt="Landscape image with objet fit contain"
                  class="image-loader__image-fixed"
                />
              </neon-inline>
              <br />
              <editor :model-value="containTemplate" />
            </neon-stack>
            <neon-stack :gap="NeonLayoutSize.Small">
              <h3 class="neon-h3">Object fit cover</h3>
              <neon-inline :gap="NeonLayoutSize.Large" class="image-loader__images">
                <neon-image-loader
                  :delay="3000"
                  :object-fit="NeonImageObjectFit.Cover"
                  :src="portraitImage"
                  alt="Portrait image with objet fit cover"
                  class="image-loader__image-fixed"
                />
                <neon-image-loader
                  :delay="3000"
                  :object-fit="NeonImageObjectFit.Cover"
                  :src="landscapeImage"
                  alt="Landscape image with objet fit cover"
                  class="image-loader__image-fixed"
                />
              </neon-inline>
              <br />
              <editor :model-value="coverTemplate" />
            </neon-stack>
          </neon-stack>
        </neon-card-body>
      </neon-card>
    </template>
  </component-documentation>
</template>

<style lang="scss">
.image-loader {
  .image-loader__images {
    align-items: flex-start;
  }

  .image-loader__image {
    max-width: 250rem;
  }

  .image-loader__image-fixed {
    max-width: 250rem;
    max-height: 250rem;
  }
}
</style>
