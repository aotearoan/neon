import { defineComponent } from 'vue';
import { NeonNoteColor } from '@/model/feedback/note/NeonNoteColor';
import NeonIcon from '@/components/presentation/icon/NeonIcon.vue';
import NeonButton from '@/components/user-input/button/NeonButton.vue';
import NeonInline from '@/components/layout/inline/NeonInline.vue';
import NeonStack from '@/components/layout/stack/NeonStack.vue';

/**
 * NeonNote is a component for displaying important information to the user, such as - notes, hints or quotes.
 */
export default defineComponent({
  name: 'NeonNote',
  components: {
    NeonButton,
    NeonIcon,
    NeonInline,
    NeonStack,
  },
  props: {
    /**
     * An optional title to be displayed above the note description (aka slot contents).
     */
    title: { type: String },
    /**
     * The color of the note.
     */
    color: { type: String as () => NeonNoteColor, default: NeonNoteColor.Primary },
    /**
     * Whether the note has a close button
     */
    closable: { type: Boolean, default: false },
    /**
     * Note close button aria label.
     */
    ariaLabelCloseNote: { type: String, default: 'Close note' },
  },
  emits: [
    /**
     * emitted when the user clicks the close button on the note
     * @type {void}
     */
    'close-note',
  ],
  setup(props, { emit, slots }) {
    const closeNote = () => {
      emit('close-note');
    };

    return {
      slots,
      closeNote,
    };
  },
});
