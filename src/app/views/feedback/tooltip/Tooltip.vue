<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import {
  NeonButton,
  NeonButtonColor,
  NeonButtonSize,
  NeonCard,
  NeonCardBody,
  NeonLayoutSize,
  NeonOutlineStyle,
  NeonPosition,
  NeonStack,
  NeonTooltip,
  NeonTooltipStyle,
} from '@/neon';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Contextual information popups');

const styleTemplate = `<div>
  <p>Hover over
  <neon-tooltip>
    <template #target>
      <strong>me</strong>
    </template>
    <template #content>
      <span>Tooltip content</span>
    </template>
  </neon-tooltip> to see the tooltip style.</p>
  <p>Hover over
  <neon-tooltip tooltip-style="popover">
    <template #target>
      <strong>me</strong>
    </template>
    <template #content>
      <span class="neon-h6" role="heading" aria-level="6">Popover content</span>
      <p>Spicy jalapeno bacon ipsum dolor amet biltong porchetta cupim sausage pork loin. Ham porchetta brisket,
      kielbasa ham hock sirloin ground round strip steak jowl jerky short ribs pork loin frankfurter.</p>
    </template>
  </neon-tooltip> to see the popover style.</p>
  <br />
  <neon-tooltip tooltip-style="popover" outline-style="border">
    <template #target>
      <neon-button size="s" label="Hover me" />
    </template>
    <template #content>
      <span class="neon-h6" role="heading" aria-level="6">Popover content</span>
      <p>Spicy jalapeno bacon ipsum dolor amet biltong porchetta cupim sausage pork loin. Ham porchetta brisket,
      kielbasa ham hock sirloin ground round strip steak jowl jerky short ribs pork loin frankfurter.</p>
    </template>
  </neon-tooltip>
</div>`;

const placementTemplate = `<div>
  <!-- top -->
  <p>Tooltip placement
  <neon-tooltip>
    <template #target>
      <strong>top</strong>
    </template>
    <template #content>
      <span>Tooltip content</span>
    </template>
  </neon-tooltip>.</p>
  <!-- left -->
  <p>Tooltip placement
  <neon-tooltip placement="left">
    <template #target>
      <strong>left</strong>
    </template>
    <template #content>
      <span>Tooltip content</span>
    </template>
  </neon-tooltip>.</p>
  <!-- bottom -->
  <p>Tooltip placement
  <neon-tooltip placement="bottom">
    <template #target>
      <strong>bottom</strong>
    </template>
    <template #content>
      <span>Tooltip content</span>
    </template>
  </neon-tooltip>.</p>
  <!-- right -->
  <p>Tooltip placement
  <neon-tooltip placement="right">
    <template #target>
      <strong>right</strong>
    </template>
    <template #content>
      <span>Tooltip content</span>
    </template>
  </neon-tooltip>.</p>
</div>`;

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonTooltip')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <neon-stack :gap="NeonLayoutSize.Large">
          <p>
            Use <strong>NeonTooltip</strong> to display tooltips or popovers. It is recommended that tooltip content
            should be kept to a single line. Use the popover style for larger content.
          </p>
          <p>To use <strong>NeonTooltip</strong> provide the <em>target</em> and <em>content</em> slots.</p>
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Tooltip styles</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <div>
            <p>
              Hover over
              <neon-tooltip :placement="NeonPosition.Top">
                <template #target>
                  <strong>me</strong>
                </template>
                <template #content>
                  <span>Tooltip content</span>
                </template>
              </neon-tooltip>
              to see the tooltip style.
            </p>
            <p>
              Hover over
              <neon-tooltip :placement="NeonPosition.Right" :tooltip-style="NeonTooltipStyle.Popover">
                <template #target>
                  <strong>me</strong>
                </template>
                <template #content>
                  <span aria-level="6" class="neon-h6" role="heading">Popover content</span>
                  <p>
                    Spicy jalapeno bacon ipsum dolor amet biltong porchetta cupim sausage pork loin. Ham porchetta
                    brisket, kielbasa ham hock sirloin ground round strip steak jowl jerky short ribs pork loin
                    frankfurter.
                  </p>
                </template>
              </neon-tooltip>
              to see the popover style.
            </p>
            <br />
            <neon-tooltip
              :outline-style="NeonOutlineStyle.Border"
              :placement="NeonPosition.Right"
              :tooltip-style="NeonTooltipStyle.Popover"
            >
              <template #target>
                <neon-button :color="NeonButtonColor.LowContrast" :size="NeonButtonSize.Small" label="Hover me" />
              </template>
              <template #content>
                <span aria-level="6" class="neon-h6" role="heading">Popover content</span>
                <p>
                  Spicy jalapeno bacon ipsum dolor amet biltong porchetta cupim sausage pork loin. Ham porchetta
                  brisket, kielbasa ham hock sirloin ground round strip steak jowl jerky short ribs pork loin
                  frankfurter.
                </p>
              </template>
            </neon-tooltip>
          </div>
          <editor :model-value="styleTemplate" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Tooltip placement</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <div>
            <!-- top -->
            <p>
              Tooltip placement
              <neon-tooltip>
                <template #target>
                  <strong>top</strong>
                </template>
                <template #content>
                  <span>Tooltip content</span>
                </template>
              </neon-tooltip>
              .
            </p>
            <!-- left -->
            <p>
              Tooltip placement
              <neon-tooltip :placement="NeonPosition.Left">
                <template #target>
                  <strong>left</strong>
                </template>
                <template #content>
                  <span>Tooltip content</span>
                </template>
              </neon-tooltip>
              .
            </p>
            <!-- bottom -->
            <p>
              Tooltip placement
              <neon-tooltip :placement="NeonPosition.Bottom">
                <template #target>
                  <strong>bottom</strong>
                </template>
                <template #content>
                  <span>Tooltip content</span>
                </template>
              </neon-tooltip>
              .
            </p>
            <!-- right -->
            <p>
              Tooltip placement
              <neon-tooltip :placement="NeonPosition.Right">
                <template #target>
                  <strong>right</strong>
                </template>
                <template #content>
                  <span>Tooltip content</span>
                </template>
              </neon-tooltip>
              .
            </p>
          </div>
          <editor :model-value="placementTemplate" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>
