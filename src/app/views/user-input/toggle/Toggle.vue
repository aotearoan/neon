<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import {
  NeonCard,
  NeonCardBody,
  NeonInputColor,
  NeonLayoutSize,
  NeonOrientation,
  NeonSize,
  NeonStack,
  NeonToggle,
  NeonToggleStyle,
} from '@/neon';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('For selecting one of several items');

const model = ref([
  {
    key: 'key-1',
    label: 'Label 1',
    icon: 'chevron-left',
  },
  {
    key: 'key-2',
    label: 'Label 2',
    disabled: true,
  },
  {
    key: 'key-3',
    label: 'Label 3',
  },
  {
    key: 'key-4',
    label: 'Label 4',
    disabled: true,
  },
]);

const modelWithDescriptions = ref(
  model.value.map((option, index) => ({
    ...option,
    description: `description ${index}`,
    disabled: false,
  })),
);

const modelCard = ref(
  model.value.map((option, index) => ({
    ...option,
    description: `description ${index}`,
    disabled: false,
  })),
);

const iconModel = ref([
  {
    key: 'left',
    icon: 'align-left',
  },
  {
    key: 'centered',
    icon: 'align-center',
  },
  {
    key: 'right',
    icon: 'align-right',
  },
]);

const selected1 = ref('key-2');
const selected2 = ref('key-2');
const selected3 = ref('key-2');
const selected4 = ref('key-2');
const selected5 = ref('key-2');
const selected6 = ref('key-2');
const selected7 = ref('left');
const selected8 = ref('key-2');
const selected9 = ref('key-2');
const selected10 = ref('key-2');
const selected11 = ref('key-1');
const selected12 = ref('key-1');

const toggleSizes = `<neon-toggle v-model="selected1" :model="model" name="toggle-1" size="s" />
<neon-toggle v-model="selected2" :model="model" name="toggle-2" size="m" />
<neon-toggle v-model="selected3" :model="model" name="toggle-3" size="l" />`;

const toggleColors = `<neon-toggle v-model="selected4" :model="model" name="toggle-4" />
<neon-toggle v-model="selected5" :model="model" color="info" name="toggle-5" />
<neon-toggle v-model="selected6" :model="model" color="success" name="toggle-6" />`;

const toggleIcons = '<neon-toggle v-model="selected7" :model="iconModel" name="toggle-7" />';

const radioButtons = `<neon-toggle v-model="selected8"
             :model="model"
             color="success"
             name="toggle-8"
             orientation="horizontal"
             toggle-style="radio-buttons" />
<neon-toggle v-model="selected9" :model="model" name="toggle-9" toggle-style="radio-buttons" />`;

const radioButtonsWithDescriptions = `<neon-toggle v-model="selected10"
             :model="modelWithDescriptions"
             name="toggle-10"
             toggle-style="radio-buttons"
>
  <template #option="{ option, index }">
    <neon-stack gap="s">
      <span v-if="option.label">{{ option.label }}</span>
      <span v-if="option.description" class="neon-color-text-tertiary">
        {{ option.description }}
      </span>
    </neon-stack>
  </template>
</neon-toggle>`;

const radioButtonsWithAdditionalContent = `<neon-toggle v-model="selected10"
             :model="modelWithDescriptions"
             name="toggle-10"
             toggle-style="radio-buttons"
>
  <template #option="{ option, index }">
    <neon-stack gap="s">
      <span v-if="option.label">{{ option.label }}</span>
      <span v-if="option.description" className="neon-color-text-tertiary">
        {{ option.description }}
      </span>
    </neon-stack>
  </template>
  <template #additionalContent="{ option, index }">
    <p>Option key = {{ option.key }}</p>
    <p>Index = {{ index }}</p>
  </template>
</neon-toggle>`;

const cardRadioButtons = `<neon-toggle v-model="selected11"
             :model="modelCard"
             name="toggle-11"
             toggle-style="card"
>
  <template #option="{ option, index }">
    <neon-stack gap="s">
      <span v-if="option.label">{{ option.label }}</span>
      <span v-if="option.description" class="neon-color-text-tertiary">
        {{ option.description }}
      </span>
    </neon-stack>
  </template>
</neon-toggle>`;

const tableRadioButtons = `<neon-toggle v-model="selected12"
             :model="modelCard"
             name="toggle-12"
             toggle-style="table"
>
  <template #option="{ option, index }">
    <neon-inline gap="l">
      <span v-if="option.label">{{ option.label }}</span>
      <span v-if="option.description" class="neon-color-text-tertiary">
        {{ option.description }}
      </span>
    </neon-inline>
  </template>
</neon-toggle>`;

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonToggle')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <p>
          A toggle component for selecting one value from a range of options. This is equivalent to a radio button
          group. It can be styled as a <em>Toggle</em> or as <em>Radio</em> buttons.
        </p>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Toggle sizes</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <neon-toggle v-model="selected1" :model="model" :size="NeonSize.Small" name="toggle-1" />
            <neon-toggle v-model="selected2" :model="model" :size="NeonSize.Medium" name="toggle-2" />
            <neon-toggle v-model="selected3" :model="model" :size="NeonSize.Large" name="toggle-3" />
          </neon-stack>
          <editor :model-value="toggleSizes" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Toggle colors</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <neon-toggle v-model="selected4" :model="model" name="toggle-4" />
            <neon-toggle v-model="selected5" :color="NeonInputColor.Info" :model="model" name="toggle-5" />
            <neon-toggle v-model="selected6" :color="NeonInputColor.Success" :model="model" name="toggle-6" />
          </neon-stack>
          <editor :model-value="toggleColors" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Toggle with icons</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-toggle v-model="selected7" :model="iconModel" name="toggle-7" />
          <editor :model-value="toggleIcons" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Radio buttons</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <neon-toggle
              v-model="selected8"
              :color="NeonInputColor.Success"
              :model="model"
              :orientation="NeonOrientation.Horizontal"
              :toggle-style="NeonToggleStyle.RadioButtons"
              name="toggle-8"
            />
            <neon-toggle
              v-model="selected9"
              :model="model"
              :toggle-style="NeonToggleStyle.RadioButtons"
              name="toggle-9"
            />
          </neon-stack>
          <editor :model-value="radioButtons" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Radio buttons overriding label with slot</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <neon-toggle
              v-model="selected10"
              :model="modelWithDescriptions"
              :toggle-style="NeonToggleStyle.RadioButtons"
              name="toggle-10"
            >
              <template #option="{ option, index }">
                <neon-stack :gap="NeonLayoutSize.Small">
                  <span v-if="option.label">{{ option.label }}</span>
                  <span v-if="option.description" class="neon-color-text-tertiary">
                    {{ option.description }}
                  </span>
                </neon-stack>
              </template>
            </neon-toggle>
          </neon-stack>
          <editor :model-value="radioButtonsWithDescriptions" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Radio buttons with additional content slot</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <neon-toggle
              v-model="selected10"
              :model="modelWithDescriptions"
              :toggle-style="NeonToggleStyle.RadioButtons"
              name="toggle-10"
            >
              <template #option="{ option, index }">
                <neon-stack :gap="NeonLayoutSize.Small">
                  <span v-if="option.label">{{ option.label }}</span>
                  <span v-if="option.description" class="neon-color-text-tertiary">
                    {{ option.description }}
                  </span>
                </neon-stack>
              </template>
              <template #additionalContent="{ option, index }">
                <p>Option key = {{ option.key }}</p>
                <p>Index = {{ index }}</p>
              </template>
            </neon-toggle>
          </neon-stack>
          <editor :model-value="radioButtonsWithAdditionalContent" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Card style radio buttons</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <neon-toggle v-model="selected11" :model="modelCard" :toggle-style="NeonToggleStyle.Card" name="toggle-11">
              <template #option="{ option, index }">
                <neon-stack :gap="NeonLayoutSize.Small">
                  <span v-if="option.label">{{ option.label }}</span>
                  <span v-if="option.description" class="neon-color-text-tertiary">
                    {{ option.description }}
                  </span>
                </neon-stack>
              </template>
            </neon-toggle>
          </neon-stack>
          <editor :model-value="cardRadioButtons" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Table style single select</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack>
            <neon-toggle v-model="selected12" :model="modelCard" :toggle-style="NeonToggleStyle.Table" name="toggle-12">
              <template #option="{ option, index }">
                <neon-stack :gap="NeonLayoutSize.Small">
                  <span v-if="option.label">{{ option.label }}</span>
                  <span v-if="option.description" class="neon-color-text-tertiary">
                    {{ option.description }}
                  </span>
                </neon-stack>
              </template>
            </neon-toggle>
          </neon-stack>
          <editor :model-value="tableRadioButtons" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>
