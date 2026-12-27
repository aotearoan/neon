<script lang="ts" setup>
import {
  NeonBreadcrumbResponsiveStyle,
  NeonBreadcrumbs,
  NeonCard,
  NeonCardBody,
  NeonLayoutSize,
  NeonStack,
} from '@/neon';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';
import { onMounted, ref } from 'vue';
import { breadcrumbsFixture, breadcrumbsTextOnlyFixture } from '@/fixtures/navigation/breadcrumbs/BreadcrumbsFixture';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Breadcrumb navigation with a back button');
const exampleAll = ref('<neon-breadcrumbs :breadcrumbs="breadcrumbs" />');
const exampleText = ref('<neon-breadcrumbs :breadcrumbs="breadcrumbsText" />');
const exampleBack = ref('<neon-breadcrumbs />');
const exampleBackOnly = ref('<neon-breadcrumbs :breadcrumbs="breadcrumbs" responsive-style="back-only" />');
const exampleBreadcrumbs = ref('<neon-breadcrumbs :back-button="false" :breadcrumbs="breadcrumbs" />');

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonBreadcrumbs')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <p>
          The <em>NeonBreadcrumbs</em> component displays an optional list of breadcrumbs with an optional back button.
          This is used in the <em>NeonHeader</em> component to display the current page hierarchy.
        </p>
      </neon-card-body>
      <neon-card-body>
        <neon-stack :gap="NeonLayoutSize.Large">
          <h2 class="neon-h3">With both back and breadcrumbs</h2>
          <neon-breadcrumbs :breadcrumbs="breadcrumbsFixture()" />
          <editor :model-value="exampleAll" language="html" />
          <h2 class="neon-h3">Without link, just text</h2>
          <neon-breadcrumbs :breadcrumbs="breadcrumbsTextOnlyFixture()" />
          <editor :model-value="exampleText" language="html" />
          <h2 class="neon-h3">Back button only</h2>
          <neon-breadcrumbs />
          <editor :model-value="exampleBack" language="html" />
          <h2 class="neon-h3">Breadcrumbs only</h2>
          <neon-breadcrumbs :back-button="false" :breadcrumbs="breadcrumbsFixture()" />
          <editor :model-value="exampleBreadcrumbs" language="html" />
          <h2 class="neon-h3">Responsive BackOnly</h2>
          <neon-breadcrumbs
            :breadcrumbs="breadcrumbsFixture()"
            :responsive-style="NeonBreadcrumbResponsiveStyle.BackOnly"
          />
          <editor :model-value="exampleBackOnly" language="html" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>
