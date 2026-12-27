<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { NeonCard, NeonCardBody, NeonImageCarousel, NeonStack } from '@/neon';
import Editor from '@/app/components/editor/Editor.vue';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Display multiple images in a carousel navigation component');

const template = `<neon-image-carousel :images="images" id="carousel-id" class="image-carousel" />`;

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonImageCarousel')));

const baseUrl = import.meta.env.VITE_BASE_URL;

const images = [
  {
    src: baseUrl + 'images/image-carousel/pic-01.png',
    alt: 'Mona Lisa - Leonardo da Vinci',
  },
  {
    src: baseUrl + 'images/image-carousel/pic-02.png',
    alt: 'Starry night - Vincent van Gogh',
  },
  {
    src: baseUrl + 'images/image-carousel/pic-03.png',
    alt: 'Sunset on the Seine at Lavacourt - Claude Monet',
  },
  {
    src: baseUrl + 'images/image-carousel/pic-04.png',
    alt: 'Water Lilies - Claude Monet',
  },
  {
    src: baseUrl + 'images/image-carousel/pic-05.png',
    alt: 'The Kiss - Gustav Klimt',
  },
  {
    src: baseUrl + 'images/image-carousel/pic-06.png',
    alt: 'Nighthawks - Edward Hopper',
  },
  {
    src: baseUrl + 'images/image-carousel/pic-07.png',
    alt: 'Study for A Sunday on La Grande Jatte - Georges Seurat',
  },
  {
    src: baseUrl + 'images/image-carousel/pic-08.png',
    alt: 'Impression, Sunrise [close up] -  Claude Monet',
  },
  {
    src: 'images/image-carousel/pic-09.png',
    alt: 'Gala Contemplating the Mediterranean Sea which at Twenty Meters Becomes the Portrait of Abraham Lincoln-Homage to Rothko - Salvador Dalí',
  },
  {
    src: 'images/image-carousel/pic-10.gif',
    alt: 'XCOPY Right Click and Save As guy',
  },
  {
    src: 'images/image-carousel/video-01.mp4',
    alt: 'A video artwork by Joe Pease',
  },
];
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel" class="image-carousel">
    <template #default>
      <neon-card>
        <neon-card-body>
          <p>
            The <strong>NeonImageCarousel</strong> is used to display a carousel of images and videos for the user to
            swipe through. NOTE: It is recommended to explicitly set the width & height of the carousel via CSS, this
            will ensure it will not be impacted by images with different aspect ratios. Images and videos are
            automatically resized to fit the carousel dimensions. Currently, only videos having the
            <strong>.mp4</strong> will be displayed.
          </p>
        </neon-card-body>
        <neon-card-body>
          <neon-stack size="s">
            <h2 class="neon-h3">Neon Image Carousel</h2>
            <neon-image-carousel :images="images" class="image-carousel__wrapper" />
            <br />
            <editor :model-value="template" />
          </neon-stack>
        </neon-card-body>
      </neon-card>
    </template>
  </component-documentation>
</template>

<style lang="scss" scoped>
@use '../../../../sass/includes/responsive';

.image-carousel {
  .image-carousel__wrapper {
    width: 500rem;
    height: 500rem;

    @include responsive.responsive(mobile-large) {
      margin: 0 auto;
      width: 300rem;
      height: 300rem;
    }
  }
}
</style>
