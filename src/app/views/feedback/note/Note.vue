<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import { NeonCard, NeonCardBody, NeonLayoutSize, NeonNote, NeonNoteColor, NeonStack } from '@/neon';
import Editor from '@/app/components/editor/Editor.vue';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Display on page notifications to users');

const noteOpen = ref(true);
const closeNote = () => (noteOpen.value = false);

const blockQuoteTemplate = `<blockquote>
  <p><strong>Note:</strong> Shoreditch swag neutral, sriracha vinyl af tacos viral photo booth pinterest blue
    bottle activated charcoal bicycle rights adaptogen.</p>
</blockquote>`;

const defaultNoteTemplate = `<neon-note title="Note title">
  <p><strong>Note:</strong> Shoreditch swag neutral, sriracha vinyl af tacos viral photo booth pinterest blue
    bottle activated charcoal bicycle rights adaptogen.</p>
</neon-note>`;

const withCloseTemplate = `<neon-note v-if="noteOpen" :closable="true" @close-note="closeNote()">
  <p><strong>Note:</strong> Shoreditch swag neutral, sriracha vinyl af tacos viral photo booth pinterest blue
    bottle activated charcoal bicycle rights adaptogen.</p>
</neon-note>`;

const coloredTemplate = `<neon-note color="info" title="Note title">
  <p>Shoreditch swag neutral, sriracha vinyl af tacos viral photo booth pinterest blue
    bottle activated charcoal bicycle rights adaptogen.</p>
</neon-note>
<neon-note color="success" title="Note title">
  <p>Shoreditch swag neutral, sriracha vinyl af tacos viral photo booth pinterest blue
    bottle activated charcoal bicycle rights adaptogen.</p>
</neon-note>
<neon-note color="brand" title="Note title only"></neon-note>`;

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonNote')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <neon-stack :gap="NeonLayoutSize.Large">
          <p>
            <strong>NeonNote</strong> is designed to display notes, hints or quotes to the user. Notes are available in
            all colors and they can also be configured with a close button.
          </p>
          <p>
            By default, <strong>blockquote</strong> HTML elements are styled as notes in the <em>primary</em> color.
          </p>
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Blockquote</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <blockquote>
            <p>
              Shoreditch swag neutral, sriracha vinyl af tacos viral photo booth pinterest blue bottle activated
              charcoal bicycle rights adaptogen.
            </p>
          </blockquote>
          <editor :model-value="blockQuoteTemplate" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Default note</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-note title="Note title">
            <p>
              Shoreditch swag neutral, sriracha vinyl af tacos viral photo booth pinterest blue bottle activated
              charcoal bicycle rights adaptogen.
            </p>
          </neon-note>
          <editor :model-value="defaultNoteTemplate" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Note with close</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-note v-if="noteOpen" :closable="true" @close-note="closeNote()">
            <p>
              Shoreditch swag neutral, sriracha vinyl af tacos viral photo booth pinterest blue bottle activated
              charcoal bicycle rights adaptogen.
            </p>
          </neon-note>
          <editor :model-value="withCloseTemplate" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Colored notes</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-note :color="NeonNoteColor.Info" title="Note title">
            <p>
              Shoreditch swag neutral, sriracha vinyl af tacos viral photo booth pinterest blue bottle activated
              charcoal bicycle rights adaptogen.
            </p>
          </neon-note>
          <neon-note :color="NeonNoteColor.Success" title="Note title">
            <p>
              Shoreditch swag neutral, sriracha vinyl af tacos viral photo booth pinterest blue bottle activated
              charcoal bicycle rights adaptogen.
            </p>
          </neon-note>
          <neon-note :color="NeonNoteColor.Brand" title="Note title only"></neon-note>
          <editor :model-value="coloredTemplate" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>
