<script lang="ts" setup>
import { computed, onMounted, ref } from 'vue';
import {
  NeonCard,
  NeonCardBody,
  NeonCardHeader,
  NeonIcon,
  NeonIconColor,
  NeonIconRegistry,
  NeonLayoutSize,
  NeonLink,
  NeonNote,
  NeonNoteColor,
  NeonStack,
} from '@/neon';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Display icons and other SVGs');

const template = `<neon-icon name="contrast" />
<neon-icon color="primary" name="contrast" />
<neon-icon :disabled="true" name="contrast" />`;

const icons = computed(() => NeonIconRegistry.list());

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonIcon')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <template #default>
      <neon-card>
        <neon-card-body>
          <h2 class="neon-h3">Icon colors</h2>
          <neon-stack :gap="NeonLayoutSize.Large">
            <div class="icons-wrapper">
              <neon-icon name="contrast" />
              <neon-icon :color="NeonIconColor.Primary" name="contrast" />
              <neon-icon :disabled="true" name="contrast" />
            </div>
            <editor :model-value="template" />
          </neon-stack>
        </neon-card-body>
      </neon-card>
    </template>
    <template #description>
      <neon-stack :gap="NeonLayoutSize.Large">
        <neon-card>
          <neon-card-body>
            <neon-stack :gap="NeonLayoutSize.Large">
              <p>
                A component for rendering SVG images. These images are generally, but not limited to, <em>icons</em>.
                This component can render any SVG of any size. Size is not restricted in the NeonIcon component but
                rather in the components using the icons. Generally, when talking about icons, this component is only
                used to build other components. But you may also find it useful for rendering SVG images, e.g.
                illustrations.
              </p>
              <p>
                There is an icon registry where strings containing SVGs can be registered with a name and that name can
                be used with the NeonIcon component to render the image.
              </p>
              <p>
                This provides the advantage of only registering the icons you actually need, dynamically switching
                colors in Typescript/CSS without using a large icon font and not having to duplicate icon images to
                support multiple color variations (including light and dark modes).
              </p>
              <neon-note :color="NeonNoteColor.Warn">
                <span
                  ><strong>Important:</strong> Set the width and height of SVGs to 100% so they scale correctly.</span
                >
              </neon-note>
            </neon-stack>
          </neon-card-body>
        </neon-card>
        <neon-card>
          <neon-card-header>
            <h2 class="neon-h3">Icon registration</h2>
          </neon-card-header>
          <neon-card-body>
            <p>
              Use the utility class
              <neon-link href="/utils/common/icons/NeonIconRegistry">NeonIconRegistry</neon-link>
              to register new icons or overwrite the provided icons. For examples of usage please see
              <neon-link href="/utils/common/icons/RegisterIcons">RegisterIcons</neon-link>
              .
            </p>
          </neon-card-body>
        </neon-card>
        <neon-card>
          <neon-card-header>
            <h2 class="neon-h3">Steps to add a new icon</h2>
          </neon-card-header>
          <neon-card-body>
            <neon-stack :gap="NeonLayoutSize.Large">
              <ul>
                <li>
                  <p>
                    Change the width and height attributes to <em>100%</em>. The <em>viewbox</em> can remain the same
                    size.
                  </p>
                </li>
                <li>
                  <p>Save the icon to the <em>src/icons</em> directory.</p>
                </li>
                <li>
                  <neon-stack :gap="NeonLayoutSize.Small">
                    <p>Register the icon in <em>src/utils/common/RegisterIcons.ts</em>:</p>
                    <br />
                    <pre class="neon-color-primary">import dot from '@/icons/dot.svg';</pre>
                    <pre class="neon-color-primary">...</pre>
                    <pre class="neon-color-primary">NeonIconRegistry.addIcon('dot', dot);</pre>
                  </neon-stack>
                </li>
              </ul>
            </neon-stack>
          </neon-card-body>
        </neon-card>
        <neon-card>
          <neon-card-header>
            <h2 class="neon-h3">Provided Icons</h2>
          </neon-card-header>
          <neon-card-body>
            <p>
              The set of provided icons is the set of icons required for components or used in the showcase examples.
              This set is intentionally kept small so that it is easier to replace this set with custom icons. Plus the
              additional benefit is that only those icons which are necessary are included in the final application
              payload.
            </p>
          </neon-card-body>
          <neon-card-body class="icons-wrapper">
            <div v-for="icon in icons" :key="`icon-${icon}`" class="icon-container">
              <neon-icon :name="icon"></neon-icon>
              <label>{{ icon }}</label>
            </div>
          </neon-card-body>
        </neon-card>
      </neon-stack>
    </template>
  </component-documentation>
</template>

<style lang="scss">
.neon-card .icons-wrapper {
  flex-direction: row;
  flex-wrap: wrap;

  &.icons-inverse {
    label {
      color: var(--neon-color-inverse);
    }

    background-color: var(--neon-color-text-primary);
  }

  .icon-container {
    min-width: calc(40 * var(--neon-space-4));
    min-height: calc(40 * var(--neon-space-4));
    justify-content: center;
    align-items: center;

    label {
      margin-top: var(--neon-space-16);
    }
  }

  .neon-icon {
    height: 40rem;
  }

  label {
    text-transform: lowercase;
    font-size: var(--neon-font-size-m);
    user-select: all;
  }
}
</style>
