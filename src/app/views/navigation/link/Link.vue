<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { NeonCard, NeonCardBody, NeonLayoutSize, NeonLink, NeonStack, NeonToastService } from '@/neon';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Display any type of link to the user');

const toast = () => {
  NeonToastService.success({ title: 'Link clicked!' });
};

const template = `<div>
  <p>This is some text with a
    <neon-link href="/">link</neon-link>
    embedded in it.
  </p>
  <neon-link href="/">Router link</neon-link>
  <neon-link href="http://www.getskeleton.com" :external-indicator="true" target="_blank">External link
  </neon-link>
  <neon-link aria-label="Link title" @click="toast()">Link with click handler</neon-link>
  <neon-link :no-style="true" aria-label="Link title" @click="toast()">Unstyled link</neon-link>
</div>`;

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonLink')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <neon-stack :gap="NeonLayoutSize.Large">
          <p>
            Use the <strong>NeonLink</strong> component to display links to the user. These links can be internal router
            links (relative href), external links (absolute href) or click handlers (not href and an @click event
            handler).
          </p>
          <p>NOTE: HTML &lt;a&gt; links are styled in the same way as <strong>NeonLink</strong> components.</p>
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Link examples</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <div>
            <p>
              This is some text with a
              <neon-link href="/">link</neon-link>
              embedded in it.
            </p>
            <neon-link href="/">Router link</neon-link>
            <neon-link :external-indicator="true" href="http://www.getskeleton.com" target="_blank"
              >External link
            </neon-link>
            <neon-link aria-label="Link title" @click="toast()">Link with click handler</neon-link>
            <neon-link :no-style="true" aria-label="Link title" @click="toast()">Unstyled link</neon-link>
          </div>
          <editor :model-value="template" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>
