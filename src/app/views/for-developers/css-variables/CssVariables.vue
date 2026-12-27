<script lang="ts" setup>
import { computed, onMounted, ref } from 'vue';
import {
  NeonCard,
  NeonCardBody,
  NeonCardHeader,
  NeonCardList,
  type NeonCardListModel,
  NeonInput,
  NeonLayoutSize,
  type NeonLoadOnDemandModel,
  NeonStack,
} from '@/neon';
import { CssVariablesService } from '@/app/service/CssVariablesService';
import type { CssVariable } from '@/app/model/css';
import CssVariableCard from '@/app/components/css-variable-card/CssVariableCard.vue';

const variables = ref<CssVariable[]>([]);
const filteredVariables = computed<NeonCardListModel<CssVariable>[]>(() => {
  const filterString = filter.value.toLowerCase();
  return variables.value
    .filter((variable) => variable.name.toLowerCase().includes(filterString))
    .map((variable) => ({ model: variable }));
});

const filter = ref<string>('');

const loadOnDemandConfig = computed<NeonLoadOnDemandModel>(() => ({ total: filteredVariables.value.length }));

onMounted(async () => {
  variables.value = await CssVariablesService.getVariables();
});
</script>

<template>
  <neon-stack :gap="NeonLayoutSize.Large">
    <neon-card>
      <neon-card-header>
        <h1>CSS Variables</h1>
      </neon-card-header>
    </neon-card>
    <neon-card>
      <neon-card-body>
        <h2 class="neon-h4">Variable list</h2>
        <neon-stack :gap="NeonLayoutSize.Medium">
          <p>Here is the list of customizable CSS variables that are provided in Neon.</p>
          <p>Set these variables in any scoped context to override the default values</p>
          <neon-card-list :items="filteredVariables" :load-on-demand="loadOnDemandConfig">
            <template #header>
              <neon-input v-model="filter" placeholder="Filter..." />
            </template>
            <template #card="{ model, index }">
              <css-variable-card :variable="model" />
            </template>
          </neon-card-list>
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </neon-stack>
</template>
