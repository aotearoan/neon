<script lang="ts" setup>
import { computed, onMounted, ref } from 'vue';
import {
  NeonCard,
  NeonCardBody,
  NeonCardHeader,
  NeonCardList,
  type NeonCardListModel,
  NeonLabel,
  NeonLabelColor,
  NeonLabelSize,
  NeonLink,
  NeonNote,
  NeonNoteColor,
} from '@/neon';
import type { DocumentationModel, EventModel, PropertyModel, PropTypeModel } from '../ApiModel';
import { SupportingClassesDocs } from '@/app/SupportingClassesDocs';
import CssVariableCard from '@/app/components/css-variable-card/CssVariableCard.vue';
import { CssVariablesService } from '@/app/service/CssVariablesService';
import type { CssVariable } from '@/app/model/css';

interface Props {
  apiModel: DocumentationModel;
  componentName: string;
}

const props = defineProps<Props>();

const hasProps = computed(() => (props.apiModel.props || []).length > 0);
const hasEvents = computed(() => (props.apiModel.events || []).length > 0);
const hasSlots = computed(() => (props.apiModel.slots || []).length > 0);
const hasDocs = computed(() => hasProps.value || hasEvents || hasSlots);

const isArray = (prop: PropertyModel) => prop.type?.name === 'Array';

const typeName = (prop: PropertyModel) => {
  if (prop.tags?.type) {
    return prop.tags.type[0].description;
  } else if (prop.type) {
    const type: PropTypeModel = prop.type;

    if (isArray(prop) || prop.type.name === 'union') {
      return type.elements
        ?.map((e) => {
          if (e.name === 'Array' && e.elements) {
            const elementNames =
              e.elements.length > 1 ? `(${e.elements.map((ae) => ae.name).join(' | ')}})` : e.elements[0].name;
            return `${elementNames}[]`;
          }

          return e.name;
        })
        .join(' | ');
    }

    return type.name?.replace('Array as () => ', '');
  }

  return undefined;
};

const lookupLink = (typeName?: string) => {
  if (typeName) {
    const matches = /.*((Neon)[a-zA-Z]+)/.exec(typeName);
    if (matches && matches[1]) {
      const neonType = matches[1];
      const model = SupportingClassesDocs.modelList().find((model) => model.includes(neonType));

      return model ? `/model/${model}` : undefined;
    }
  }
  return undefined;
};

const typeLink = (prop: PropertyModel) => lookupLink(typeName(prop));

const eventTypeName = (event: EventModel) => event.type?.names[0] || undefined;

const eventTypeLink = (event: EventModel) => lookupLink(eventTypeName(event));

const cssVariables = ref<NeonCardListModel<CssVariable>[] | undefined>(undefined);

onMounted(async () => {
  const cssVars = await CssVariablesService.getComponentVariables(props.componentName);

  if (cssVars) {
    cssVariables.value = cssVars.map((cssVar) => ({ id: cssVar.name, model: cssVar }));
  }
});
</script>

<template>
  <div class="api-docs__wrapper">
    <neon-card v-if="apiModel" class="api-docs">
      <neon-card-header>
        <h2 class="neon-h3">{{ componentName }} API</h2>
      </neon-card-header>
      <neon-card-body>
        <p v-if="apiModel.description" v-html="apiModel.description"></p>
        <neon-note v-if="!hasDocs" :color="NeonNoteColor.Info">
          <span><strong>Note:</strong> The Vue API for this component contains no properties, events or slots</span>
        </neon-note>
        <div v-if="hasDocs" class="api-docs__responsive">
          <section v-if="hasProps" class="api-docs__section">
            <h3 class="neon-h4 api-docs__title">Properties</h3>
            <div
              v-for="prop in (apiModel.props || []).filter((p) => !p.tags || p.tags.ignore === undefined)"
              :key="prop.name"
              class="api-docs__property"
            >
              <div class="api-docs__attribute">
                <span class="api-docs__name">{{ prop.name }}</span>
                <neon-label
                  v-if="prop.required"
                  :color="NeonLabelColor.Brand"
                  :size="NeonLabelSize.ExtraExtraSmall"
                  class="api-docs__required-label"
                  label="required"
                />
              </div>
              <div class="api-docs__attribute">
                <label>Type</label>
                <neon-link v-if="typeLink(prop)" :href="typeLink(prop)" class="api-docs__type"
                  >{{ typeName(prop) }}{{ isArray(prop) ? '[]' : '' }}
                </neon-link>
                <span v-else class="api-docs__type">{{ typeName(prop) }}{{ isArray(prop) ? '[]' : '' }}</span>
              </div>
              <div v-if="prop.defaultValue" class="api-docs__attribute">
                <label>Default</label>
                <span class="api-docs__default">{{ prop.defaultValue.value }}</span>
              </div>
              <div class="api-docs__attribute">
                <span v-if="prop.description" class="api-docs__description" v-html="prop.description"></span>
              </div>
            </div>
          </section>
          <section v-if="hasEvents" class="api-docs__section">
            <h3 class="neon-h4 api-docs__title">Events</h3>
            <div v-for="event in apiModel.events || []" :key="event.name" class="api-docs__event">
              <div class="api-docs__attribute api-docs__name">{{ event.name }}</div>
              <div class="api-docs__attribute">
                <label>Type</label>
                <neon-link v-if="eventTypeLink(event)" :href="eventTypeLink(event)" class="api-docs__type">
                  {{ eventTypeName(event) }}
                </neon-link>
                <span v-else class="api-docs__type">{{ eventTypeName(event) }}</span>
              </div>
              <div
                v-if="event.description"
                class="api-docs__attribute api-docs__description"
                v-html="event.description"
              />
            </div>
          </section>
          <section v-if="hasSlots" class="api-docs__section">
            <h3 class="neon-h4 api-docs__title">Slots</h3>
            <div v-for="slot in apiModel.slots || []" :key="slot.name" class="api-docs__slot">
              <div class="api-docs__attribute api-docs__name">
                <span>{{ slot.name }}</span>
                <neon-label
                  v-if="slot.scoped"
                  :color="NeonLabelColor.Brand"
                  :size="NeonLabelSize.ExtraExtraSmall"
                  class="api-docs__scoped-label"
                  label="scoped"
                />
              </div>
              <div
                v-if="slot.description"
                class="api-docs__attribute api-docs__description"
                v-html="slot.description"
              />
              <div v-if="(slot.bindings || []).length > 0">
                <br />
                <span class="api-docs__bindings-title">Bindings</span>
                <ul>
                  <li v-for="binding in slot.bindings" :key="binding.name" class="api-docs__bindings-binding">
                    <span class="api-docs__bindings-name">{{ binding.name }}</span>
                    <span>{{ binding.type?.name ? ` (${binding.type?.name})` : '' }}</span>
                    <span>{{ binding.description ? ` — ${binding.description}` : '' }}</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>
          <section v-if="cssVariables" class="api-docs__section">
            <br />
            <h3 class="neon-h4 api-docs__title">CSS Variables</h3>
            <!-- eslint-disable-next-line -->
            <neon-card-list :items="cssVariables" class="api-docs__css-variables">
              <template #card="{ model, index }">
                <css-variable-card :variable="model" />
              </template>
            </neon-card-list>
          </section>
        </div>
      </neon-card-body>
    </neon-card>
  </div>
</template>

<style lang="scss" scoped>
@use '../../../sass/includes/responsive';

.api-docs {
  &__wrapper:not(:last-child) {
    margin-bottom: var(--neon-space-32);

    @include responsive.responsive(mobile-large) {
      margin-bottom: var(--neon-space-16);
    }
  }

  & > h2 {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  &__section {
    margin-top: var(--neon-space-24);
  }

  &__title {
    margin-bottom: calc(-1 * var(--neon-space-8));
  }

  &__type,
  &__default {
    font-family: var(--neon-font-family-monospaced);
    font-variant-ligatures: discretionary-ligatures;
    font-variation-settings: var(--monospaced-font-variation-settings);
    white-space: nowrap;
  }

  &__name {
    display: flex;
    flex-wrap: nowrap;
    align-items: center;
    white-space: nowrap;
    color: var(--app-color-api-docs-name);

    .api-docs__scoped-label {
      margin-left: var(--neon-space-8);
    }
  }

  .api-docs__description {
    display: inline !important;
    letter-spacing: normal;
    color: var(--neon-color-text-primary);
  }

  .api-docs__bindings-title {
    color: var(--neon-color-text-tertiary);
    font-size: var(--neon-font-size-xs);
    margin-top: var(--neon-space-16);
    text-transform: uppercase;
  }

  .api-docs__bindings-binding {
    display: inline-flex;
    gap: var(--neon-space-4);
  }

  .api-docs__bindings-name {
    font-family: var(--neon-font-family-monospaced);
    font-weight: var(--neon-font-weight-medium);
    color: var(--neon-color-text-tertiary);
  }

  table {
    border-bottom: none;
    width: 100%;

    td:last-child {
      width: 100%;
    }
  }

  &__responsive {
    display: flex;

    .api-docs {
      &__title {
        margin-top: var(--neon-space-8);
        margin-bottom: 0;
      }

      &__attribute {
        display: flex;
        flex-direction: row;
        align-items: center;
        padding-top: var(--neon-space-4);

        label {
          margin-bottom: 0;
          margin-right: var(--neon-space-8);
        }

        .api-docs__required-label,
        .api-docs__scoped-label {
          margin-left: var(--neon-space-8);
        }

        &:first-child {
          border-bottom: var(--neon-border-width-table) var(--neon-border-style) var(--neon-color-text-tertiary);
        }
      }

      &__name {
        font-size: var(--neon-font-size-l);
      }

      &__property,
      &__event,
      &__slot {
        &:not(:first-of-type) {
          margin-top: var(--neon-space-16);
        }
      }
    }
  }

  .api-docs__css-variables .neon-card-list__card:last-child {
    border-bottom: none;
  }
}
</style>
