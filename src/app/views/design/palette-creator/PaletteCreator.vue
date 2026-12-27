<script lang="ts" setup>
import { computed, onMounted, ref } from 'vue';
import {
  NeonButton,
  NeonButtonColor,
  NeonButtonSize,
  NeonButtonStyle,
  NeonCard,
  NeonCardBody,
  NeonCardFooter,
  NeonCardHeader,
  NeonColor,
  NeonDialog,
  NeonField,
  NeonHorizontalPosition,
  NeonInline,
  NeonInputColor,
  NeonLayoutSize,
  NeonResponsive,
  NeonSize,
  NeonStack,
  NeonSwitch,
  NeonTooltip,
} from '@/neon';
import { NeonColorUtils } from '@/utils/common/color/NeonColorUtils';

const keys = [
  '--neon-rgb-text-primary-light',
  '--neon-rgb-text-secondary-light',
  '--neon-rgb-text-tertiary-light',
  '--neon-rgb-text-primary-dark',
  '--neon-rgb-text-secondary-dark',
  '--neon-rgb-text-tertiary-dark',
  '--neon-rgb-disabled-background-dark',
  '--neon-rgb-disabled-border-dark',
  '--neon-rgb-disabled-text-dark',
  '--neon-rgb-disabled-border-light',
  '--neon-rgb-disabled-background-light',
  '--neon-rgb-disabled-text-light',
  '--neon-rgb-low-contrast-l5',
  '--neon-rgb-low-contrast-l4',
  '--neon-rgb-low-contrast-l3',
  '--neon-rgb-low-contrast-l2',
  '--neon-rgb-low-contrast-l1',
  '--neon-rgb-low-contrast-d1',
  '--neon-rgb-low-contrast-d2',
  '--neon-rgb-low-contrast-d3',
  '--neon-rgb-low-contrast-d4',
  '--neon-rgb-low-contrast-d5',
  '--neon-rgb-neutral-l5',
  '--neon-rgb-neutral-l4',
  '--neon-rgb-neutral-l3',
  '--neon-rgb-neutral-l2',
  '--neon-rgb-neutral-l1',
  '--neon-rgb-neutral-d1',
  '--neon-rgb-neutral-d2',
  '--neon-rgb-neutral-d3',
  '--neon-rgb-neutral-d4',
  '--neon-rgb-neutral-d5',
  '--neon-rgb-high-contrast-l5',
  '--neon-rgb-high-contrast-l4',
  '--neon-rgb-high-contrast-l3',
  '--neon-rgb-high-contrast-l2',
  '--neon-rgb-high-contrast-l1',
  '--neon-rgb-high-contrast-d1',
  '--neon-rgb-high-contrast-d2',
  '--neon-rgb-high-contrast-d3',
  '--neon-rgb-high-contrast-d4',
  '--neon-rgb-high-contrast-d5',
  '--neon-rgb-brand-l5',
  '--neon-rgb-brand-l4',
  '--neon-rgb-brand-l3',
  '--neon-rgb-brand-l2',
  '--neon-rgb-brand-l1',
  '--neon-rgb-brand-d1',
  '--neon-rgb-brand-d2',
  '--neon-rgb-brand-d3',
  '--neon-rgb-brand-d4',
  '--neon-rgb-brand-d5',
  '--neon-rgb-accent-l5',
  '--neon-rgb-accent-l4',
  '--neon-rgb-accent-l3',
  '--neon-rgb-accent-l2',
  '--neon-rgb-accent-l1',
  '--neon-rgb-accent-d1',
  '--neon-rgb-accent-d2',
  '--neon-rgb-accent-d3',
  '--neon-rgb-accent-d4',
  '--neon-rgb-accent-d5',
  '--neon-rgb-primary-l5',
  '--neon-rgb-primary-l4',
  '--neon-rgb-primary-l3',
  '--neon-rgb-primary-l2',
  '--neon-rgb-primary-l1',
  '--neon-rgb-primary-d1',
  '--neon-rgb-primary-d2',
  '--neon-rgb-primary-d3',
  '--neon-rgb-primary-d4',
  '--neon-rgb-primary-d5',
  '--neon-rgb-info-l5',
  '--neon-rgb-info-l4',
  '--neon-rgb-info-l3',
  '--neon-rgb-info-l2',
  '--neon-rgb-info-l1',
  '--neon-rgb-info-d1',
  '--neon-rgb-info-d2',
  '--neon-rgb-info-d3',
  '--neon-rgb-info-d4',
  '--neon-rgb-info-d5',
  '--neon-rgb-success-l5',
  '--neon-rgb-success-l4',
  '--neon-rgb-success-l3',
  '--neon-rgb-success-l2',
  '--neon-rgb-success-l1',
  '--neon-rgb-success-d1',
  '--neon-rgb-success-d2',
  '--neon-rgb-success-d3',
  '--neon-rgb-success-d4',
  '--neon-rgb-success-d5',
  '--neon-rgb-warn-l5',
  '--neon-rgb-warn-l4',
  '--neon-rgb-warn-l3',
  '--neon-rgb-warn-l2',
  '--neon-rgb-warn-l1',
  '--neon-rgb-warn-d1',
  '--neon-rgb-warn-d2',
  '--neon-rgb-warn-d3',
  '--neon-rgb-warn-d4',
  '--neon-rgb-warn-d5',
  '--neon-rgb-error-l5',
  '--neon-rgb-error-l4',
  '--neon-rgb-error-l3',
  '--neon-rgb-error-l2',
  '--neon-rgb-error-l1',
  '--neon-rgb-error-d1',
  '--neon-rgb-error-d2',
  '--neon-rgb-error-d3',
  '--neon-rgb-error-d4',
  '--neon-rgb-error-d5',
];

const neutralPalettes = ['low-contrast', 'neutral', 'high-contrast'];
const brandPalettes = ['brand', 'accent', 'primary'];
const functionalPalettes = ['info', 'success', 'warn', 'error'];
const stepsLight = ['l5', 'l4', 'l3', 'l2', 'l1'];
const stepsDark = ['d1', 'd2', 'd3', 'd4', 'd5'];

const paletteKey = 'created-palette';
const ready = ref<boolean>(false);
const openConfirmResetDialog = ref<boolean>(false);

const toRGB = (hexString: string) => {
  const [r, g, b] = NeonColorUtils.toRgb(hexString);
  return ` ${r}, ${g}, ${b}`;
};

const palette = ref<Record<string, string>>({});

const setStyle = (key: string, value: string) => {
  palette.value[key] = value;
  palette.value = { ...palette.value };
  document.documentElement.style.setProperty(key, toRGB(value));
  localStorage.setItem(paletteKey, JSON.stringify(palette.value));
};

const generatePalette = (colorPaletteKey: string, color: string) => {
  const darkText = palette.value['--neon-rgb-text-secondary-light'];
  const lightText = palette.value['--neon-rgb-text-secondary-dark'];
  const newPalette = NeonColorUtils.generatePalette(color, darkText, lightText);
  Object.entries(newPalette).forEach(([key, value]) => {
    const colorKey = `--neon-rgb-${colorPaletteKey}-${key}`;
    palette.value[colorKey] = value;
    document.documentElement.style.setProperty(colorKey, toRGB(value));
  });
  palette.value = { ...palette.value };
  localStorage.setItem(paletteKey, JSON.stringify(palette.value));
};

const accessibility = computed(() => {
  const result: Record<string, Record<string, string | number | null>> = {};

  Object.entries(palette.value).forEach(([key, value]) => {
    if (!key.includes('text')) {
      const isDark = key[key.length - 2] === 'd';
      const accessibleNormal = NeonColorUtils.isAccessible(
        palette.value[isDark ? '--neon-rgb-text-secondary-dark' : '--neon-rgb-text-secondary-light'],
        value,
      );
      const { normalAA, normalAAA } = accessibleNormal;

      const accessibleLarge = NeonColorUtils.isAccessible(
        palette.value[isDark ? '--neon-rgb-text-primary-dark' : '--neon-rgb-text-primary-light'],
        value,
      );
      const { largeAA, largeAAA } = accessibleLarge;

      result[key] = {
        ratioLarge: accessibleLarge.ratio,
        ratioNormal: accessibleNormal.ratio,
        large: largeAAA ? 'AAA' : largeAA ? 'AA' : null,
        normal: normalAAA ? 'AAA' : normalAA ? 'AA' : null,
      };
    } else {
      result[key] = {
        large: null,
        normal: null,
      };
    }
  });

  return result;
});

onMounted(() => {
  const createdPalette = localStorage.getItem(paletteKey);

  if (createdPalette) {
    palette.value = JSON.parse(createdPalette);
    Object.keys(palette.value).forEach((key) => {
      document.documentElement.style.setProperty(key, toRGB(palette.value[key]));
    });
  } else {
    const docElement = getComputedStyle(document.documentElement);
    keys.forEach((key) => {
      palette.value[key] = NeonColorUtils.rgbToHex(
        docElement
          .getPropertyValue(key)
          .trim()
          .split(', ')
          .map((value) => +value),
      );
    });
  }
  palette.value = { ...palette.value };
  ready.value = true;
});

const resetPalette = () => {
  openConfirmResetDialog.value = false;
  localStorage.removeItem(paletteKey);
  document.location.reload();
};

const exportColors = () => {
  let fileString = `/*
  In order to use opacity with CSS Variables the raw r, g, b values need to be defined.
  This is why there are 2 color definitions the raw 'rgb' definition and the actual 'color' one
*/
.neon {
`;

  keys.forEach((key) => {
    fileString += `  ${key}:${toRGB(palette.value[key])};
`;
  });

  fileString += `}
`;

  const hiddenElement = document.createElement('a');
  hiddenElement.href = 'data:text/plain;charset=utf-8,' + encodeURI(fileString);
  hiddenElement.target = '_blank';
  hiddenElement.download = 'palette.scss';
  hiddenElement.click();
};

const toggleNeutral = ref(false);
const toggleBrand = ref(false);
const toggleFunctional = ref(false);
</script>

<template>
  <neon-stack v-if="ready" :gap="NeonLayoutSize.Large" class="palette-creator">
    <neon-card>
      <neon-card-header>
        <div>
          <h1>Palette creator</h1>
          <p>Generate a custom palette for using with Neon</p>
        </div>
      </neon-card-header>
      <neon-card-body>
        <div>
          <p>
            To integrate your palette with Neon click the export button at the top right which will generate a file
            <em>palette.scss</em> which contains all color definitions for Neon. This can be directly imported into an
            application to override the Neon color system.
          </p>
        </div>
      </neon-card-body>
      <neon-card-footer>
        <div class="neon-button-group">
          <neon-button
            :button-style="NeonButtonStyle.Text"
            :color="NeonButtonColor.LowContrast"
            :size="NeonButtonSize.Small"
            label="Reset palette"
            @click="openConfirmResetDialog = true"
          />
          <neon-button
            :color="NeonButtonColor.Brand"
            :icon-position="NeonHorizontalPosition.Right"
            :size="NeonButtonSize.Small"
            icon="download-button"
            label="Export colors"
            @click="exportColors()"
          />
          <neon-dialog
            :color="NeonButtonColor.Error"
            :open="openConfirmResetDialog"
            cancel-label="Cancel"
            confirm-label="Reset"
            question="Are you sure you want to reset the palette?"
            title="Reset palette"
            @cancel="openConfirmResetDialog = false"
            @confirm="resetPalette()"
          >
          </neon-dialog>
        </div>
      </neon-card-footer>
    </neon-card>
    <neon-card>
      <neon-card-body class="palette-creator__text-vars">
        <h2 class="neon-h4">Light mode text</h2>
        <neon-inline :gap="NeonLayoutSize.Large">
          <neon-field for="textPrimaryLight" label="Text primary light">
            <neon-color
              id="textPrimaryLight"
              :color="NeonInputColor.HighContrast"
              :model-value="palette['--neon-rgb-text-primary-light']"
              @update:model-value="setStyle('--neon-rgb-text-primary-light', $event)"
            />
          </neon-field>
          <neon-field for="textSecondaryLight" label="Text secondary light">
            <neon-color
              id="textSecondaryLight"
              :color="NeonInputColor.HighContrast"
              :model-value="palette['--neon-rgb-text-secondary-light']"
              @update:model-value="setStyle('--neon-rgb-text-secondary-light', $event)"
            />
          </neon-field>
          <neon-field for="textTertiaryLight" label="Text tertiary light">
            <neon-color
              id="textTertiaryLight"
              :color="NeonInputColor.HighContrast"
              :model-value="palette['--neon-rgb-text-tertiary-light']"
              @update:model-value="setStyle('--neon-rgb-text-tertiary-light', $event)"
            />
          </neon-field>
        </neon-inline>
        <br />
        <h2 class="neon-h4">Dark mode text</h2>
        <neon-inline :gap="NeonLayoutSize.Large">
          <neon-field for="textPrimaryDark" label="Text primary dark">
            <neon-color
              id="textPrimaryDark"
              :color="NeonInputColor.HighContrast"
              :model-value="palette['--neon-rgb-text-primary-dark']"
              @update:model-value="setStyle('--neon-rgb-text-primary-dark', $event)"
            />
          </neon-field>
          <neon-field for="textSecondaryDark" label="Text secondary dark">
            <neon-color
              id="textSecondaryDark"
              :color="NeonInputColor.HighContrast"
              :model-value="palette['--neon-rgb-text-secondary-dark']"
              @update:model-value="setStyle('--neon-rgb-text-secondary-dark', $event)"
            />
          </neon-field>
          <neon-field for="textTertiaryDark" label="Text tertiary dark">
            <neon-color
              id="textTertiaryDark"
              :color="NeonInputColor.HighContrast"
              :model-value="palette['--neon-rgb-text-tertiary-dark']"
              @update:model-value="setStyle('--neon-rgb-text-tertiary-dark', $event)"
            />
          </neon-field>
        </neon-inline>
      </neon-card-body>
      <neon-card-body class="palette-creator__text-vars">
        <h2 class="neon-h4">Light mode disabled variables</h2>
        <neon-inline :breakpoint="NeonResponsive.Tablet" :gap="NeonLayoutSize.Large">
          <neon-field for="disabledBackgroundLight" label="Disabled bg light">
            <neon-color
              id="disabledBackgroundLight"
              :color="NeonInputColor.HighContrast"
              :model-value="palette['--neon-rgb-disabled-background-light']"
              @update:model-value="setStyle('--neon-rgb-disabled-background-light', $event)"
            />
          </neon-field>
          <neon-field for="disabledBorderLight" label="Disabled border light">
            <neon-color
              id="disabledBorderLight"
              :color="NeonInputColor.HighContrast"
              :model-value="palette['--neon-rgb-disabled-border-light']"
              @update:model-value="setStyle('--neon-rgb-disabled-border-light', $event)"
            />
          </neon-field>
          <neon-field for="disabledTextLight" label="Disabled text light">
            <neon-color
              id="disabledTextLight"
              :color="NeonInputColor.HighContrast"
              :model-value="palette['--neon-rgb-disabled-text-light']"
              @update:model-value="setStyle('--neon-rgb-disabled-text-light', $event)"
            />
          </neon-field>
        </neon-inline>
        <br />
        <h2 class="neon-h4">Dark mode disabled variables</h2>
        <neon-inline :breakpoint="NeonResponsive.Tablet" :gap="NeonLayoutSize.Large">
          <neon-field for="disabledBackgroundDark" label="Disabled bg dark">
            <neon-color
              id="disabledBackgroundDark"
              :color="NeonInputColor.HighContrast"
              :model-value="palette['--neon-rgb-disabled-background-dark']"
              @update:model-value="setStyle('--neon-rgb-disabled-background-dark', $event)"
            />
          </neon-field>
          <neon-field for="disabledBorderDark" label="Disabled border dark">
            <neon-color
              id="disabledBorderDark"
              :color="NeonInputColor.HighContrast"
              :model-value="palette['--neon-rgb-disabled-border-dark']"
              @update:model-value="setStyle('--neon-rgb-disabled-border-dark', $event)"
            />
          </neon-field>
          <neon-field for="disabledTextDark" label="Disabled text dark">
            <neon-color
              id="disabledTextDark"
              :color="NeonInputColor.HighContrast"
              :model-value="palette['--neon-rgb-disabled-text-dark']"
              @update:model-value="setStyle('--neon-rgb-disabled-text-dark', $event)"
            />
          </neon-field>
        </neon-inline>
      </neon-card-body>
      <neon-card-body>
        <neon-inline :gap="NeonLayoutSize.Large">
          <h2 class="neon-h4">Neutral palettes</h2>
          <neon-tooltip>
            <template #target>
              <neon-switch v-model="toggleNeutral" label="Toggle details" />
            </template>
            <template #content>Display the WCAG contrast info for small & large text</template>
          </neon-tooltip>
        </neon-inline>
        <br />
        <neon-inline
          :breakpoint="NeonResponsive.Desktop"
          :class="{ 'palette-creator__palette-group--hide': !toggleNeutral }"
          :gap="NeonLayoutSize.Large"
        >
          <neon-stack
            v-for="neutralPalette in neutralPalettes"
            :key="neutralPalette"
            :gap="NeonLayoutSize.Large"
            class="palette-creator__palette-group"
          >
            <h3 class="neon-h5">{{ neutralPalette }}</h3>
            <div>
              <div class="palette-creator__light-palette">
                <div v-for="step in stepsLight" :key="`${neutralPalette}-${step}`">
                  <neon-color
                    :color="NeonInputColor.HighContrast"
                    :model-value="palette[`--neon-rgb-${neutralPalette}-${step}`]"
                    @update:model-value="setStyle(`--neon-rgb-${neutralPalette}-${step}`, $event)"
                  />
                  <span class="palette-creator__color-level">{{ step }}</span>
                  <span
                    v-if="accessibility[`--neon-rgb-${neutralPalette}-${step}`]"
                    :class="
                      accessibility[`--neon-rgb-${neutralPalette}-${step}`].large === 'AAA'
                        ? 'palette-creator__color--large-aaa'
                        : 'palette-creator__color--large-aa'
                    "
                  >
                    {{
                      accessibility[`--neon-rgb-${neutralPalette}-${step}`].large ||
                      accessibility[`--neon-rgb-${neutralPalette}-${step}`].ratioLarge
                    }}
                  </span>
                  <span
                    v-if="accessibility[`--neon-rgb-${neutralPalette}-${step}`]"
                    :class="
                      accessibility[`--neon-rgb-${neutralPalette}-${step}`].normal === 'AAA'
                        ? 'palette-creator__color--normal-aaa'
                        : 'palette-creator__color--normal-aa'
                    "
                  >
                    {{
                      accessibility[`--neon-rgb-${neutralPalette}-${step}`].normal ||
                      accessibility[`--neon-rgb-${neutralPalette}-${step}`].ratioNormal
                    }}
                  </span>
                </div>
              </div>
              <div class="palette-creator__dark-palette">
                <div v-for="step in stepsDark" :key="`${neutralPalette}-${step}`">
                  <neon-color
                    :color="NeonInputColor.HighContrast"
                    :model-value="palette[`--neon-rgb-${neutralPalette}-${step}`]"
                    @update:model-value="setStyle(`--neon-rgb-${neutralPalette}-${step}`, $event)"
                  />
                  <span class="palette-creator__color-level">{{ step }}</span>
                  <span
                    v-if="accessibility[`--neon-rgb-${neutralPalette}-${step}`]"
                    :class="
                      accessibility[`--neon-rgb-${neutralPalette}-${step}`].large === 'AAA'
                        ? 'palette-creator__color--large-aaa'
                        : 'palette-creator__color--large-aa'
                    "
                  >
                    {{
                      accessibility[`--neon-rgb-${neutralPalette}-${step}`].large ||
                      accessibility[`--neon-rgb-${neutralPalette}-${step}`].ratioLarge
                    }}
                  </span>
                  <span
                    v-if="accessibility[`--neon-rgb-${neutralPalette}-${step}`]"
                    :class="
                      accessibility[`--neon-rgb-${neutralPalette}-${step}`].normal === 'AAA'
                        ? 'palette-creator__color--normal-aaa'
                        : 'palette-creator__color--normal-aa'
                    "
                  >
                    {{
                      accessibility[`--neon-rgb-${neutralPalette}-${step}`].normal ||
                      accessibility[`--neon-rgb-${neutralPalette}-${step}`].ratioNormal
                    }}
                  </span>
                </div>
              </div>
            </div>
          </neon-stack>
        </neon-inline>
      </neon-card-body>
      <neon-card-body>
        <neon-inline :gap="NeonLayoutSize.Large">
          <h2 class="neon-h4">Brand palettes</h2>
          <neon-tooltip>
            <template #target>
              <neon-switch v-model="toggleBrand" label="Toggle details" />
            </template>
            <template #content>Display the WCAG contrast info for small & large text</template>
          </neon-tooltip>
        </neon-inline>
        <br />
        <neon-inline
          :breakpoint="NeonResponsive.Desktop"
          :class="{ 'palette-creator__palette-group--hide': !toggleBrand }"
          :gap="NeonLayoutSize.Large"
        >
          <neon-stack
            v-for="brandPalette in brandPalettes"
            :key="brandPalette"
            :gap="NeonLayoutSize.Large"
            class="palette-creator__palette-group"
          >
            <h3 class="neon-h5">{{ brandPalette }}</h3>
            <neon-field label="Generate from">
              <neon-color
                :color="NeonInputColor.HighContrast"
                :model-value="palette[`--neon-rgb-${brandPalette}-l1`]"
                :size="NeonSize.Small"
                class="palette-creator__select-reference"
                @update:model-value="generatePalette(brandPalette, $event)"
              />
            </neon-field>
            <div>
              <div class="palette-creator__light-palette">
                <div v-for="step in stepsLight" :key="`${brandPalette}-${step}`">
                  <neon-color
                    :color="NeonInputColor.HighContrast"
                    :model-value="palette[`--neon-rgb-${brandPalette}-${step}`]"
                    @update:model-value="setStyle(`--neon-rgb-${brandPalette}-${step}`, $event)"
                  />
                  <span class="palette-creator__color-level">{{ step }}</span>
                  <span
                    v-if="accessibility[`--neon-rgb-${brandPalette}-${step}`]"
                    :class="
                      accessibility[`--neon-rgb-${brandPalette}-${step}`].large === 'AAA'
                        ? 'palette-creator__color--large-aaa'
                        : 'palette-creator__color--large-aa'
                    "
                  >
                    {{
                      accessibility[`--neon-rgb-${brandPalette}-${step}`].large ||
                      accessibility[`--neon-rgb-${brandPalette}-${step}`].ratioLarge
                    }}
                  </span>
                  <span
                    v-if="accessibility[`--neon-rgb-${brandPalette}-${step}`]"
                    :class="
                      accessibility[`--neon-rgb-${brandPalette}-${step}`].normal === 'AAA'
                        ? 'palette-creator__color--normal-aaa'
                        : 'palette-creator__color--normal-aa'
                    "
                  >
                    {{
                      accessibility[`--neon-rgb-${brandPalette}-${step}`].normal ||
                      accessibility[`--neon-rgb-${brandPalette}-${step}`].ratioNormal
                    }}
                  </span>
                </div>
              </div>
              <div class="palette-creator__dark-palette">
                <div v-for="step in stepsDark" :key="`${brandPalette}-${step}`">
                  <neon-color
                    :color="NeonInputColor.HighContrast"
                    :model-value="palette[`--neon-rgb-${brandPalette}-${step}`]"
                    @update:model-value="setStyle(`--neon-rgb-${brandPalette}-${step}`, $event)"
                  />
                  <span class="palette-creator__color-level">{{ step }}</span>
                  <span
                    v-if="accessibility[`--neon-rgb-${brandPalette}-${step}`]"
                    :class="
                      accessibility[`--neon-rgb-${brandPalette}-${step}`].large === 'AAA'
                        ? 'palette-creator__color--large-aaa'
                        : 'palette-creator__color--large-aa'
                    "
                  >
                    {{
                      accessibility[`--neon-rgb-${brandPalette}-${step}`].large ||
                      accessibility[`--neon-rgb-${brandPalette}-${step}`].ratioLarge
                    }}
                  </span>
                  <span
                    v-if="accessibility[`--neon-rgb-${brandPalette}-${step}`]"
                    :class="
                      accessibility[`--neon-rgb-${brandPalette}-${step}`].normal === 'AAA'
                        ? 'palette-creator__color--normal-aaa'
                        : 'palette-creator__color--normal-aa'
                    "
                  >
                    {{
                      accessibility[`--neon-rgb-${brandPalette}-${step}`].normal ||
                      accessibility[`--neon-rgb-${brandPalette}-${step}`].ratioNormal
                    }}
                  </span>
                </div>
              </div>
            </div>
          </neon-stack>
        </neon-inline>
      </neon-card-body>
      <neon-card-body>
        <neon-inline :gap="NeonLayoutSize.Large">
          <h2 class="neon-h4">Functional palettes</h2>
          <neon-tooltip>
            <template #target>
              <neon-switch v-model="toggleFunctional" label="Toggle details" />
            </template>
            <template #content>Display the WCAG contrast info for small & large text</template>
          </neon-tooltip>
        </neon-inline>
        <br />
        <neon-inline
          :breakpoint="NeonResponsive.Desktop"
          :class="{ 'palette-creator__palette-group--hide': !toggleFunctional }"
          :gap="NeonLayoutSize.Large"
        >
          <neon-stack
            v-for="functionalPalette in functionalPalettes"
            :key="functionalPalette"
            :gap="NeonLayoutSize.Large"
            class="palette-creator__palette-group"
          >
            <h3 class="neon-h5">{{ functionalPalette }}</h3>
            <neon-field label="Generate from">
              <neon-color
                :color="NeonInputColor.HighContrast"
                :model-value="palette[`--neon-rgb-${functionalPalette}-l1`]"
                :size="NeonSize.Small"
                class="palette-creator__select-reference"
                @update:model-value="generatePalette(functionalPalette, $event)"
              />
            </neon-field>
            <div>
              <div class="palette-creator__light-palette">
                <div v-for="step in stepsLight" :key="`${functionalPalette}-${step}`">
                  <neon-color
                    :color="NeonInputColor.HighContrast"
                    :model-value="palette[`--neon-rgb-${functionalPalette}-${step}`]"
                    @update:model-value="setStyle(`--neon-rgb-${functionalPalette}-${step}`, $event)"
                  />
                  <span class="palette-creator__color-level">{{ step }}</span>
                  <span
                    v-if="accessibility[`--neon-rgb-${functionalPalette}-${step}`]"
                    :class="
                      accessibility[`--neon-rgb-${functionalPalette}-${step}`].large === 'AAA'
                        ? 'palette-creator__color--large-aaa'
                        : 'palette-creator__color--large-aa'
                    "
                  >
                    {{
                      accessibility[`--neon-rgb-${functionalPalette}-${step}`].large ||
                      accessibility[`--neon-rgb-${functionalPalette}-${step}`].ratioLarge
                    }}
                  </span>
                  <span
                    v-if="accessibility[`--neon-rgb-${functionalPalette}-${step}`]"
                    :class="
                      accessibility[`--neon-rgb-${functionalPalette}-${step}`].normal === 'AAA'
                        ? 'palette-creator__color--normal-aaa'
                        : 'palette-creator__color--normal-aa'
                    "
                  >
                    {{
                      accessibility[`--neon-rgb-${functionalPalette}-${step}`].normal ||
                      accessibility[`--neon-rgb-${functionalPalette}-${step}`].ratioNormal
                    }}
                  </span>
                </div>
              </div>
              <div class="palette-creator__dark-palette">
                <div v-for="step in stepsDark" :key="`${functionalPalette}-${step}`">
                  <neon-color
                    :color="NeonInputColor.HighContrast"
                    :model-value="palette[`--neon-rgb-${functionalPalette}-${step}`]"
                    @update:model-value="setStyle(`--neon-rgb-${functionalPalette}-${step}`, $event)"
                  />
                  <span class="palette-creator__color-level">{{ step }}</span>
                  <span
                    v-if="accessibility[`--neon-rgb-${functionalPalette}-${step}`]"
                    :class="
                      accessibility[`--neon-rgb-${functionalPalette}-${step}`].large === 'AAA'
                        ? 'palette-creator__color--large-aaa'
                        : 'palette-creator__color--large-aa'
                    "
                  >
                    {{
                      accessibility[`--neon-rgb-${functionalPalette}-${step}`].large ||
                      accessibility[`--neon-rgb-${functionalPalette}-${step}`].ratioLarge
                    }}
                  </span>
                  <span
                    v-if="accessibility[`--neon-rgb-${functionalPalette}-${step}`]"
                    :class="
                      accessibility[`--neon-rgb-${functionalPalette}-${step}`].normal === 'AAA'
                        ? 'palette-creator__color--normal-aaa'
                        : 'palette-creator__color--normal-aa'
                    "
                  >
                    {{
                      accessibility[`--neon-rgb-${functionalPalette}-${step}`].normal ||
                      accessibility[`--neon-rgb-${functionalPalette}-${step}`].ratioNormal
                    }}
                  </span>
                </div>
              </div>
            </div>
          </neon-stack>
        </neon-inline>
      </neon-card-body>
    </neon-card>
  </neon-stack>
</template>

<style lang="scss">
.palette-creator {
  .neon-field {
    max-width: 250rem;
  }

  .neon-card .neon-card-body:not(.palette-creator__text-vars) .neon-color--m {
    margin-bottom: var(--neon-space-4);

    .neon-color__indicator {
      border-radius: 0;
      width: 116rem;
      height: 50rem;
      top: -13rem;
      position: absolute;
      left: 98rem;
      border: none;
    }

    input.neon-input__text:focus {
      background-color: var(--neon-background-color);
    }

    .neon-color__input {
      width: 100rem;
      height: 45rem;
      top: -3rem;
      left: 52rem;
    }
  }

  .palette-creator__light-palette,
  .palette-creator__dark-palette {
    padding: var(--neon-space-16);

    & > div {
      position: relative;

      & > span {
        position: absolute;
        top: -6rem;
        left: 110rem;
        text-transform: uppercase;
        font-weight: var(--neon-font-weight-medium);
        pointer-events: none;
        touch-action: none;
      }
    }
  }

  .palette-creator__dark-palette,
  .palette-creator__light-palette {
    .palette-creator__color--large-aaa,
    .palette-creator__color--large-aa {
      font-size: 18.66rem;
      font-weight: var(--neon-font-weight-semi-bold);
      left: 144rem;
      top: 12rem;
    }

    .palette-creator__color--normal-aaa,
    .palette-creator__color--normal-aa {
      font-size: 16rem;
      font-weight: var(--neon-font-weight-normal);
      left: 144rem;
    }
  }

  .palette-creator__dark-palette {
    .palette-creator__color--large-aaa,
    .palette-creator__color--large-aa {
      color: var(--neon-color-text-primary-dark);
    }

    .palette-creator__color--normal-aaa,
    .palette-creator__color--normal-aa {
      color: var(--neon-color-text-secondary-dark);
    }
  }

  .palette-creator__light-palette {
    .palette-creator__color--large-aaa,
    .palette-creator__color--large-aa {
      color: var(--neon-color-text-primary-light);
    }

    .palette-creator__color--normal-aaa,
    .palette-creator__color--normal-aa {
      color: var(--neon-color-text-secondary-light);
    }
  }

  .palette-creator__palette-group {
    max-width: fit-content;
  }

  .palette-creator__palette-group--hide {
    .palette-creator__dark-palette,
    .palette-creator__light-palette {
      .palette-creator__color-level,
      .palette-creator__color--large-aaa,
      .palette-creator__color--large-aa,
      .palette-creator__color--normal-aaa,
      .palette-creator__color--normal-aa {
        display: none;
      }
    }
  }

  .palette-creator__light-palette {
    padding-bottom: 1rem;
    margin-bottom: 0 !important;
    background-color: black;
    color: var(--neon-color-text-primary-light);
  }

  .palette-creator__dark-palette {
    padding-top: 5rem;
    background-color: white;
    color: var(--neon-color-text-primary-dark);
  }
}
</style>
