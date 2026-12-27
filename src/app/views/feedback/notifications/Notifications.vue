<script lang="ts" setup>
import { computed, onMounted, ref } from 'vue';
import {
  NeonAlertPlacement,
  NeonAlertService,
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
  NeonToastService,
  NeonVerticalPosition,
} from '@/neon';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';
import Editor from '@/app/components/editor/Editor.vue';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Display temporary notifications to the user');

const infoAlert = (placement?: NeonAlertPlacement) => {
  NeonAlertService.info({
    key: 'test-key',
    title: 'Info alert',
    message: 'This is an example of an info alert.',
    placement,
  });
};

const successAlert = (placement?: NeonAlertPlacement) => {
  NeonAlertService.success({
    title: 'Success alert',
    message: 'This is an example of a success alert.',
    placement,
  });
};

const warnAlert = (placement?: NeonAlertPlacement) => {
  NeonAlertService.warn({
    title: 'Warn alert',
    message: 'This is an example of a warning alert.',
    placement,
  });
};

const errorAlert = (placement?: NeonAlertPlacement) => {
  NeonAlertService.error({ title: 'Error alert', message: 'This is an example of an error alert.', placement });
};

const alertSingleAction = () => {
  NeonAlertService.info({
    title: 'Alert with single action',
    message: 'This is an example of an alert with a single action.',
    primaryAction: {
      label: 'Dismiss',
      callback: () => {
        console.log('Dismiss clicked');
      },
    },
  });
};

const alertBothActions = () => {
  NeonAlertService.info({
    title: 'Alert with two action',
    message: 'This is an example of an alert with two actions.',
    primaryAction: {
      label: 'Action',
      callback: () => {
        console.log('Action clicked');
      },
    },
    secondaryAction: {
      label: 'Cancel',
      callback: () => {
        console.log('Cancel clicked');
      },
    },
  });
};

const removeAlert = () => {
  NeonAlertService.remove('test-key');
};

const toastInfo = (placement?: NeonVerticalPosition) => {
  NeonToastService.info({ key: 'test-key', title: 'This is an info toast', placement });
};
const toastSuccess = (placement?: NeonVerticalPosition) => {
  NeonToastService.success({ title: 'This is a success toast', placement });
};
const toastWarn = (placement?: NeonVerticalPosition) => {
  NeonToastService.warn({ title: 'This is a warning toast', placement });
};
const toastError = (placement?: NeonVerticalPosition) => {
  NeonToastService.error({ title: 'This is an error toast', placement });
};

const removeToast = () => {
  NeonToastService.remove('test-key');
};

const typesTemplate = `<neon-button color="info" label="Info" @click="infoAlert()" />
<neon-button color="success" label="Success" @click="successAlert()" />
<neon-button color="warn" label="Warning" @click="warnAlert()" />
<neon-button color="error" label="Error" @click="errorAlert()" />`;

const alertPlacementTemplate = `<neon-button label="Top left" @click="infoAlert('top-left')" />
<neon-button label="Top right" @click="infoAlert('top-right')" />
<neon-button label="Bottom left" @click="infoAlert('bottom-left')" />
<neon-button label="Bottom right" @click="infoAlert('bottom-right')" />`;

const withActionsTemplate = `<neon-button label="Single action" @click="alertSingleAction()" />
<neon-button label="Both actions" @click="alertBothActions()" />`;

const toastTemplate = `<neon-button label="Toast top" @click="toastInfo()" />
<neon-button label="Toast bottom" @click="toastInfo('bottom')" />
<neon-button color="info" label="Toast info" @click="toastInfo()" />
<neon-button color="success" label="Toast success" @click="toastSuccess()" />
<neon-button color="warn" label="Toast warning" @click="toastWarn()" />
<neon-button color="error" label="Toast error" @click="toastError()" />`;

const infoExample = computed(
  () => `const alertMessage = { title: 'message title', message: 'Message' };
NeonAlertService.info(alertMessage);`,
);

const successExample = computed(
  () => `const alertMessage = { title: 'message title', message: 'Message' };
NeonAlertService.success(alertMessage);`,
);

const warnExample = computed(
  () => `const alertMessage = { title: 'message title', message: 'Message' };
NeonAlertService.warn(alertMessage);`,
);

const errorExample = computed(
  () => `const alertMessage = { title: 'message title', message: 'Message' };
NeonAlertService.error(alertMessage);`,
);

const infoToast = computed(
  () => `const toastMessage = { title: 'message title' };
NeonToastService.info(toastMessage);`,
);

const successToast = computed(
  () => `const toastMessage = { title: 'message title' };
NeonToastService.success(toastMessage);`,
);

const warnToast = computed(
  () => `const toastMessage = { title: 'message title' };
NeonToastService.warn(toastMessage);`,
);

const errorToast = computed(
  () => `const toastMessage = { title: 'message title' };
NeonToastService.error(toastMessage);`,
);

const removeAlertExample = computed(() => `NeonAlertService.remove('test-key');`);
const removeToastExample = computed(() => `NeonToastService.remove('test-key');`);

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonNotifications')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <template #default>
      <neon-card>
        <neon-card-header>
          <h2 class="neon-h3">Different types of alert</h2>
        </neon-card-header>
        <neon-card-body>
          <neon-inline :gap="NeonLayoutSize.Large">
            <neon-button :color="NeonButtonColor.Info" label="Info" @click="infoAlert()" />
            <neon-button :color="NeonButtonColor.Success" label="Success" @click="successAlert()" />
            <neon-button :color="NeonButtonColor.Warn" label="Warning" @click="warnAlert()" />
            <neon-button :color="NeonButtonColor.Error" label="Error" @click="errorAlert()" />
            <neon-button :color="NeonButtonColor.HighContrast" label="Remove info" @click="removeAlert()" />
          </neon-inline>
        </neon-card-body>
        <neon-card-body>
          <editor :model-value="typesTemplate" />
        </neon-card-body>
        <neon-card-header>
          <h2 class="neon-h3">Alert placement</h2>
        </neon-card-header>
        <neon-card-body>
          <neon-inline :gap="NeonLayoutSize.Large">
            <neon-button
              :color="NeonButtonColor.LowContrast"
              label="Top left"
              @click="infoAlert(NeonAlertPlacement.TopLeft)"
            />
            <neon-button
              :color="NeonButtonColor.LowContrast"
              label="Top right"
              @click="infoAlert(NeonAlertPlacement.TopRight)"
            />
            <neon-button
              :color="NeonButtonColor.LowContrast"
              label="Bottom left"
              @click="infoAlert(NeonAlertPlacement.BottomLeft)"
            />
            <neon-button
              :color="NeonButtonColor.LowContrast"
              label="Bottom right"
              @click="infoAlert(NeonAlertPlacement.BottomRight)"
            />
          </neon-inline>
        </neon-card-body>
        <neon-card-body>
          <editor :model-value="alertPlacementTemplate" />
        </neon-card-body>
        <neon-card-header>
          <h2 class="neon-h3">Alerts with actions</h2>
        </neon-card-header>
        <neon-card-body>
          <neon-inline :gap="NeonLayoutSize.Large">
            <neon-button :color="NeonButtonColor.LowContrast" label="Single action" @click="alertSingleAction()" />
            <neon-button :color="NeonButtonColor.LowContrast" label="Both actions" @click="alertBothActions()" />
          </neon-inline>
        </neon-card-body>
        <neon-card-body>
          <editor :model-value="withActionsTemplate" />
        </neon-card-body>
        <!-- toasts -->
        <neon-card-header>
          <h2 class="neon-h3">Toast alerts</h2>
        </neon-card-header>
        <neon-card-body>
          <neon-stack :gap="NeonLayoutSize.Large">
            <neon-inline :gap="NeonLayoutSize.Large">
              <neon-button :color="NeonButtonColor.LowContrast" label="Toast top" @click="toastInfo()" />
              <neon-button
                :color="NeonButtonColor.LowContrast"
                label="Toast bottom"
                @click="toastInfo(NeonVerticalPosition.Bottom)"
              />
            </neon-inline>
            <neon-inline :breakpoint="NeonResponsive.Tablet" :gap="NeonLayoutSize.Large">
              <neon-button :color="NeonButtonColor.Info" label="Toast info" @click="toastInfo()" />
              <neon-button :color="NeonButtonColor.Success" label="Toast success" @click="toastSuccess()" />
              <neon-button :color="NeonButtonColor.Warn" label="Toast warning" @click="toastWarn()" />
              <neon-button :color="NeonButtonColor.Error" label="Toast error" @click="toastError()" />
              <neon-button :color="NeonButtonColor.HighContrast" label="Remove info" @click="removeToast()" />
            </neon-inline>
          </neon-stack>
        </neon-card-body>
        <neon-card-body>
          <editor :model-value="toastTemplate" />
        </neon-card-body>
      </neon-card>
    </template>
    <template #description>
      <neon-card>
        <neon-card-body>
          <neon-stack :gap="NeonLayoutSize.Large">
            <!-- alerts -->
            <neon-stack :gap="NeonLayoutSize.Small">
              <p>
                The <strong>NeonAlert</strong> component can be used to display temporary notifications to the user. The
                <strong>NeonAlert</strong> component is included inside <strong>NeonPage</strong> by default. To use
                outside of this include the <strong>NeonAlert</strong> component in an application template.
              </p>
              <editor language="html" model-value="&lt;neon-alert&gt;&lt;/neon-alert&gt;" />
            </neon-stack>
            <neon-stack :gap="NeonLayoutSize.Small">
              <h2 class="neon-h3">Displaying alerts</h2>
              <p>
                Use the following static methods on <strong>NeonAlertService</strong> to display alert style messages:
              </p>
            </neon-stack>
            <editor :model-value="infoExample" language="typescript" />
            <editor :model-value="successExample" language="typescript" />
            <editor :model-value="warnExample" language="typescript" />
            <editor :model-value="errorExample" language="typescript" />
            <p>
              By default alerts have a duration of 2500ms until they disappear, they can be dismissed by clicking on
              them and they are placed in the top right corner of the screen. Duration and dismissability can be
              configured globally on the <strong>NeonAlert</strong> component as well as per message.
            </p>
            <p>
              For a full range of alert message options see
              <neon-link href="/model/feedback/alert/NeonAlertMessage">NeonAlertMessage</neon-link>
            </p>
            <h2 class="neon-h3">Removing alerts</h2>
            <neon-stack :gap="NeonLayoutSize.Small">
              <p>
                Use the following static method on <strong>NeonAlertService</strong> to remove an alert style messages:
              </p>
            </neon-stack>
            <editor :model-value="removeAlertExample" language="typescript" />
            <!--  toasts -->
            <h2 class="neon-h3">Displaying toasts</h2>
            <neon-stack :gap="NeonLayoutSize.Small">
              <p>
                Use the following static methods on <strong>NeonToastService</strong> to display toast style messages:
              </p>
            </neon-stack>
            <editor :model-value="infoToast" language="typescript" />
            <editor :model-value="successToast" language="typescript" />
            <editor :model-value="warnToast" language="typescript" />
            <editor :model-value="errorToast" language="typescript" />
            <p>
              By default toasts have a duration of 2500ms until they disappear, they can be dismissed by clicking on
              them and they are displayed centered at the top of the screen. Duration and dismissability can be
              configured globally on the <strong>NeonAlert</strong> component as well as per message.
            </p>
            <p>
              For a full range of message options see
              <neon-link href="/model/feedback/toast/NeonToastMessage">NeonToastMessage</neon-link>
            </p>
            <h2 class="neon-h3">Removing toasts</h2>
            <neon-stack :gap="NeonLayoutSize.Small">
              <p>
                Use the following static method on <strong>NeonToastService</strong> to remove a toast style messages:
              </p>
            </neon-stack>
            <editor :model-value="removeToastExample" language="typescript" />
          </neon-stack>
        </neon-card-body>
      </neon-card>
    </template>
  </component-documentation>
</template>

<style lang="scss">
.alert-buttons {
  flex-direction: row;

  .neon-button:not(:last-child) {
    margin-right: var(--neon-space-16);
  }
}
</style>
