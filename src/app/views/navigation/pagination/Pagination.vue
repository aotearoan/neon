<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { NeonCard, NeonCardBody, NeonLayoutSize, NeonPagination, NeonStack } from '@/neon';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Display pagination controls for a list of items');

const template = `<neon-pagination :total="77" :page-size="20" :page="1" url-template="https://aotearoan.com?page={page}" />
<neon-pagination :total="100" :page-size="20" :page="1" url-template="https://aotearoan.com?page={page}" />
<neon-pagination :total="120" :page-size="20" :page="1" url-template="https://aotearoan.com?page={page}" />
<neon-pagination :total="4936" :page-size="20" :page="2" url-template="https://aotearoan.com?page={page}" />
<neon-pagination :total="4936" :page-size="20" :page="3" url-template="https://aotearoan.com?page={page}" />
<neon-pagination :total="4936" :page-size="20" :page="4" url-template="https://aotearoan.com?page={page}" />
<neon-pagination :total="4936" :page-size="20" :page="5" url-template="https://aotearoan.com?page={page}" />
<neon-pagination
  :total="4936"
  :page-size="20"
  :page="243"
  url-template="https://aotearoan.com?page={page}"
/>
<neon-pagination
  :total="4936"
  :page-size="20"
  :page="244"
  url-template="https://aotearoan.com?page={page}"
/>
<neon-pagination
  :total="4936"
  :page-size="20"
  :page="245"
  url-template="https://aotearoan.com?page={page}"
/>
<neon-pagination
  :total="4936"
  :page-size="20"
  :page="246"
  url-template="https://aotearoan.com?page={page}"
/>
<neon-pagination
  :total="4936"
  :page-size="20"
  :page="247"
  url-template="https://aotearoan.com?page={page}"
/>
<neon-pagination
  :total="4936"
  :page-size="20"
  :page="9"
  url-template="https://aotearoan.com?page={page}"
  display-first-and-last
/>`;

const page = ref(1);
const templateClickable = '<neon-pagination :total="77" :page-size="20" :page="page" @page-change="changePage" />';

const changePage = (newPage: number) => {
  page.value = newPage;
};

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonPagination')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <neon-stack :gap="NeonLayoutSize.Large">
          <p>
            A pagination component that displays a list of page numbers and allows the user to navigate between pages.
            Typically, the component displays the first and last page numbers and 3 pages before and after the current
            page.
          </p>
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Layout Examples</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-pagination :page="1" :page-size="20" :total="77" url-template="https://aotearoan.com?page={page}" />
          <neon-pagination :page="1" :page-size="20" :total="100" url-template="https://aotearoan.com?page={page}" />
          <neon-pagination :page="1" :page-size="20" :total="120" url-template="https://aotearoan.com?page={page}" />
          <neon-pagination :page="2" :page-size="20" :total="4936" url-template="https://aotearoan.com?page={page}" />
          <neon-pagination :page="3" :page-size="20" :total="4936" url-template="https://aotearoan.com?page={page}" />
          <neon-pagination :page="4" :page-size="20" :total="4936" url-template="https://aotearoan.com?page={page}" />
          <neon-pagination :page="5" :page-size="20" :total="4936" url-template="https://aotearoan.com?page={page}" />
          <neon-pagination :page="243" :page-size="20" :total="4936" url-template="https://aotearoan.com?page={page}" />
          <neon-pagination :page="244" :page-size="20" :total="4936" url-template="https://aotearoan.com?page={page}" />
          <neon-pagination :page="245" :page-size="20" :total="4936" url-template="https://aotearoan.com?page={page}" />
          <neon-pagination :page="246" :page-size="20" :total="4936" url-template="https://aotearoan.com?page={page}" />
          <neon-pagination :page="247" :page-size="20" :total="4936" url-template="https://aotearoan.com?page={page}" />
          <neon-pagination
            :page="9"
            :page-size="20"
            :total="4936"
            display-first-and-last
            url-template="https://aotearoan.com?page={page}"
          />
          <editor :model-value="template" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Click handler examples</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-pagination :page="page" :page-size="20" :total="77" @page-change="changePage" />
          <editor :model-value="templateClickable" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>
