import { defineComponent, onMounted, ref } from 'vue';
import { NeonCard, NeonCardBody, NeonCardHeader, NeonImageLoader, NeonInline, NeonStack } from '@/neon';
import Editor from '@/app/components/editor/Editor.vue';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';

export default defineComponent({
  name: 'ImageDevice',
  components: {
    NeonInline,
    NeonCard,
    NeonCardBody,
    NeonCardHeader,
    NeonImageLoader,
    NeonStack,
    ComponentDocumentation,
    Editor,
  },
  setup() {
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

    return {
      menuModel,
      headline,
      portraitTemplate,
      landscapeTemplate,
      errorImage,
      containTemplate,
      coverTemplate,
      portraitImage,
      landscapeImage,
    };
  },
});
