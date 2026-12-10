import { defineComponent } from 'vue';

/**
 * NeonFocusLayout is a component for a focussed page layout with no headers, footers or side navigation and a narrow
 * width to support registration, login forms and other use cases where we want to restrict the user's focus to a single
 * task.
 */
export default defineComponent({
  name: 'NeonFocusLayout',
  props: {
    /** Sticky button support on mobile */
    stickyButtons: { type: Boolean, default: false },
  },
});
