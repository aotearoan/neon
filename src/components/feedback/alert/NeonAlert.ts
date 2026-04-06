import { defineComponent, onMounted, onUnmounted, ref } from 'vue';
import { NeonEventBus } from '@/utils/common/event/NeonEventBus';
import type { NeonAlertMessage } from '@/model/feedback/alert/NeonAlertMessage';
import { NeonAlertLevel } from '@/model/feedback/alert/NeonAlertLevel';
import { NeonAlertService } from '@/utils/feedback/alert/NeonAlertService';
import NeonAlertContainer from './container/NeonAlertContainer.vue';
import NeonToastContainer from './container/NeonToastContainer.vue';
import type { NeonAlertModel } from '@/model/feedback/alert/NeonAlertModel';
import type { NeonToastModel } from '@/model/feedback/toast/NeonToastModel';
import type { NeonToastMessage } from '@/model/feedback/toast/NeonToastMessage';
import { NeonToastService } from '@/utils/feedback/toast/NeonToastService';
import { NeonAlertPlacement } from '@/model/feedback/alert/NeonAlertPlacement';
import { NeonVerticalPosition } from '@/model/common/position/NeonVerticalPosition';
import NeonDialogContainer from '@/components/feedback/alert/container/NeonDialogContainer.vue';
import { NeonDialogService } from '@/utils/feedback/dialog/NeonDialogService';
import type { NeonDialogMessage } from '@/model/feedback/dialog/NeonDialogMessage';

/**
 * NeonAlert is a component for presenting temporary notifications to the user. Place the component once inside your app
 * and use <strong>NeonAlertService</strong> to send events to the component.
 */
export default defineComponent({
  name: 'NeonAlert',
  components: {
    NeonAlertContainer,
    NeonToastContainer,
    NeonDialogContainer,
  },
  props: {
    /**
     * Whether alert messages are dismissible by clicking on them. This can also be set per alert message.
     */
    dismissible: { type: Boolean, default: true },
    /**
     * Duration to display messages before removing them. This can also be set per alert message. Set the duration to 0 to
     * disable the duration timer, NOTE: this requires the user to dismiss the alert by clicking on it.
     */
    duration: { type: Number, default: 2500 },
  },
  setup(props) {
    // alerts
    const topLeft = ref<NeonAlertModel[]>([]);
    const topRight = ref<NeonAlertModel[]>([]);
    const bottomLeft = ref<NeonAlertModel[]>([]);
    const bottomRight = ref<NeonAlertModel[]>([]);
    // toasts
    const top = ref<NeonToastModel[]>([]);
    const bottom = ref<NeonToastModel[]>([]);

    // dialogs
    const dialog = ref<NeonDialogMessage>({
      question: '',
      title: '',
      open: false,
    });

    const internalId = ref(1);

    const removeAlert = (message: NeonAlertModel) => {
      switch (message.placement || NeonAlertPlacement.TopRight) {
        case NeonAlertPlacement.TopLeft:
          topLeft.value = topLeft.value.filter((m) => m.id !== message.id);
          break;
        case NeonAlertPlacement.TopRight:
          topRight.value = topRight.value.filter((m) => m.id !== message.id);
          break;
        case NeonAlertPlacement.BottomLeft:
          bottomLeft.value = bottomLeft.value.filter((m) => m.id !== message.id);
          break;
        case NeonAlertPlacement.BottomRight:
          bottomRight.value = bottomRight.value.filter((m) => m.id !== message.id);
          break;
      }
    };

    const enqueueAlert = (level: NeonAlertLevel, alert: NeonAlertMessage) => {
      const id = internalId.value;
      internalId.value = internalId.value + 1;
      const message: NeonAlertModel = {
        dismissible: props.dismissible,
        ...alert,
        level,
        id,
      };

      switch (alert.placement || NeonAlertPlacement.TopRight) {
        case NeonAlertPlacement.TopLeft:
          topLeft.value.unshift(message);
          break;
        case NeonAlertPlacement.TopRight:
          topRight.value.unshift(message);
          break;
        case NeonAlertPlacement.BottomLeft:
          bottomLeft.value.push(message);
          break;
        case NeonAlertPlacement.BottomRight:
          bottomRight.value.push(message);
          break;
      }

      const duration = alert.duration === undefined ? props.duration : alert.duration;
      if (duration > 0 && !alert.primaryAction) {
        setTimeout(() => {
          removeAlert(message);
        }, duration);
      }
    };

    const removeToast = (message: NeonToastModel) => {
      switch (message.placement || NeonVerticalPosition.Top) {
        case NeonVerticalPosition.Top:
          top.value = top.value.filter((m) => m.id !== message.id);
          break;
        case NeonVerticalPosition.Bottom:
          bottom.value = bottom.value.filter((m) => m.id !== message.id);
          break;
      }
    };

    const enqueueToast = (level: NeonAlertLevel, toast: NeonToastMessage) => {
      const id = internalId.value;
      internalId.value = internalId.value + 1;
      const message: NeonToastModel = {
        dismissible: props.dismissible,
        ...toast,
        level,
        id,
      };

      switch (toast.placement || NeonVerticalPosition.Top) {
        case NeonVerticalPosition.Top:
          top.value.unshift(message);
          break;
        case NeonVerticalPosition.Bottom:
          bottom.value.push(message);
          break;
      }

      const duration = toast.duration === undefined ? props.duration : toast.duration;
      if (duration > 0) {
        setTimeout(() => {
          removeToast(message);
        }, duration);
      }
    };

    const onInfoAlert = (alert: NeonAlertMessage) => {
      enqueueAlert(NeonAlertLevel.Info, alert);
    };

    const onSuccessAlert = (alert: NeonAlertMessage) => {
      enqueueAlert(NeonAlertLevel.Success, alert);
    };

    const onWarnAlert = (alert: NeonAlertMessage) => {
      enqueueAlert(NeonAlertLevel.Warn, alert);
    };

    const onErrorAlert = (alert: NeonAlertMessage) => {
      enqueueAlert(NeonAlertLevel.Error, alert);
    };

    const onInfoToast = (toast: NeonToastMessage) => {
      enqueueToast(NeonAlertLevel.Info, toast);
    };

    const onSuccessToast = (toast: NeonToastMessage) => {
      enqueueToast(NeonAlertLevel.Success, toast);
    };

    const onWarnToast = (toast: NeonToastMessage) => {
      enqueueToast(NeonAlertLevel.Warn, toast);
    };

    const onErrorToast = (toast: NeonToastMessage) => {
      enqueueToast(NeonAlertLevel.Error, toast);
    };

    const onRemoveToast = (key: string) => {
      [top.value, bottom.value].forEach((list) => {
        const msgIndex = list.findIndex((m) => m.key === key);
        if (msgIndex >= 0) {
          list.splice(msgIndex, 1);
        }
      });
    };

    const onRemoveAlert = (key: string) => {
      [topRight.value, bottomRight.value, topLeft.value, bottomLeft.value].forEach((list) => {
        const msgIndex = list.findIndex((m) => m.key === key);
        if (msgIndex >= 0) {
          list.splice(msgIndex, 1);
        }
      });
    };

    const onShowDialog = (message: NeonDialogMessage) => {
      dialog.value = {
        ...message,
        open: true,
      };
    };

    onMounted(() => {
      // alerts
      NeonEventBus.on(NeonAlertService.generateEventKey(NeonAlertLevel.Info), onInfoAlert);
      NeonEventBus.on(NeonAlertService.generateEventKey(NeonAlertLevel.Success), onSuccessAlert);
      NeonEventBus.on(NeonAlertService.generateEventKey(NeonAlertLevel.Warn), onWarnAlert);
      NeonEventBus.on(NeonAlertService.generateEventKey(NeonAlertLevel.Error), onErrorAlert);
      NeonEventBus.on(NeonAlertService.removeEventKey, onRemoveAlert);
      // toast
      NeonEventBus.on(NeonToastService.generateEventKey(NeonAlertLevel.Info), onInfoToast);
      NeonEventBus.on(NeonToastService.generateEventKey(NeonAlertLevel.Success), onSuccessToast);
      NeonEventBus.on(NeonToastService.generateEventKey(NeonAlertLevel.Warn), onWarnToast);
      NeonEventBus.on(NeonToastService.generateEventKey(NeonAlertLevel.Error), onErrorToast);
      NeonEventBus.on(NeonToastService.removeEventKey, onRemoveToast);
      // dialog
      NeonEventBus.on(NeonDialogService.generateEventKey(), onShowDialog);
    });

    onUnmounted(() => {
      // alerts
      NeonEventBus.off(NeonAlertService.generateEventKey(NeonAlertLevel.Info), onInfoAlert);
      NeonEventBus.off(NeonAlertService.generateEventKey(NeonAlertLevel.Success), onSuccessAlert);
      NeonEventBus.off(NeonAlertService.generateEventKey(NeonAlertLevel.Warn), onWarnAlert);
      NeonEventBus.off(NeonAlertService.generateEventKey(NeonAlertLevel.Error), onErrorAlert);
      NeonEventBus.off(NeonAlertService.removeEventKey, onRemoveAlert);
      // toast
      NeonEventBus.off(NeonToastService.generateEventKey(NeonAlertLevel.Info), onInfoToast);
      NeonEventBus.off(NeonToastService.generateEventKey(NeonAlertLevel.Success), onSuccessToast);
      NeonEventBus.off(NeonToastService.generateEventKey(NeonAlertLevel.Warn), onWarnToast);
      NeonEventBus.off(NeonToastService.generateEventKey(NeonAlertLevel.Error), onErrorToast);
      NeonEventBus.off(NeonToastService.removeEventKey, onRemoveToast);
      // dialog
      NeonEventBus.off(NeonDialogService.generateEventKey(), onShowDialog);
    });

    return {
      topLeft,
      topRight,
      bottomLeft,
      bottomRight,
      top,
      bottom,
      dialog,
    };
  },
});
