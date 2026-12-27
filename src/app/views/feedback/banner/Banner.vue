<script lang="ts" setup>
import { computed, onMounted, ref } from 'vue';
import {
  NeonBannerService,
  NeonButton,
  NeonButtonColor,
  NeonCard,
  NeonCardBody,
  NeonCardHeader,
  NeonInline,
  NeonLayoutSize,
  NeonLink,
  NeonResponsive,
  NeonStack,
} from '@/neon';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';
import Editor from '@/app/components/editor/Editor.vue';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Display sticky notifications at the top of the page');

const infoMessage = () => {
  NeonBannerService.info({
    key: 'test-info',
    message: '<strong>Account verification pending.</strong> You haven’t started the onboarding or it’s in progress',
    action: {
      label: 'Dismiss',
      callback: () => {
        console.log('Dismiss clicked');
      },
    },
  });
};

const successMessage = () => {
  NeonBannerService.success({
    message: '<strong>Success!</strong> This is an example of a success message.',
    action: {
      label: 'Dismiss',
      callback: () => {
        console.log('Dismiss clicked');
      },
    },
  });
};

const warnMessage = () => {
  NeonBannerService.warn({
    message: '<strong>Caution!</strong> This is an example of a warning message.',
    action: {
      label: 'Dismiss',
      callback: () => {
        console.log('Dismiss clicked');
      },
    },
  });
};

const errorMessage = () => {
  NeonBannerService.error({
    message: '<strong>Error!</strong> This is an example of an error message.',
    action: {
      label: 'Dismiss',
      callback: () => {
        console.log('Dismiss clicked');
      },
    },
  });
};

const removeMessage = () => {
  NeonBannerService.remove('test-info');
};

const typesTemplate = `<neon-button color="info" label="Info" @click="infoMessage()" />
<neon-button color="success" label="Success" @click="successMessage()" />
<neon-button color="warn" label="Warning" @click="warnMessage()" />
<neon-button color="error" label="Error" @click="errorMessage()" />`;

const infoExample = computed(
  () => `NeonBannerService.info({
  message: '<strong>Information:</strong> This is an example of an info message.',
  action: {
    label: 'Dismiss',
    callback: () => {
      console.log('Dismiss clicked');
    },
  },
});`,
);

const successExample = computed(
  () => `NeonBannerService.success({
  message: '<strong>Success!</strong> This is an example of a success message.',
  action: {
    label: 'Dismiss',
    callback: () => {
      console.log('Dismiss clicked');
    },
  },
});`,
);

const warnExample = computed(
  () => `NeonBannerService.warn({
  message: '<strong>Caution!</strong> This is an example of a warning message.',
  action: {
    label: 'Dismiss',
    callback: () => {
      console.log('Dismiss clicked');
    },
  },
});`,
);

const errorExample = computed(
  () => `NeonBannerService.error({
  message: '<strong>Error!</strong> This is an example of an error message.',
  action: {
    label: 'Dismiss',
    callback: () => {
      console.log('Dismiss clicked');
    },
  },
});`,
);

const removeExample = computed(() => `NeonBannerService.remove('test-key');`);

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonBanner')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <template #default>
      <neon-card>
        <neon-card-header>
          <h2 class="neon-h3">Different types of banner message</h2>
        </neon-card-header>
        <neon-card-body>
          <neon-inline :breakpoint="NeonResponsive.MobileLarge" :gap="NeonLayoutSize.Large">
            <neon-button :color="NeonButtonColor.Info" label="Info" @click="infoMessage()" />
            <neon-button :color="NeonButtonColor.Success" label="Success" @click="successMessage()" />
            <neon-button :color="NeonButtonColor.Warn" label="Warning" @click="warnMessage()" />
            <neon-button :color="NeonButtonColor.Error" label="Error" @click="errorMessage()" />
            <neon-button :color="NeonButtonColor.HighContrast" label="Remove info" @click="removeMessage()" />
          </neon-inline>
        </neon-card-body>
        <neon-card-body>
          <editor :model-value="typesTemplate" />
        </neon-card-body>
      </neon-card>
    </template>
    <template #description>
      <neon-card>
        <neon-card-body>
          <neon-stack :gap="NeonLayoutSize.Large">
            <neon-stack :gap="NeonLayoutSize.Small">
              <p>
                The <strong>NeonBanner</strong> component can be used to display sticky notifications at the top of the
                page. The <strong>NeonBanner</strong> component is included inside <strong>NeonPage</strong> by default.
                To use outside of this include the <strong>NeonBanner</strong> component at the top level of an
                application template.
              </p>
              <editor language="html" model-value="&lt;neon-banner&gt;&lt;/neon-banner&gt;" />
            </neon-stack>
            <neon-stack :gap="NeonLayoutSize.Small">
              <h2 class="neon-h3">Displaying banner messages</h2>
              <p>Use the following static methods on <strong>NeonBannerService</strong> to display banner messages:</p>
            </neon-stack>
            <editor :model-value="infoExample" language="typescript" />
            <editor :model-value="successExample" language="typescript" />
            <editor :model-value="warnExample" language="typescript" />
            <editor :model-value="errorExample" language="typescript" />
            <p>
              For a full range of banner message options see
              <neon-link href="/model/NeonBannerMessage">NeonBannerMessage</neon-link>
            </p>
            <h2 class="neon-h3">Removing banners</h2>
            <neon-stack :gap="NeonLayoutSize.Small">
              <p>
                Use the following static method on <strong>NeonBannerService</strong> to remove a banner style messages:
              </p>
            </neon-stack>
            <editor :model-value="removeExample" language="typescript" />
          </neon-stack>
        </neon-card-body>
      </neon-card>
    </template>
  </component-documentation>
</template>

<style lang="scss">
.banner-buttons {
  flex-direction: row;

  .neon-button:not(:last-child) {
    margin-right: calc(4 * var(--neon-base-space));
  }
}
</style>
