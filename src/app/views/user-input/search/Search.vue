<script lang="ts" setup>
import type { Ref } from 'vue';
import { onMounted, ref } from 'vue';
import {
  NeonCard,
  NeonCardBody,
  NeonInputColor,
  NeonLayoutSize,
  NeonSearch,
  type NeonSearchOption,
  NeonSize,
  NeonStack,
} from '@/neon';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('A search input field');

const searchSmall = ref(undefined);
const searchLarge = ref(undefined);
const searchColored = ref([]);
const searchBrand = ref(undefined);
const searchInfo = ref(undefined);
const searchSuccess = ref(undefined);
const searchWarning = ref(undefined);

const filterSmall = ref(null);
const filterMedium = ref(null);
const filterLarge = ref(null);
const filterMulti = ref(null);
const filterColored = ref(null);
const filterBrand = ref(null);
const filterInfo = ref(null);
const filterSuccess = ref(null);
const filterWarning = ref(null);

const filters: Record<string, Ref<string | null>> = {
  filterSmall,
  filterMedium,
  filterLarge,
  filterMulti,
  filterColored,
  filterBrand,
  filterInfo,
  filterSuccess,
  filterWarning,
};

const updateFilter = (key: string, value: string | null) => {
  if (filters[key]) {
    filters[key].value = value;
  }
};

const model = ref([
  {
    key: 'k1',
    label: 'Avocado',
    separatorBefore: true,
  },
  {
    key: 'k2',
    label: 'Bacon',
    separatorBefore: true,
  },
  {
    key: 'k3',
    label: 'Chicken',
    separatorBefore: true,
  },
  {
    key: 'k4',
    label: 'Mushroom',
    separatorBefore: true,
  },
  {
    key: 'k5',
    label: 'Pineapple',
    separatorBefore: true,
  },
  {
    key: 'k6',
    label: 'Tomato',
    separatorBefore: true,
  },
]);

const modelWithIcons = ref([
  {
    key: 'k1',
    label: 'Item 1',
    icon: 'contrast',
    separatorBefore: true,
  },
  {
    key: 'k2',
    label: 'Item 2',
    icon: 'user',
    separatorBefore: true,
  },
  {
    key: 'k3',
    label: 'Item 3',
    icon: 'plus',
    separatorBefore: true,
  },
  {
    key: 'k4',
    label: 'Item 4',
    icon: 'download',
    separatorBefore: true,
  },
  {
    key: 'k5',
    label: 'Item 5',
    icon: 'hammer',
    separatorBefore: true,
  },
  {
    key: 'k6',
    label: 'Item 6',
    icon: 'images',
    separatorBefore: true,
  },
]);

const coloredChips = ref([
  {
    key: 'k1',
    label: 'Item 1',
    separatorBefore: true,
    chipColor: NeonInputColor.Primary,
  },
  {
    key: 'k2',
    label: 'Item 2',
    separatorBefore: true,
    chipColor: NeonInputColor.Primary,
  },
  {
    key: 'k3',
    label: 'Item 3',
    separatorBefore: true,
    chipColor: NeonInputColor.Primary,
  },
  {
    key: 'k4',
    label: 'Item 4',
    separatorBefore: true,
    chipColor: NeonInputColor.Primary,
  },
  {
    key: 'k5',
    label: 'Item 5',
    separatorBefore: true,
    chipColor: NeonInputColor.Primary,
  },
  {
    key: 'k6',
    label: 'Item 6',
    separatorBefore: true,
    chipColor: NeonInputColor.Primary,
  },
]);

const searchMedium = ref(model.value[1]);
const searchMulti = ref([modelWithIcons.value[0], modelWithIcons.value[2]]);

const filterOptions = (
  model: NeonSearchOption[],
  selected: NeonSearchOption | NeonSearchOption[] | undefined,
  filter: string | null,
  multiple = false,
) => {
  if (multiple) {
    const fltr = filter?.toLowerCase() || '';
    return model
      .filter((m) => !(selected as NeonSearchOption[]).find((s) => s.key === m.key))
      .filter((item) => item.label.toString().toLowerCase().includes(fltr));
  } else if (!filter) {
    return model;
  } else {
    const fltr = filter.toLowerCase();
    return model
      .filter((m) => selected === null || m.key !== (selected as NeonSearchOption).key)
      .filter((item) => item.label.toString().toLowerCase().includes(fltr));
  }
};

const multipleTemplate = `<neon-search v-model="searchMulti"
             :multiple="true"
             :options="filterOptions(modelWithIcons, searchMulti, filterMulti, true)"
             placeholder="Search"
             @filter-changed="updateFilter('filterMulti', $event)"
/>`;

const coloredTemplate = `<neon-search v-model="searchMulti"
             :multiple="true"
             :options="filterOptions(coloredChips, searchMulti, filterMulti, true)"
             placeholder="Search"
             @filter-changed="filterMulti = $event"
/>`;

const sizesTemplate = `<neon-search v-model="searchSmall"
             :options="filterOptions(model, searchSmall, filterSmall)"
             placeholder="Search"
             size="s"
             @filter-changed="filterSmall = $event"
/>
<neon-search v-model="searchMedium"
             :options="filterOptions(model, searchMedium, filterMedium)"
             placeholder="Search"
             size="m"
             @filter-changed="filterMedium = $event"
/>
<neon-search v-model="searchLarge"
             :options="filterOptions(model, searchLarge, filterLarge)"
             placeholder="Search"
             size="l"
             @filter-changed="filterLarge = $event"
/>`;

const colorsTemplate = `<neon-search v-model="searchBrand"
             :options="filterOptions(modelWithIcons, searchBrand, filterBrand)"
             color="brand"
             placeholder="Search"
             @filter-changed="filterBrand = $event"
/>
<neon-search v-model="searchInfo"
             :options="filterOptions(modelWithIcons, searchInfo, filterInfo)"
             color="info"
             placeholder="Search"
             @filter-changed="filterInfo = $event"
/>
<neon-search v-model="searchSuccess"
             :options="filterOptions(modelWithIcons, searchSuccess, filterSuccess)"
             color="success"
             placeholder="Search"
             @filter-changed="filterSuccess = $event"
/>
<neon-search v-model="searchWarning"
             :options="filterOptions(modelWithIcons, searchWarning, filterWarning)"
             color="warn"
             placeholder="Search"
             @filter-changed="filterWarning = $event"
/>`;

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonSearch')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel" class="search-examples">
    <neon-card>
      <neon-card-body>
        <neon-stack :gap="NeonLayoutSize.Large">
          <p>
            The <strong>NeonSearch</strong> component is equivalent to an HTML &lt;input type="search"&gt; element. It
            is useful as an alternative to <em>NeonSelect</em> to provide filtered results when the universe of results
            is very large and/or the results need to be requested from a server side API.
          </p>
          <p><strong>NeonSearch</strong> provides input chips in the case the search allows multiple selection.</p>
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Multiple selection</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <neon-search
              v-model="searchMulti"
              :multiple="true"
              :options="filterOptions(modelWithIcons, searchMulti, filterMulti, true)"
              placeholder="Search"
              @filter-changed="updateFilter('filterMulti', $event)"
            />
          </neon-stack>
          <editor :model-value="multipleTemplate" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Colored chips</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <neon-search
              v-model="searchColored"
              :multiple="true"
              :options="filterOptions(coloredChips, searchColored, filterColored, true)"
              placeholder="Search"
              @filter-changed="filterColored = $event"
            />
          </neon-stack>
          <editor :model-value="coloredTemplate" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Search sizes</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <neon-search
              v-model="searchSmall"
              :options="filterOptions(model, searchSmall, filterSmall)"
              :size="NeonSize.Small"
              placeholder="Search"
              @filter-changed="filterSmall = $event"
            />
            <neon-search
              v-model="searchMedium"
              :options="filterOptions(model, searchMedium, filterMedium)"
              :size="NeonSize.Medium"
              placeholder="Search"
              @filter-changed="filterMedium = $event"
            />
            <neon-search
              v-model="searchLarge"
              :options="filterOptions(model, searchLarge, filterLarge)"
              :size="NeonSize.Large"
              placeholder="Search"
              @filter-changed="filterLarge = $event"
            />
          </neon-stack>
          <editor :model-value="sizesTemplate" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Search with colors and icons</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <neon-search
              v-model="searchBrand"
              :color="NeonInputColor.Brand"
              :options="filterOptions(modelWithIcons, searchBrand, filterBrand)"
              placeholder="Search"
              @filter-changed="filterBrand = $event"
            />
            <neon-search
              v-model="searchInfo"
              :color="NeonInputColor.Info"
              :options="filterOptions(modelWithIcons, searchInfo, filterInfo)"
              placeholder="Search"
              @filter-changed="filterInfo = $event"
            />
            <neon-search
              v-model="searchSuccess"
              :color="NeonInputColor.Success"
              :options="filterOptions(modelWithIcons, searchSuccess, filterSuccess)"
              placeholder="Search"
              @filter-changed="filterSuccess = $event"
            />
            <neon-search
              v-model="searchWarning"
              :color="NeonInputColor.Warn"
              :options="filterOptions(modelWithIcons, searchWarning, filterWarning)"
              placeholder="Search"
              @filter-changed="filterWarning = $event"
            />
          </neon-stack>
          <editor :model-value="colorsTemplate" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>

<style lang="scss">
.search-examples {
  .neon-search {
    min-width: calc(50 * var(--neon-space-4));
  }
}
</style>
