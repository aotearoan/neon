import { fireEvent, render } from '@testing-library/vue';
import NeonCardList from './NeonCardList.vue';
import { type CardListModel, CardListModelFixture } from '@/fixtures/CardListModelFixture';
import { router } from '@/../test/unit/test-router';
import { NeonFunctionalColor } from '@/model/common/color/NeonFunctionalColor';
import { PaginationFixture, PaginationFixtureNoUrl } from '@/fixtures/PaginationFixture';
import { LoadOnDemandWithLabelsFixture } from '@/fixtures/LoadOnDemandFixture';
import type { NeonCardListModel } from '@/model/layout/card-list/NeonCardListModel';
import { NeonCardListStyle } from '@/model/layout/card-list/NeonCardListStyle';
import { beforeEach, describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';

describe('NeonCardList', () => {
  let modelWithLinks: NeonCardListModel<CardListModel>[];
  let modelNoLinks: NeonCardListModel<CardListModel>[];
  let modelSelectable: NeonCardListModel<CardListModel>[];

  beforeEach(() => {
    modelWithLinks = CardListModelFixture(5, 'http://getskeleton.com', 0);
    modelNoLinks = CardListModelFixture(5, undefined, 0);
    modelSelectable = CardListModelFixture(5, undefined, 0, true);
  });

  it('renders filters slot contents', () => {
    // given
    const { html } = render(NeonCardList, {
      props: {
        items: modelWithLinks,
      },
      slots: { filters: '<p>test</p>' },
      global: { plugins: [router] },
    });
    // when / then
    expect(html()).toMatch('<p>test</p>');
  });

  it('renders header slot contents', () => {
    // given
    const { html } = render(NeonCardList, {
      props: {
        items: modelWithLinks,
        loadOnDemand: { total: modelWithLinks.length },
      },
      slots: { header: '<p>test</p>' },
      global: { plugins: [router] },
    });
    // when / then
    expect(html()).toMatch('<p>test</p>');
  });

  it('renders card slot contents', () => {
    // given
    const { html } = render(NeonCardList, {
      props: {
        items: modelWithLinks,
        loadOnDemand: { total: modelWithLinks.length },
      },
      slots: { card: '<p>test</p>' },
      global: { plugins: [router] },
    });
    // when / then
    expect(html()).toMatch('<p>test</p>');
  });

  it('renders default card list style', () => {
    // given
    const { container } = render(NeonCardList, {
      props: {
        items: modelWithLinks,
        loadOnDemand: { total: modelWithLinks.length },
      },
      global: { plugins: [router] },
    });
    // when / then
    expect(container.querySelector('.neon-card-list--list')).toBeDefined();
  });

  it('renders grid card list style', () => {
    // given
    const { container } = render(NeonCardList, {
      props: {
        items: modelWithLinks,
        loadOnDemand: { total: modelWithLinks.length },
        listStyle: NeonCardListStyle.Grid,
      },
      global: { plugins: [router] },
    });
    // when / then
    expect(container.querySelector('.neon-card-list--grid')).toBeDefined();
  });

  it('renders tree layout with parent and children cards', () => {
    const modelWithChildren: NeonCardListModel<
      CardListModel & {
        children?: NeonCardListModel<CardListModel>[];
      }
    >[] = [
      {
        model: {
          ...CardListModelFixture(1)[0].model,
          id: 'parent-1',
          children: [
            { model: { ...CardListModelFixture(1)[0].model, id: 'child-1' } },
            { model: { ...CardListModelFixture(1)[0].model, id: 'child-2' } },
          ],
        },
      },
    ];

    const { html } = render(NeonCardList, {
      props: {
        items: modelWithChildren,
        listStyle: NeonCardListStyle.Tree,
      },
      slots: {
        'tree-card': `<div data-testid="tree-card">Tree Card: {{ model.id }}</div>`,
      },
      global: { plugins: [router] },
    });

    expect(html()).toContain('Tree Card: parent-1');
    expect(html()).toContain('Tree Card: child-1');
    expect(html()).toContain('Tree Card: child-2');
  });

  it('renders tree layout with parent card and no children', () => {
    const modelWithoutChildren: NeonCardListModel<CardListModel>[] = [
      {
        model: {
          ...CardListModelFixture(1)[0].model,
          id: 'parent-no-children',
          children: [],
        },
      },
    ];

    const { html } = render(NeonCardList, {
      props: {
        items: modelWithoutChildren,
        listStyle: NeonCardListStyle.Tree,
      },
      slots: {
        'tree-card': `<div data-testid="tree-card">Tree Card: {{ model.id }}</div>`,
      },
      global: { plugins: [router] },
    });

    expect(html()).toContain('Tree Card: parent-no-children');
  });

  it('emits show-more event in tree layout', async () => {
    const modelWithChildren: NeonCardListModel<CardListModel>[] = [
      {
        model: {
          id: 'parent-1',
          children: [],
        },
        hasMoreChildren: true,
      },
    ];

    const { getByText, emitted } = render(NeonCardList, {
      props: {
        items: modelWithChildren,
        listStyle: NeonCardListStyle.Tree,
      },
      slots: {
        'tree-card': `<div>Tree Card</div>`,
      },
      global: { plugins: [router] },
    });

    const btn = getByText('Load more');
    await fireEvent.click(btn);
    expect(emitted()['show-more']).toEqual([['parent-1']]);
  });

  it('renders correct label and state for show-more button in tree layout', () => {
    const modelWithMoreChildren: NeonCardListModel<CardListModel>[] = [
      {
        model: {
          id: 'parent-1',
          children: [],
        },
        hasMoreChildren: true,
      },
    ];

    const { getByRole } = render(NeonCardList, {
      props: {
        items: modelWithMoreChildren,
        listStyle: NeonCardListStyle.Tree,
        loading: true,
      },
      slots: {
        'tree-card': `<div>Tree Card</div>`,
      },
      global: { plugins: [router] },
    });

    const button = getByRole('button', { name: 'Load more' });
    expect(button).toBeTruthy();
    expect(button.classList.contains('neon-button--state-loading')).toBe(true);
  });

  it('renders fallback card when not clickable or selectable', () => {
    const model = CardListModelFixture(1, undefined, 0);
    const { container } = render(NeonCardList, {
      props: {
        items: model,
      },
      slots: {
        card: '<p>Basic Card</p>',
      },
      global: { plugins: [router] },
    });

    expect(container.querySelector('.neon-card-list__card')).toBeTruthy();
  });

  it('renders selectable cards', () => {
    // given
    const { html } = render(NeonCardList, {
      props: {
        items: modelSelectable,
        selectable: true,
      },
      slots: { card: '<p>test</p>' },
      global: { plugins: [router] },
    });
    // when / then
    expect(html()).toMatchSnapshot();
  });

  it('renders single selectable cards', () => {
    // given
    const { html } = render(NeonCardList, {
      props: {
        items: modelSelectable,
        selectable: true,
        multiple: false,
      },
      slots: { card: '<p>test</p>' },
      global: { plugins: [router] },
    });
    // when / then
    expect(html()).toMatchSnapshot();
  });

  it('renders sortable cards', () => {
    // given
    const { html } = render(NeonCardList, {
      props: {
        items: modelSelectable,
        sortable: true,
      },
      slots: { card: '<p>test</p>' },
      global: { plugins: [router] },
    });
    // when / then
    expect(html()).toMatchSnapshot();
  });

  it('renders loading state', () => {
    // given
    const { container } = render(NeonCardList, {
      props: {
        items: modelSelectable,
        loading: true,
      },
      global: { plugins: [router] },
    });
    // when / then
    expect(container.querySelector('.neon-splash-loader')).toBeDefined();
  });

  it('emits toggle-selection event when card is clicked', async () => {
    // given
    const { container, emitted } = render(NeonCardList, {
      props: {
        items: modelSelectable,
        selectable: true,
      },
      slots: { card: '<p>test</p>' },
      global: { plugins: [router] },
    });
    // when
    await fireEvent.click(container.querySelectorAll('.neon-selectable-card')[0] as HTMLDivElement);
    // then
    expect(emitted()['toggle-selected'][0]).toEqual([modelSelectable[0].model.id, !modelSelectable[0].selected]);
  });

  it('emits toggle-selection event when card is clicked, single select mode', async () => {
    // given
    const { container, emitted } = render(NeonCardList, {
      props: {
        items: modelSelectable,
        selectable: true,
        multiple: false,
      },
      slots: { card: '<p>test</p>' },
      global: { plugins: [router] },
    });
    // when
    const inputs = container.querySelectorAll<HTMLInputElement>('.neon-toggle__input');
    await fireEvent.click(inputs[1]);

    // then
    expect(emitted()['toggle-selected'][0]).toEqual([modelSelectable[1].model.id, true]);
  });

  it('renders default labels', () => {
    // given
    const { html } = render(NeonCardList, {
      props: {
        items: modelWithLinks,
        loadOnDemand: { total: modelWithLinks.length },
      },
      slots: { card: '<p>test</p>' },
      global: { plugins: [router] },
    });
    // when / then
    const result = html();
    expect(result).toMatch(`Showing ${modelWithLinks.length} of ${modelWithLinks.length}`);
  });

  it('renders default show more label', () => {
    // given
    const { getByText } = render(NeonCardList, {
      props: {
        items: modelWithLinks,
        loadOnDemand: { total: modelWithLinks.length + 1 },
      },
      slots: { card: '<p>test</p>' },
      global: { plugins: [router] },
    });
    // when / then
    getByText('Load more');
  });

  it('renders label overrides', () => {
    // given
    const loadOnDemand = LoadOnDemandWithLabelsFixture(modelWithLinks.length);
    const { html } = render(NeonCardList, {
      props: {
        items: modelWithLinks,
        loadOnDemand,
      },
      slots: { card: '<p>test</p>' },
      global: { plugins: [router] },
    });
    // when / then
    expect(html()).toMatch(`Zeigt ${modelWithLinks.length} von ${modelWithLinks.length}`);
  });

  it('renders showMoreLabel override', () => {
    // given
    const loadOnDemand = LoadOnDemandWithLabelsFixture(modelWithLinks.length + 1);
    const { getByText } = render(NeonCardList, {
      props: {
        items: modelWithLinks,
        loadOnDemand,
      },
      slots: { card: '<p>test</p>' },
      global: { plugins: [router] },
    });
    // when / then
    expect(loadOnDemand.showMoreLabel).toBeDefined();
    if (loadOnDemand.showMoreLabel) {
      getByText(loadOnDemand.showMoreLabel);
    }
  });

  it('resultCountLabel is undefined', () => {
    // given
    const { container } = render(NeonCardList, {
      props: {
        items: modelWithLinks,
      },
      slots: { card: '<p>test</p>' },
      global: { plugins: [router] },
    });
    // when / then
    expect(container.querySelector('.neon-card-list__show-more')).toBeNull();
  });

  it('renders disabled card', () => {
    // given
    const { container } = render(NeonCardList, {
      props: {
        items: modelNoLinks,
      },
      slots: { card: '<p>test</p>' },
      global: { plugins: [router] },
    });
    // when / then
    expect(container.querySelectorAll('.neon-card-list__card--disabled').length).toEqual(1);
  });

  it('renders with pagination & color', () => {
    // given
    const { container } = render(NeonCardList, {
      props: {
        items: modelWithLinks,
        pagination: PaginationFixture(modelWithLinks.length),
        color: NeonFunctionalColor.Info,
      },
      slots: { card: '<p>test</p>' },
      global: { plugins: [router] },
    });
    // when / then
    expect(container.querySelectorAll('.neon-card-list__link--info').length).toEqual(modelWithLinks.length - 1);
    expect(container.querySelector('.neon-pagination')).toBeDefined();
    expect(container.querySelector('.neon-pagination--info')).toBeDefined();
  });

  it('determine page range to display', async () => {
    // given
    const items = CardListModelFixture(10, 'http://getskeleton.com', 0);
    const { container } = render(NeonCardList, {
      props: {
        items,
        pagination: PaginationFixtureNoUrl(items.length, 5, 1),
      },
      slots: { card: '<p>test</p>' },
      global: { plugins: [router] },
    });

    expect(container.querySelector('.neon-pagination__link--selected')?.textContent).toBe('5');
  });

  it('determine page range to display "else"', async () => {
    // given
    const items = CardListModelFixture(10, 'http://getskeleton.com', 0);
    const { container } = render(NeonCardList, {
      props: {
        items,
        pagination: PaginationFixtureNoUrl(items.length, 6, 1),
      },
      slots: { card: '<p>test</p>' },
      global: { plugins: [router] },
    });
    expect(container.querySelector('.neon-pagination__link--selected')?.textContent).toBe('6');
  });

  it('emits page change events', async () => {
    // given
    const items = CardListModelFixture(50, 'http://getskeleton.com', 0);
    const { emitted, getByText } = render(NeonCardList, {
      props: {
        items,
        pagination: PaginationFixtureNoUrl(items.length),
      },
      slots: { card: '<p>test</p>' },
      global: { plugins: [router] },
    });
    // when / then
    await fireEvent.click(getByText(2));
    expect(emitted()['page-change']).toEqual([[2]]);
  });

  it('emits show more event', async () => {
    // given
    const { container, emitted } = render(NeonCardList, {
      props: {
        items: modelNoLinks,
        loadOnDemand: { total: modelNoLinks.length + 1 },
      },
      slots: { card: '<p>test</p>' },
      global: { plugins: [router] },
    });
    // when
    await fireEvent.click(container.querySelector('.neon-card-list__show-more')!);
    // then
    expect(emitted()['show-more'].length).toEqual(1);
  });

  it('sets dragIndex when onDrag is called', async () => {
    const items = [
      { model: { id: '1' }, href: '/', selected: false },
      { model: { id: '2' }, href: '/', selected: false },
    ];
    const wrapper = mount(NeonCardList, {
      props: { items },
      global: { plugins: [router] },
    });

    await router.isReady();

    wrapper.vm.onDrag(1);

    expect(wrapper.vm.dragIndex).toBe(1);
  });

  it('emits sort with correct parameters when onDrop is called', async () => {
    const items = [
      { model: { id: '1' }, href: '/', selected: false },
      { model: { id: '2' }, href: '/', selected: false },
    ];
    const wrapper = mount(NeonCardList, {
      props: { items },
      global: { plugins: [router] },
    });

    await router.isReady();

    wrapper.vm.onDrop(0, 1);

    expect(wrapper.emitted('sort')).toBeTruthy();
    const sortEvent = wrapper.emitted('sort')?.[0];
    expect(sortEvent).toHaveLength(3);
    expect(sortEvent?.[1]).toBe(0);
    expect(sortEvent?.[2]).toBe(1);
  });
});
