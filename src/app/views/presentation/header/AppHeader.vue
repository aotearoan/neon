<script lang="ts" setup>
import {
  NeonButton,
  NeonButtonColor,
  NeonButtonSize,
  NeonButtonStyle,
  NeonCard,
  NeonCardBody,
  NeonHeader,
  NeonHeaderLevel,
  NeonIcon,
  NeonIconColor,
  NeonLabel,
  NeonLabelColor,
  NeonLabelSize,
  NeonLayoutSize,
  NeonStack,
} from '@/neon';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';
import { onMounted, ref } from 'vue';
import { breadcrumbsFixture } from '@/fixtures/navigation/breadcrumbs/BreadcrumbsFixture';

const menuModel = ref<MenuModel | null>(null);
const headline = 'Multi-level header for use in layout components';

const examplePage = `<neon-header
  title="Page title"
  subtitle="This is a subtitle"
  :back-button="true"
  :breadcrumbs="breadcrumbs"
>
  <template #labels>
    <neon-label color="success" label="Published" size="xs" />
    <neon-icon color="info" name="information-circle" />
  </template>
  <template #actions>
    <neon-button button-style="outline" color="high-contrast" label="Decline" size="m" />
    <neon-button button-style="outline" color="high-contrast" label="Action" size="m" />
    <neon-button label="Save" size="m" />
  </template>
</neon-header>`;

const exampleSection = `<neon-header
  level="section"
  title="Section title"
  subtitle="This is a subtitle"
>
  <template #labels>
    <neon-label color="success" label="Published" size="xs" />
    <neon-icon color="info" name="information-circle" />
  </template>
  <template #actions>
    <neon-button button-style="outline" color="high-contrast" label="Decline" size="s" />
    <neon-button button-style="outline" color="high-contrast" label="Action" size="s" />
    <neon-button label="Save" size="s" />
  </template>
</neon-header>`;

const exampleSubsection = `<neon-header
  level="sub-section"
  title="Sub-section title"
  subtitle="This is a subtitle"
>
  <template #labels>
    <neon-label color="success" label="Published" size="xs" />
    <neon-icon color="info" name="information-circle" />
  </template>
  <template #actions>
    <neon-button button-style="outline" color="high-contrast" label="Decline" size="s" />
    <neon-button button-style="outline" color="high-contrast" label="Action" size="s" />
    <neon-button label="Save" size="s" />
  </template>
</neon-header>`;

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonHeader')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <p>
          A header component consisting of a title, an optional subtitle, actions, labels and breadcrumbs. This
          component supports different levels of headers including Page, Section & SubSection (`NeonHeaderLevel`).
        </p>
      </neon-card-body>
      <neon-card-body>
        <neon-stack :gap="NeonLayoutSize.Large">
          <h2 class="neon-h3">Header level examples</h2>
          <neon-header
            :back-button="true"
            :breadcrumbs="breadcrumbsFixture()"
            subtitle="This is a subtitle"
            title="Page title"
          >
            <template #labels>
              <neon-label :color="NeonLabelColor.Success" :size="NeonLabelSize.ExtraSmall" label="Published" />
              <neon-icon :color="NeonIconColor.Info" class="app-header__info-icon" name="information-circle" />
            </template>
            <template #actions>
              <neon-button
                :button-style="NeonButtonStyle.Outline"
                :color="NeonButtonColor.HighContrast"
                :size="NeonButtonSize.Medium"
                label="Decline"
              />
              <neon-button
                :button-style="NeonButtonStyle.Outline"
                :color="NeonButtonColor.HighContrast"
                :size="NeonButtonSize.Medium"
                label="Action"
              />
              <neon-button :size="NeonButtonSize.Medium" label="Save" />
            </template>
          </neon-header>
          <editor :model-value="examplePage" language="html" />
          <br />
          <neon-header :level="NeonHeaderLevel.Section" subtitle="This is a subtitle" title="Section title">
            <template #labels>
              <neon-label :color="NeonLabelColor.Success" :size="NeonLabelSize.ExtraSmall" label="Published" />
              <neon-icon :color="NeonIconColor.Info" class="app-header__info-icon" name="information-circle" />
            </template>
            <template #actions>
              <neon-button
                :button-style="NeonButtonStyle.Outline"
                :color="NeonButtonColor.HighContrast"
                :size="NeonButtonSize.Small"
                label="Decline"
              />
              <neon-button
                :button-style="NeonButtonStyle.Outline"
                :color="NeonButtonColor.HighContrast"
                :size="NeonButtonSize.Small"
                label="Action"
              />
              <neon-button :size="NeonButtonSize.Small" label="Save" />
            </template>
          </neon-header>
          <editor :model-value="exampleSection" language="html" />
          <br />
          <neon-header :level="NeonHeaderLevel.SubSection" subtitle="This is a subtitle" title="Sub-section title">
            <template #labels>
              <neon-label :color="NeonLabelColor.Success" :size="NeonLabelSize.ExtraSmall" label="Published" />
              <neon-icon :color="NeonIconColor.Info" class="app-header__info-icon" name="information-circle" />
            </template>
            <template #actions>
              <neon-button
                :button-style="NeonButtonStyle.Outline"
                :color="NeonButtonColor.HighContrast"
                :size="NeonButtonSize.Small"
                label="Decline"
              />
              <neon-button
                :button-style="NeonButtonStyle.Outline"
                :color="NeonButtonColor.HighContrast"
                :size="NeonButtonSize.Small"
                label="Action"
              />
              <neon-button :size="NeonButtonSize.Small" label="Save" />
            </template>
          </neon-header>
          <editor :model-value="exampleSubsection" language="html" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>

<style lang="scss">
.app-header__info-icon {
  width: 20rem;
  height: 20rem;
}
</style>
