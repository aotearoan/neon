<script lang="ts" setup>
import { computed, onMounted, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import ApiDocs from '../api-docs/ApiDocs.vue';
import { NeonMenuColor, NeonTab, type NeonTabModel, NeonTabs } from '@/neon';
import type { DocumentationModel } from '../ApiModel';
import type { MenuModel } from '@/app/Menu';

export interface SubDocumentationModel {
  api: DocumentationModel;
  name: string;
}

interface Props {
  model: MenuModel;
  headline: string;
  showApiDocs?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  showApiDocs: true,
});

const slots = defineSlots();

const router = useRouter();
const route = useRoute();

const defaultTabs = ref<Array<NeonTabModel>>([
  {
    key: 'examples',
    label: 'Examples',
  },
  {
    key: 'description',
    label: 'Description',
  },
  {
    key: 'api',
    label: 'API',
  },
]);

const apiModel = ref<DocumentationModel | null>(null);
const subApiModels = ref<SubDocumentationModel[]>([]);
const tabs = ref<NeonTabModel[]>([]);
const selected = ref<string | null>(null);

const path = computed(() => props.model.path);
const componentName = computed(() => props.model.component || '');
const componentTitle = computed(() => props.model.name || props.model.page);
const examplesIndex = computed(() => tabs.value.findIndex((tab) => tab.key === 'examples'));
const descriptionIndex = computed(() => tabs.value.findIndex((tab) => tab.key === 'description'));
const apiIndex = computed(() => tabs.value.findIndex((tab) => tab.key === 'api'));

onMounted(() => {
  if (props.showApiDocs) {
    const url = `${import.meta.env.VITE_RESOURCE_URL}docs/${path.value}/${componentName.value}.json`;
    fetch(url).then((response) => {
      response.json().then(
        (api) => {
          apiModel.value = api;
        },
        () => {
          console.info(`no component JSON at ${url}`);
        },
      );
    });

    (props.model.subComponents || []).forEach((subComp) => {
      fetch(`${import.meta.env.VITE_RESOURCE_URL}docs/${path.value}/${subComp.path}/${subComp.name}.json`).then(
        (response) => {
          response.json().then((api) => {
            subApiModels.value.push({ api, name: subComp.name });
          });
        },
      );
    });
  }

  const anchors = (props.model.anchors || []).map((anchor) => anchor.toLowerCase());
  tabs.value = defaultTabs.value.filter((item) => anchors.includes(item.key));
  selected.value = route.hash.substring(1) || tabs.value[0].key;
});

watch(
  () => route.hash,
  (to) => {
    if (to) {
      selected.value = to.substring(1);
    } else {
      selected.value = tabs.value[0].key;
    }
  },
);

watch(
  () => selected.value,
  async (key) => {
    const hash = `#${key}`;
    if (route.hash !== hash) {
      await router.replace({ hash });
    }
  },
);
</script>

<template>
  <div v-if="selected && tabs.length > 0" class="component-documentation">
    <div class="component-documentation__header">
      <div class="component-documentation__header-container">
        <h1 class="component-documentation__title">{{ componentTitle }}</h1>
        <span v-if="headline" class="component-documentation__headline">{{ headline }}</span>
        <neon-tabs
          v-model="selected"
          :color="NeonMenuColor.Brand"
          :tabs="tabs"
          :underline="false"
          class="component-documentation__tabs"
        />
      </div>
    </div>
    <neon-tab
      v-if="examplesIndex >= 0"
      :selected="selected === tabs[examplesIndex].key"
      :tab="tabs[examplesIndex]"
      :toggle-on-if="true"
      class="component-documentation__tab"
    >
      <h2 v-if="descriptionIndex === -1" class="neon-h3 component-documentation__description-heading">Description</h2>
      <slot name="default"></slot>
    </neon-tab>
    <neon-tab
      v-if="descriptionIndex >= 0"
      :selected="selected === tabs[descriptionIndex].key"
      :tab="tabs[descriptionIndex]"
      :toggle-on-if="true"
      class="component-documentation__tab"
    >
      <h2 v-if="slots.default" class="neon-h3">Description</h2>
      <slot name="description"></slot>
    </neon-tab>
    <neon-tab
      v-if="apiIndex >= 0"
      :selected="selected === tabs[apiIndex].key"
      :tab="tabs[apiIndex]"
      :toggle-on-if="true"
      class="component-documentation__tab"
    >
      <h3 class="component-documentation__tab-title">API</h3>
      <api-docs v-if="apiModel" :api-model="apiModel" :component-name="componentName" />
      <api-docs
        v-for="subApiModel in subApiModels"
        :key="subApiModel.name"
        :api-model="subApiModel.api"
        :component-name="subApiModel.name"
      />
    </neon-tab>
  </div>
</template>

<style lang="scss">
@use '../../../sass/includes/layout';
@use '../../../sass/includes/responsive';
@use '../../../sass/includes/scrollbars';

$fixed-content-height: 348rem;

.component-documentation {
  &__description-heading {
    display: none;
  }

  @include responsive.responsive(mobile-large) {
    &__description-heading {
      display: flex;
    }
  }

  &__title {
    margin-bottom: 0;
  }

  &__header {
    width: 100%;
    margin-top: calc(-1 * var(--neon-gutter));
    padding-top: var(--neon-gutter);
    top: var(--neon-top-nav-height);
    left: 0;
    background-color: var(--neon-background-color-footer);

    .component-documentation__tabs {
      position: relative;
      border-bottom: var(--neon-border);
    }

    @include responsive.responsive(larger-than-tablet) {
      top: 0;
    }
  }

  &__tab-title,
  .examples > h2 {
    display: none;

    @include responsive.responsive(mobile-large) {
      display: flex;
    }
  }

  &__header-container,
  .component-documentation__tab {
    width: 100%;
    max-width: 1023rem;
    margin: 0 auto;
  }

  & > .component-documentation__tab {
    padding-top: 0;
    padding-bottom: 0;

    &:nth-child(2) {
      padding-top: var(--neon-space-16);
    }

    @include responsive.responsive(mobile-large) {
      &:nth-child(3),
      &:nth-child(4) {
        margin-top: var(--neon-space-32);
      }
    }
  }

  &__headline {
    margin-bottom: var(--neon-space-32);
    font-weight: var(--neon-font-weight-extra-light);
    font-size: var(--neon-h6-size);
    letter-spacing: var(--neon-letter-spacing-m);
    color: var(--neon-color-text-secondary);

    @include responsive.responsive(mobile-large) {
      margin-bottom: var(--neon-space-8);
      font-size: var(--neon-font-size-m);
    }
  }

  .examples:not(:first-child) {
    margin-top: var(--neon-space-32);
  }

  .component-documentation__tab > .neon-card {
    & > .neon-card-header,
    & > .neon-card-body,
    & > .neon-card-footer {
      padding-left: 0;
      padding-right: 0;
    }
  }

  .example {
    &__output {
      border-radius: var(--neon-border-radius) !important;
      margin-bottom: var(--neon-space-16) !important;
      position: relative;

      &--fixed-content {
        z-index: var(--neon-z-index-default);
        height: $fixed-content-height;
        margin-bottom: 0 !important;
        overflow-y: auto;

        @include scrollbars.scrollbars;
      }
    }

    &__code {
      &--fixed-content {
        @include layout.margin;
        margin-top: 0 !important;
      }
    }

    &--no-card {
      h3 {
        margin-bottom: var(--neon-space-16);
      }
    }

    &__title {
      h3 {
        margin-bottom: 0 !important;
      }
    }

    &--vertical {
      display: flex;
      flex-direction: column;

      & > *:not(:last-child) {
        margin-right: 0;
        margin-bottom: var(--neon-space-12);
      }
    }

    &--horizontal {
      display: flex;
      flex-direction: row;
      align-items: center;

      & > *:not(:last-child) {
        margin-right: var(--neon-space-16);
      }

      @include responsive.responsive(mobile-large) {
        flex-direction: column;
        align-items: flex-start;

        & > *:not(:last-child) {
          margin-right: 0;
          margin-bottom: var(--neon-space-12);
        }
      }
    }

    &--padded {
      padding: var(--neon-space-16);
    }

    &--info {
      background-color: var(--neon-color-info);
    }

    &--margin-top {
      margin-top: var(--neon-space-8);
    }
  }
}
</style>
