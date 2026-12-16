import { computed, defineComponent, ref, watch } from 'vue';
import NeonButton from '@/components/user-input/button/NeonButton.vue';
import NeonInline from '@/components/layout/inline/NeonInline.vue';
import NeonStack from '@/components/layout/stack/NeonStack.vue';
import NeonLink from '@/components/navigation/link/NeonLink.vue';
import NeonPagination from '@/components/navigation/pagination/NeonPagination.vue';
import { NeonButtonStyle } from '@/model/user-input/button/NeonButtonStyle';
import { NeonSize } from '@/model/common/size/NeonSize';
import { NeonFunctionalColor } from '@/model/common/color/NeonFunctionalColor';
import type { NeonCardListModel } from '@/model/layout/card-list/NeonCardListModel';
import { NeonNumberUtils } from '@/utils/common/number/NeonNumberUtils';
import type { NeonLoadOnDemandModel } from '@/model/layout/card-list/NeonLoadOnDemandModel';
import type { NeonPaginationModel } from '@/model/navigation/pagination/NeonPaginationModel';
import type { NeonIdentifiable } from '@/model/common/entity/NeonIdentifiable';
import type { NeonSelectable } from '@/model/common/entity/NeonSelectable';
import NeonSelectableCard from './selectable-card/NeonSelectableCard.vue';
import NeonSplashLoader from '@/components/feedback/splash-loader/NeonSplashLoader.vue';
import NeonLoadingStateCard from '@/components/feedback/loading-state-card/NeonLoadingStateCard.vue';
import { NeonState } from '@/model/common/state/NeonState';
import { NeonCardListStyle } from '@/model/layout/card-list/NeonCardListStyle';
import { moveItem } from '@/utils/common/array/NeonArrayUtils';
import NeonDraggableCard from '@/components/layout/card-list/draggable-card/NeonDraggableCard.vue';
import NeonSkeletonLoader from '@/components/feedback/skeleton-loader/NeonSkeletonLoader.vue';
import NeonToggle from '@/components/user-input/toggle/NeonToggle.vue';
import type { NeonToggleModel } from '@/model/user-input/toggle/NeonToggleModel';

type NeonCardListItem = NeonCardListModel<
  (NeonIdentifiable | (NeonIdentifiable & NeonSelectable)) & {
    children?: NeonCardListModel<NeonIdentifiable | (NeonIdentifiable & NeonSelectable)>[];
  }
>[];

/**
 * TODO: consider refactoring since it's no longer just a layout component when selectable.
 * Represent lists of objects as cards. This is intended to be a more responsive replacement for tables. This component
 * will display a list of items as cards with a count (Showing x of y) and a <em>Load more</em> button to load more results.
 * There is also a slot for adding filtering or other content above the list. A slot is provided with card model & index
 * parameters for customising how to display the model for each card.
 */
export default defineComponent({
  name: 'NeonCardList',
  components: {
    NeonSelectableCard,
    NeonPagination,
    NeonButton,
    NeonInline,
    NeonLink,
    NeonDraggableCard,
    NeonLoadingStateCard,
    NeonSplashLoader,
    NeonSkeletonLoader,
    NeonToggle,
  },
  props: {
    /**
     * Items to display as cards. Each item should be a NeonCardListModel.
     */
    items: {
      type: Array as () => NeonCardListItem[],
      required: true,
    },
    /**
     * * Specify a selection, hover & pagination accent color for the cards.
     */
    color: { type: String as () => NeonFunctionalColor, default: null },
    /**
     * Specify the card list layout, either a 'List' of cards with 100% width or a responsive 'Grid' of cards.
     */
    listStyle: { type: String as () => NeonCardListStyle, default: () => NeonCardListStyle.List },
    /**
     * Make cards sortable, i.e. draggable. This will add a drag handle to the card, and when there is a change in the
     * sort order, this triggers a 'sort' event with the new order.
     *
     * NOTE: Sorting is modal, i.e. if cards are sortable then the cards cannot act as links at the same time. Use a
     * toggle switch to enable/disable sorting.
     */
    sortable: { type: Boolean, default: false },
    /**
     * Make cards selectable.
     */
    selectable: { type: Boolean, default: false },
    /**
     * Support selecting multiple cards.
     */
    multiple: { type: Boolean, default: true },
    /**
     * Model for configuring the on-demand loading layout.
     */
    loadOnDemand: { type: Object as () => NeonLoadOnDemandModel },
    /**
     * Model for configuring pagination, either pagination or loadOnDemand should be provided.
     */
    pagination: { type: Object as () => NeonPaginationModel },
    /**
     * Show loading state when loading new items.
     */
    loading: { type: Boolean },
  },
  emits: [
    /**
     * Emitted when pagination is enabled and the user clicks on a page link (useful for paginated lists which are not
     * the main focus of the page, i.e. should not be deep linked).
     *
     * @type {number} The new page number.
     */
    'page-change',
    /**
     * Emitted when the 'Load more' button is clicked in "on demand" mode.
     * @type {void}
     */
    'show-more',
    /**
     * Emitted when in selectable mode and the selected state of a card is toggled.
     * @type {string, boolean} - the id of the card which is toggled & the new selected state.
     */
    'toggle-selected',
    /**
     * Emitted when the sort order of cards changes.
     * @type {Array<NeonCardListModel<T>>} - the new order of the items.
     * @type {number} - the original index of the moved item.
     * @type {number} - the new index of the moved item.
     */
    'sort',
  ],
  setup(props, { emit, slots }) {
    const cards = ref<HTMLDivElement | undefined>(undefined);
    const dragIndex = ref<number | undefined>(undefined);

    const getSortableComponent = (isLink?: boolean) => (props.sortable && !isLink ? NeonStack : NeonLink);

    const resultCountLabel = computed(() => {
      if (!props.pagination && props.loadOnDemand) {
        const template = props.loadOnDemand.resultCountLabel ?? 'Showing {count} of {total}';
        return template
          .replace('{count}', NeonNumberUtils.formatNumber(props.items.length))
          .replace('{total}', NeonNumberUtils.formatNumber(props.loadOnDemand.total));
      }

      return undefined;
    });

    const singleSelectModel = computed<Array<NeonToggleModel>>(() => {
      if (props.selectable && !props.multiple) {
        return props.items.map((item) => ({
          key: (item as unknown as NeonCardListModel<NeonIdentifiable>)?.model.id,
          label: '',
          disabled: (item as unknown as NeonCardListModel<NeonIdentifiable>).disabled,
        }));
      }

      return [];
    });

    const singleSelectValue = computed<string>(() => {
      if (props.selectable && !props.multiple) {
        const selected = props.items.find((item) => (item as unknown as NeonSelectable).selected);
        return (selected as unknown as NeonCardListModel<NeonIdentifiable>)?.model.id || '';
      }

      return '';
    });

    const toggleSingleSelect = (id: string) => {
      emit('toggle-selected', id, true);
    };

    const showMoreLabel = computed(() => {
      if (!props.pagination && props.loadOnDemand) {
        return props.loadOnDemand.showMoreLabel ?? 'Load more';
      }

      return undefined;
    });

    const total = computed(() => props.loadOnDemand?.total ?? props.pagination?.total ?? 0);
    const isTreeList = computed(() => props.listStyle === NeonCardListStyle.Tree);

    const onPageChange = (newPage: number) => {
      if (cards.value?.scrollTo) {
        cards.value.scrollTo({
          top: 0,
          left: 0,
          behavior: 'instant' as ScrollBehavior,
        });
      }

      emit('page-change', newPage);
    };

    const onDrag = (index?: number) => {
      dragIndex.value = index;
    };

    const onDrop = (startIndex: number, endIndex: number) => {
      emit('sort', moveItem(props.items, startIndex, endIndex), startIndex, endIndex);
    };

    watch(
      () => props.items,
      () => {
        dragIndex.value = undefined;
      },
    );

    return {
      emit,
      n: NeonNumberUtils.formatNumber,
      NeonButtonStyle,
      NeonFunctionalColor,
      NeonSize,
      showMoreLabel,
      resultCountLabel,
      total,
      slots,
      cards,
      onPageChange,
      NeonState,
      onDrag,
      onDrop,
      dragIndex,
      isTreeList,
      getSortableComponent,
      singleSelectValue,
      singleSelectModel,
      toggleSingleSelect,
    };
  },
});
