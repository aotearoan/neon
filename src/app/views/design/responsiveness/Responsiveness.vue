<script lang="ts" setup>
import { ref } from 'vue';
import { NeonAnchor, NeonCard, NeonCardBody, NeonCardHeader, NeonLayoutSize, NeonLink, NeonStack } from '@/neon';
import Editor from '@/app/components/editor/Editor.vue';

const sassExample = ref(`@use '@aotearoan/neon/sass/includes/responsive';

@include responsive.responsive(larger-than-tablet) {
  // add desired larger-than-tablet responsive styling here
}`);

const typescriptExample = ref(`const responsiveView = ref<boolean>(false);

const handleResize = () => {
  responsiveView.value = window.matchMedia(NeonResponsiveUtils.breakpoints[NeonResponsive.MobileLarge]).matches;
}

onMounted(() => {
  window.addEventListener('resize', handleResize, { passive: true });
  handleResize();
});

onUnmounted(() => {
  window.removeEventListener('resize', handleResize);
});`);
</script>

<template>
  <neon-stack :gap="NeonLayoutSize.Large">
    <neon-card>
      <neon-card-header>
        <h1>Responsiveness</h1>
      </neon-card-header>
    </neon-card>
    <neon-card>
      <neon-card-body>
        <neon-anchor id="breakpoints" />
        <h2 class="neon-h4">Breakpoints</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <p>
            Neon comes with a predefined set of breakpoints both in SASS and Typescript. Breakpoints are defined in both
            directions e.g. <em>tablet</em> and <em>larger-than-tablet</em>.
          </p>
          <neon-stack :gap="NeonLayoutSize.Small">
            <p>Here are the defined breakpoints:</p>
            <ul>
              <li>mobile (max-width: 414px)</li>
              <li>larger-than-mobile (min-width: 415px)</li>
              <li>mobile-large (max-width: 767px)</li>
              <li>larger-than-mobile-large (min-width: 768px)</li>
              <li>tablet (max-width: 1023px)</li>
              <li>larger-than-tablet (min-width: 1024px)</li>
              <li>desktop (max-width: 1439px)</li>
              <li>desktop-large (min-width: 1440px)</li>
            </ul>
          </neon-stack>
        </neon-stack>
        <br />
        <h2 class="neon-h4">Minimum width</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <p>
            The minimum content width supported on mobile is 360px AKA 360rem. This <em>includes</em> the 16px
            horizontal gutter. All components support this minimum size.
          </p>
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <neon-anchor id="sass-mixins" />
        <h2 class="neon-h4">SASS Mixins</h2>
        <neon-stack :gap="NeonLayoutSize.Small">
          <p>A SASS mixin <strong>responsive(breakpoint)</strong> is provided for convenience, e.g.</p>
          <editor :model-value="sassExample" language="scss" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <neon-anchor id="typescript" />
        <h2 class="neon-h4">Typescript</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <p>
            <neon-link href="/utils/common/responsive/NeonResponsiveUtils">NeonResponsiveUtils</neon-link>
            also defines the same breakpoints for use in Typescript/Javascript.
          </p>
          <neon-stack :gap="NeonLayoutSize.Small">
            <p>
              Using SASS breakpoints should be preferred, however sometimes this is not enough. Use
              NeonResponsiveUtils.breakpoints in combination with a window resize listener to manage changes in the
              responsive breakpoints, e.g.
            </p>
            <editor :model-value="typescriptExample" language="typescript" />
          </neon-stack>
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </neon-stack>
</template>
