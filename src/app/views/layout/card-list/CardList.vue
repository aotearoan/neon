<script lang="ts" setup>
import { computed, onMounted, ref } from 'vue';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';
import {
  NeonCard,
  NeonCardBody,
  NeonCardList,
  NeonCardListColor,
  type NeonCardListModel,
  NeonCardListStyle,
  NeonInput,
  NeonLayoutSize,
  NeonSize,
  NeonStack,
} from '@/neon';
import type { CardListModel } from '@/fixtures/CardListModelFixture';
import { CardListModelFixture } from '@/fixtures/CardListModelFixture';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Display a list of cards');

const onDemandTemplate = `<neon-card-list
  :items="onDemandFilteredModel"
  :load-on-demand="onDemandConfig"
  color="brand"
  @show-more="onDemandShowMore"
>
  <template #header>
    <neon-input v-model="onDemandFilter" placeholder="Filter results…" size="s" />
  </template>
  <template #card="{ model, index }">
    <div class="card-contents">
      <span class="card-title">{{ model.title }}</span>
      <span class="card-description">{{ model.description }}</span>
    </div>
  </template>
</neon-card-list>`;

const onDemandModel = ref<NeonCardListModel<CardListModel>[]>(CardListModelFixture(5, 'http://getskeleton.com'));
const onDemandFilteredModel = computed<NeonCardListModel<CardListModel>[]>(() =>
  onDemandFilter.value === ''
    ? onDemandModel.value
    : onDemandModel.value.filter((item) => (item.model.title + item.model.description).includes(onDemandFilter.value)),
);
const onDemandFilter = ref<string>('');
const onDemandConfig = computed(() => ({
  total: onDemandFilter.value === '' ? 10 : onDemandFilteredModel.value.length,
}));
const onDemandShowMore = () => {
  onDemandModel.value = [...onDemandModel.value, ...CardListModelFixture(5, 'http://getskeleton.com', 5)];
};

const paginationTemplate = `<neon-card-list :items="paginationFilteredModel" :pagination="paginationConfig" color="brand">
  <template #header>
    <neon-input v-model="paginationFilter" placeholder="Filter results…" size="s" />
  </template>
  <template #card="{ model, index }">
    <div class="card-contents">
      <span class="card-title">{{ model.title }}</span>
      <span class="card-description">{{ model.description }}</span>
    </div>
  </template>
</neon-card-list>`;

const paginationClickHandlerTemplate = `<neon-card-list
  :items="paginationFilteredModel"
  :pagination="paginationNoUrlConfig"
  color="brand"
  @page-change="changePage"
>
  <template #header>
    <neon-input v-model="paginationFilter" placeholder="Filter results…" size="s" />
  </template>
  <template #card="{ model }">
    <div class="card-contents">
      <span class="card-title">{{ model.title }}</span>
      <span class="card-description">{{ model.description }}</span>
    </div>
  </template>
</neon-card-list>`;

const paginationModel = ref<NeonCardListModel<CardListModel>[]>(CardListModelFixture(5, 'http://getskeleton.com'));
const paginationFilteredModel = computed<NeonCardListModel<CardListModel>[]>(() =>
  paginationFilter.value === ''
    ? paginationModel.value
    : paginationModel.value.filter((item) =>
        (item.model.title + item.model.description).includes(paginationFilter.value),
      ),
);
const paginationFilter = ref<string>('');
const paginationConfig = computed(() => ({
  page: 1,
  urlTemplate: 'entity/?page={page}',
  pageSize: 2,
  total: 100,
}));

const paginationNoUrlConfig = ref({
  page: 1,
  pageSize: 2,
  total: 100,
});

const changePage = (page: number) => {
  paginationNoUrlConfig.value = { ...paginationNoUrlConfig.value, page };
};

const sortableTemplate = `<neon-card-list :items="sortableModel" :sortable="true" color="brand" @sort="onSort">
  <template #card="{ model }">
    <div class="card-contents">
      <span class="card-title">{{ model.title }}</span>
      <span class="card-description">{{ model.description }}</span>
    </div>
  </template>
</neon-card-list>`;

const sortableModel = ref<NeonCardListModel<CardListModel>[]>(CardListModelFixture(5, undefined, 0, true));

const onSort = (items: NeonCardListModel<CardListModel>[]) => {
  sortableModel.value = items;
};

const selectableTemplate = `<neon-card-list
  :items="selectableFilteredModel"
  :load-on-demand="selectableConfig"
  color="brand"
  :selectable="true"
  @toggle-selected="toggleSelected"
>
  <template #header>
    <neon-input v-model="selectableFilter" placeholder="Filter results…" size="s" />
  </template>
  <template #card="{ model, index }">
    <div class="card-contents">
      <span class="card-title">{{ model.title }}</span>
      <span class="card-description">{{ model.description }}</span>
    </div>
  </template>
</neon-card-list>`;

const singleSelectableTemplate = `<neon-card-list
  :items="singleSelectableFilteredModel"
  :load-on-demand="singleSelectableConfig"
  :multiple="false"
  :selectable="true"
  color="brand"
  @toggle-selected="toggleSingleSelected"
>
  <template #header>
    <neon-input v-model="singleSelectableFilter" placeholder="Filter results…" size="s" />
  </template>
  <template #card="{ model, index }">
    <div class="card-contents">
      <span class="card-title">{{ model.title }}</span>
      <span class="card-description">{{ model.description }}</span>
    </div>
  </template>
</neon-card-list>`;

const selectableModel = ref<NeonCardListModel<CardListModel>[]>(CardListModelFixture(5, undefined, 0, true));
const selectableFilteredModel = computed<NeonCardListModel<CardListModel>[]>(() =>
  selectableFilter.value === ''
    ? selectableModel.value
    : selectableModel.value.filter((item) =>
        (item.model.title + item.model.description).includes(selectableFilter.value),
      ),
);
const selectableFilter = ref<string>('');
const selectableConfig = computed(() => ({
  page: 1,
  urlTemplate: 'entity/?page={page}',
  pageSize: 2,
  total: 100,
}));

const toggleSelected = (id: string, selected: boolean) => {
  selectableModel.value.filter((item) => item.model.id === id).map((item) => (item.selected = selected));
  selectableModel.value = [...selectableModel.value];
};

const singleSelectableModel = ref<NeonCardListModel<CardListModel>[]>(CardListModelFixture(5, undefined, 0, true));
const singleSelectableFilteredModel = computed<NeonCardListModel<CardListModel>[]>(() =>
  singleSelectableFilter.value === ''
    ? singleSelectableModel.value
    : singleSelectableModel.value.filter((item) =>
        (item.model.title + item.model.description).includes(singleSelectableFilter.value),
      ),
);
const singleSelectableFilter = ref<string>('');
const singleSelectableConfig = computed(() => ({
  page: 1,
  urlTemplate: 'entity/?page={page}',
  pageSize: 2,
  total: 100,
}));

const toggleSingleSelected = (id: string) => {
  singleSelectableModel.value.forEach((item) => (item.selected = id === item.model.id));
  singleSelectableModel.value = [...singleSelectableModel.value];
};

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonCardList')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <p>
          Represent lists of objects as cards. This is intended to be a more responsive replacement for tables. This
          component will display a list of items as responsive cards. The implementation supports either pagination OR
          display of a count (x of y) and a <em>Show more</em> button to load more results. There is also a header slot
          for adding filtering or other content above the list. A slot is provided with card <em>model</em> &
          <em>index</em> parameters for customising how to display the model for each card.
        </p>
      </neon-card-body>
      <neon-card-body>
        <neon-stack :gap="NeonLayoutSize.Large">
          <h2 class="neon-h3">Pagination example</h2>
          <neon-card-list
            :color="NeonCardListColor.Brand"
            :items="paginationFilteredModel"
            :pagination="paginationConfig"
          >
            <template #header>
              <neon-input v-model="paginationFilter" :size="NeonSize.Small" placeholder="Filter results…" />
            </template>
            <template #card="{ model }">
              <div class="card-contents">
                <span class="card-title">{{ model.title }}</span>
                <span class="card-description">{{ model.description }}</span>
              </div>
            </template>
          </neon-card-list>
          <editor :model-value="paginationTemplate" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <neon-stack :gap="NeonLayoutSize.Large">
          <h2 class="neon-h3">Pagination with click handler example</h2>
          <neon-card-list
            :color="NeonCardListColor.Brand"
            :items="paginationFilteredModel"
            :pagination="paginationNoUrlConfig"
            @page-change="changePage"
          >
            <template #header>
              <neon-input v-model="paginationFilter" :size="NeonSize.Small" placeholder="Filter results…" />
            </template>
            <template #card="{ model }">
              <div class="card-contents">
                <span class="card-title">{{ model.title }}</span>
                <span class="card-description">{{ model.description }}</span>
              </div>
            </template>
          </neon-card-list>
          <editor :model-value="paginationClickHandlerTemplate" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <neon-stack :gap="NeonLayoutSize.Large">
          <h2 class="neon-h3">On demand loading example</h2>
          <neon-card-list
            :color="NeonCardListColor.Brand"
            :items="onDemandFilteredModel"
            :load-on-demand="onDemandConfig"
            @show-more="onDemandShowMore"
          >
            <template #header>
              <neon-input v-model="onDemandFilter" :size="NeonSize.Small" placeholder="Filter results…" />
            </template>
            <template #card="{ model, index }">
              <div class="card-contents">
                <span class="card-title">{{ model.title }}</span>
                <span class="card-description">{{ model.description }}</span>
              </div>
            </template>
          </neon-card-list>
          <editor :model-value="onDemandTemplate" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <neon-stack :gap="NeonLayoutSize.Large">
          <h2 class="neon-h3">Sortable cards example</h2>
          <neon-card-list :color="NeonCardListColor.Brand" :items="sortableModel" :sortable="true" @sort="onSort">
            <template #card="{ model }">
              <div class="card-contents">
                <span class="card-title">{{ model.title }}</span>
                <span class="card-description">{{ model.description }}</span>
              </div>
            </template>
          </neon-card-list>
          <editor :model-value="sortableTemplate" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <neon-stack :gap="NeonLayoutSize.Large">
          <h2 class="neon-h3">Grid style example</h2>
          <neon-card-list
            :color="NeonCardListColor.Brand"
            :items="onDemandFilteredModel"
            :list-style="NeonCardListStyle.Grid"
            :load-on-demand="onDemandConfig"
            @show-more="onDemandShowMore"
          >
            <template #header>
              <neon-input v-model="onDemandFilter" :size="NeonSize.Small" placeholder="Filter results…" />
            </template>
            <template #card="{ model, index }">
              <div class="grid-card-contents">
                <span class="card-title">{{ model.title }}</span>
                <span class="card-description">{{ model.description }}</span>
              </div>
            </template>
          </neon-card-list>
          <editor :model-value="onDemandTemplate" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <neon-stack :gap="NeonLayoutSize.Large">
          <h2 class="neon-h3">Multi select card list example</h2>
          <neon-card-list
            :color="NeonCardListColor.Brand"
            :items="selectableFilteredModel"
            :load-on-demand="selectableConfig"
            :selectable="true"
            @toggle-selected="toggleSelected"
          >
            <template #header>
              <neon-input v-model="selectableFilter" :size="NeonSize.Small" placeholder="Filter results…" />
            </template>
            <template #card="{ model, index }">
              <div class="card-contents">
                <span class="card-title">{{ model.title }}</span>
                <span class="card-description">{{ model.description }}</span>
              </div>
            </template>
          </neon-card-list>
          <editor :model-value="selectableTemplate" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <neon-stack :gap="NeonLayoutSize.Large">
          <h2 class="neon-h3">Single select card list example</h2>
          <neon-card-list
            :color="NeonCardListColor.Brand"
            :items="singleSelectableFilteredModel"
            :load-on-demand="singleSelectableConfig"
            :multiple="false"
            :selectable="true"
            @toggle-selected="toggleSingleSelected"
          >
            <template #header>
              <neon-input v-model="singleSelectableFilter" :size="NeonSize.Small" placeholder="Filter results…" />
            </template>
            <template #card="{ model, index }">
              <div class="card-contents">
                <span class="card-title">{{ model.title }}</span>
                <span class="card-description">{{ model.description }}</span>
              </div>
            </template>
          </neon-card-list>
          <editor :model-value="singleSelectableTemplate" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>

<style lang="scss">
.card-contents {
  .card-title {
    font-weight: var(--neon-font-weight-medium);
    font-size: var(--neon-font-size-s);
  }

  .card-description {
    color: var(--neon-color-text-tertiary);
    font-size: var(--neon-font-size-xs);
  }
}

.grid-card-contents {
  width: 100%;
  min-width: 288rem;
  height: 350rem;
  color: var(--neon-color-inverse);
  background-color: var(--neon-color-info);
  justify-content: center;
  align-items: center;
}

.neon-card-list__card--disabled {
  .grid-card-contents {
    background-color: var(--neon-color-disabled-background);
  }

  .card-title,
  .card-description {
    color: var(--neon-color-disabled-text);
  }
}
</style>
