<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import {
  NeonCard,
  NeonCardBody,
  NeonInline,
  NeonLayoutSize,
  NeonNotificationCounter,
  NeonNotificationCounterColor,
  NeonStack,
  NeonSwitch,
} from '@/neon';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('A component for notifying the user of new items');

const active = ref(true);

const template = `<neon-notification-counter :active="active" />
<neon-notification-counter :count="9" :active="active" />
<neon-notification-counter :count="42" :active="active" />
<neon-notification-counter :count="9" color="brand" :active="active" />`;

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonNotificationCounter')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <p>
          Place a <strong>NeonNotificationCounter</strong> inside a positioned flex element and it will position the
          styled counter in the top right hand corner of the parent.
        </p>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Notification counters</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-inline :gap="NeonLayoutSize.Large" class="example--margin-top">
            <span class="positioned-element">No value<neon-notification-counter :active="active" /></span>
            <span class="positioned-element">With value<neon-notification-counter :active="active" :count="9" /></span>
            <span class="positioned-element"
              >Large number<neon-notification-counter :active="active" :count="42"
            /></span>
            <span class="positioned-element"
              >With color<neon-notification-counter
                :active="active"
                :color="NeonNotificationCounterColor.Brand"
                :count="9"
            /></span>
          </neon-inline>
          <neon-switch v-model="active" label="Activate notifications" />
          <editor :model-value="template" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>
