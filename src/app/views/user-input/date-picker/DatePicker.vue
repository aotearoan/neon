<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import {
  NeonCard,
  NeonCardBody,
  NeonDatePicker,
  NeonDateUtils,
  NeonDropdownPlacement,
  NeonInputColor,
  NeonLayoutSize,
  NeonLink,
  NeonSize,
  NeonStack,
} from '@/neon';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Enhanced HTML native date picker');

const today = new Date();
today.setDate(today.getDate() + 2);
const dateSmall = ref<string>(NeonDateUtils.dateToIso(today));
const dateMedium = ref<string>(NeonDateUtils.dateToIso(today));
const dateLarge = ref<string>(NeonDateUtils.dateToIso(today));
const dateDisabled = ref<string>(NeonDateUtils.dateToIso(today));
const datesDisabled = ref<string>(NeonDateUtils.dateToIso(today));
const dateValidRange = ref<string>(NeonDateUtils.dateToIso(today));
const dateLocale = ref<string>(NeonDateUtils.dateToIso(today));
const datePlacement = ref<string>(NeonDateUtils.dateToIso(today));

const restrictedDate = new Date();
restrictedDate.setDate(restrictedDate.getDate() - 5);
const minDate = ref<string>(NeonDateUtils.dateToIso(restrictedDate));
restrictedDate.setDate(restrictedDate.getDate() + 10);
const maxDate = ref<string>(NeonDateUtils.dateToIso(restrictedDate));

const disabledDates: string[] = [];
today.setDate(today.getDate() + 1);
disabledDates.push(NeonDateUtils.dateToIso(today));
today.setDate(today.getDate() + 1);
disabledDates.push(NeonDateUtils.dateToIso(today));
today.setDate(today.getDate() + 1);
disabledDates.push(NeonDateUtils.dateToIso(today));

const dateSizeExamples = `<neon-date-picker v-model="dateSmall" size="s" />
<neon-date-picker v-model="dateMedium" size="m" />
<neon-date-picker v-model="dateLarge" size="l" />`;

const dateColorExamples = `<neon-date-picker v-model="dateSmall" color="brand" />
          <neon-date-picker v-model="dateLarge" color="info" />`;

const dateDisabledExamples = `<neon-date-picker v-model="dateDisabled" :disabled="true" />
<neon-date-picker v-model="datesDisabled" :disabled-dates="disabledDates" />
<neon-date-picker v-model="dateValidRange" :max="maxDate" :min="minDate" />`;

const dateLocaleExample = '<neon-date-picker v-model="dateLocale" locale="ja-JP" />';

const datePlacementExample = '<neon-date-picker v-model="dateLocale" placement="top-left" />';

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonDatePicker')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <p>
          <strong>NeonDatePicker</strong> is the equivalent of the native
          <neon-link href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/date" target="_blank">
            HTML Date Input
          </neon-link>
          . It accepts an
          <neon-link href="https://en.wikipedia.org/wiki/ISO_8601" target="_blank"> ISO 8601</neon-link>
          date string as values & allows the user to select a date. Dates are formatted with the provided locale, if
          none is provided the browser locale is used as a default. On touch devices the native date picker is presented
          to the user.
        </p>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Size examples</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium" class="date-example">
            <neon-date-picker v-model="dateSmall" :size="NeonSize.Small" />
            <neon-date-picker v-model="dateMedium" :size="NeonSize.Medium" />
            <neon-date-picker v-model="dateLarge" :size="NeonSize.Large" />
          </neon-stack>
          <editor :model-value="dateSizeExamples" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Color examples</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium" class="date-example">
            <neon-date-picker v-model="dateSmall" :color="NeonInputColor.Brand" />
            <neon-date-picker v-model="dateLarge" :color="NeonInputColor.Info" />
          </neon-stack>
          <editor :model-value="dateColorExamples" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Disabled examples</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium" class="date-example">
            <h3 class="neon-h6">Disabled input</h3>
            <neon-date-picker v-model="dateDisabled" :disabled="true" />
            <h3 class="neon-h6">Disabled specific date selection</h3>
            <neon-date-picker v-model="datesDisabled" :disabled-dates="disabledDates" />
            <h3 class="neon-h6">Specified date range<br />(min={{ minDate }}, max={{ maxDate }})</h3>
            <neon-date-picker v-model="dateValidRange" :max="maxDate" :min="minDate" />
          </neon-stack>
          <editor :model-value="dateDisabledExamples" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Locale example</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-date-picker v-model="dateLocale" locale="ja-JP" />
          <editor :model-value="dateLocaleExample" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Placement example</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-date-picker v-model="datePlacement" :placement="NeonDropdownPlacement.TopLeft" />
          <editor :model-value="datePlacementExample" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>
