<script lang="ts" setup>
import { ref } from 'vue';
import { NeonAnchor, NeonCard, NeonCardBody, NeonCardHeader, NeonLayoutSize, NeonLink, NeonStack } from '@/neon';
import Editor from '@/app/components/editor/Editor.vue';

const darkModeExample = ref('<html class="app neon neon-mode--dark">');
const appClassExample = ref('<div id="app" class="neon-app">');

const importComponents = ref(`import { NeonButton } from '@aotearoan/neon';

export default defineComponent({
  name: 'SomeComponent',
  components: {
    NeonButton,
  },
  ...
});`);
</script>

<template>
  <neon-stack>
    <neon-card>
      <neon-card-header>
        <h1>Getting Started</h1>
      </neon-card-header>
    </neon-card>
    <neon-card>
      <neon-card-body>
        <neon-anchor id="installation" />
        <h2 class="neon-h4">Installation</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Small">
            <p>Install with NPM:</p>
            <editor language="bash" model-value="npm install @aotearoan/neon" />
          </neon-stack>
          <neon-stack :gap="NeonLayoutSize.Small">
            <p>or yarn:</p>
            <editor language="bash" model-value="yarn add @aotearoan/neon" />
          </neon-stack>
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <neon-anchor id="typescript" />
        <h2 class="neon-h4">Javascript/Typescript</h2>
        <neon-stack :gap="NeonLayoutSize.Small">
          <p>Import components and supporting classes like so:</p>
          <editor :model-value="importComponents" language="typescript" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <neon-anchor id="sass" />
        <h2 class="neon-h4">SASS</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Small">
            <p>Import the theme:</p>
            <editor language="scss" model-value="@use '@aotearoan/neon/theme';" />
          </neon-stack>
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <neon-anchor id="html" />
        <h2 class="neon-h4">HTML</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Small">
            <p>
              Add the necessary <em>app</em> & <em>neon</em> styles to the HTML element as well as the light/dark mode,
              e.g. to set dark mode by default:
            </p>
            <editor :model-value="darkModeExample" language="html" />
            <p>Add the <em>neon-app</em> class to the Vue app binding div:</p>
            <editor :model-value="appClassExample" language="html" />
          </neon-stack>
          <p>
            For more information on dynamically changing the mode see
            <neon-link href="/design/theming#dark-mode">Dark mode</neon-link>
            .
          </p>
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </neon-stack>
</template>
