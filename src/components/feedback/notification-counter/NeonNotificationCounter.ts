import { defineComponent } from 'vue';
import { NeonNotificationCounterColor } from '@/model/feedback/notification-counter/NeonNotificationCounterColor';

/**
 * A component for displaying notification counts to the user.
 */
export default defineComponent({
  name: 'NeonNotificationCounter',
  props: {
    /**
     * Whether the notification is active
     */
    active: { type: Boolean, default: false },
    /**
     * The notification color
     */
    color: { type: String as () => NeonNotificationCounterColor, default: NeonNotificationCounterColor.Error },
    /**
     * The count of notifications to display, if greater than 9 <em>9+</em> is displayed
     */
    count: { type: Number, default: null },
  },
});
