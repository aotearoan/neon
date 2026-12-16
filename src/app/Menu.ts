import { SupportingClassesDocs } from '@/app/SupportingClassesDocs';

export interface SubComponent {
  path: string;
  name: string;
}

export interface MenuModel {
  anchors?: string[];
  path: string;
  page?: string;
  keywords?: string;
  name?: string;
  component?: string;
  subComponents?: SubComponent[];
  children?: MenuModel[];
}

export interface MenuGroup {
  group: string;
  children: MenuModel[];
}

export class Menu {
  public static menu(): MenuGroup[] {
    const menu: MenuGroup[] = [
      {
        group: 'Basics',
        children: [
          {
            path: 'for-developers',
            name: 'For Developers',
            children: [
              {
                path: 'getting-started',
                page: 'GettingStarted',
                name: 'Getting Started',
                keywords: 'installation sass css scss instructions yarn npm',
                anchors: ['Installation', 'Typescript', 'SASS', 'HTML'],
              },
              {
                path: 'add-a-component',
                page: 'AddingAComponent',
                name: 'Adding Components',
                keywords: 'add new component',
              },
              {
                path: 'accessibility',
                page: 'Accessibility',
              },
              {
                path: 'i18n',
                page: 'I18n',
                name: 'i18n',
                keywords:
                  'internationalization internationalisation languages translations translationresult multilanguage multi-language number date format',
                anchors: ['Text Strings', 'Dates & Numbers'],
              },
              {
                path: 'css-variables',
                page: 'CssVariables',
                name: 'CSS Variables',
                keywords: 'sass scss styles theming themes',
              },
              {
                path: 'technical-requirements',
                page: 'TechnicalRequirements',
                name: 'Technical Requirements',
                keywords: 'vue stack internet explorer chrome safari firefox',
                anchors: ['Browser Support', 'Framework Support'],
              },
            ],
          },
          {
            path: 'design',
            name: 'Design',
            children: [
              {
                path: 'color',
                page: 'Color',
                anchors: ['Introduction', 'Brand palettes', 'Functional palettes', 'Neutral palettes', 'Color classes'],
              },
              {
                path: 'palette-creator',
                page: 'PaletteCreator',
                name: 'Palette Creator',
                keywords: 'color colour palette generator creator rgb css variables',
              },
              {
                path: 'icons',
                page: 'Icons',
              },
              {
                path: 'kitchen-sink',
                page: 'KitchenSink',
                name: 'Kitchen Sink',
                keywords: 'showcase palettes',
              },
              {
                path: 'layout',
                page: 'Layout',
                anchors: ['Units & Spacing', 'Desktop layout', 'Responsive layout', 'Page content'],
                keywords: 'mobile tablet grid responsiveness',
              },
              {
                path: 'responsiveness',
                page: 'Responsiveness',
                anchors: ['Breakpoints', 'SASS Mixins', 'Typescript', 'Page content'],
                keywords: 'mobile tablet grid layout',
              },
              {
                path: 'theming',
                page: 'Theming',
                keywords: 'style styling customization light',
                anchors: ['Themes', 'Dark mode'],
              },
              {
                path: 'typography',
                page: 'Typography',
                keywords: 'font stack headings text',
                anchors: ['Headings', 'Body Text'],
              },
            ],
          },
        ],
      },
      {
        group: 'Components',
        children: [
          {
            path: 'feedback',
            name: 'Feedback',
            children: [
              {
                path: 'alert',
                page: 'Alert',
                name: 'Alert / Toast / Dialog',
                keywords: 'notifications info error warning success banner',
                component: 'NeonAlert',
                anchors: ['Examples', 'Description', 'API'],
              },
              {
                path: 'banner',
                page: 'Banner',
                keywords: 'notifications info error warning success alert toast',
                component: 'NeonBanner',
                anchors: ['Examples', 'Description', 'API'],
              },
              {
                path: 'dialog',
                page: 'AppDialog',
                name: 'Dialog',
                keywords: 'modal alert',
                component: 'NeonDialog',
              },
              {
                path: 'linear-progress',
                page: 'LinearProgress',
                name: 'Linear Progress',
                keywords: 'bar loading loader percentage',
                component: 'NeonLinearProgress',
              },
              {
                path: 'loading-state-card',
                page: 'LoadingStateCard',
                name: 'Loading State Card',
                keywords: 'loading progress skeleton card list',
                component: 'NeonLoadingStateCard',
              },
              {
                path: 'note',
                page: 'Note',
                component: 'NeonNote',
              },
              {
                path: 'notification-counter',
                page: 'NotificationCounter',
                name: 'Notification Counter',
                keywords: 'badge label alert',
                component: 'NeonNotificationCounter',
              },
              {
                path: 'skeleton-loader',
                page: 'SkeletonLoader',
                name: 'Skeleton Loader',
                keywords: 'spinner loading progress',
                component: 'NeonSkeletonLoader',
              },
              {
                path: 'splash-loader',
                page: 'SplashLoader',
                name: 'Splash Loader',
                keywords: 'spinner loading progress',
                component: 'NeonSplashLoader',
              },
              {
                path: 'tooltip',
                page: 'Tooltip',
                keywords: 'popup popover',
                component: 'NeonTooltip',
              },
            ],
          },
          {
            path: 'layout',
            name: 'Layout',
            children: [
              {
                path: 'basic-layout',
                page: 'BasicLayout',
                name: 'Basic Layout',
                component: 'NeonBasicLayout',
              },
              {
                path: 'card',
                page: 'Card',
                keywords: 'section container',
                component: 'NeonCard',
                subComponents: [
                  {
                    path: 'header',
                    name: 'NeonCardHeader',
                  },
                  {
                    path: 'body',
                    name: 'NeonCardBody',
                  },
                  {
                    path: 'footer',
                    name: 'NeonCardFooter',
                  },
                ],
              },
              {
                path: 'card-list',
                page: 'CardList',
                name: 'Card List',
                keywords: 'list table cards results',
                component: 'NeonCardList',
                subComponents: [
                  {
                    path: 'selectable-card',
                    name: 'NeonSelectableCard',
                  },
                ],
              },
              {
                path: 'drawer',
                page: 'Drawer',
                keywords: 'slide out panel',
                component: 'NeonDrawer',
              },
              {
                path: 'filter-bar',
                page: 'FilterBar',
                name: 'Filter Bar',
                component: 'NeonFilterBar',
              },
              {
                path: 'focus-layout',
                page: 'FocusLayout',
                name: 'Focus Layout',
                component: 'NeonFocusLayout',
              },
              {
                path: 'footer',
                page: 'Footer',
                component: 'NeonFooter',
              },
              {
                path: 'form',
                page: 'Form',
                component: 'NeonForm',
                keywords: 'submit form',
                anchors: ['Examples', 'Description', 'API'],
              },
              {
                path: 'grid',
                page: 'Grid',
                component: 'NeonGrid',
                anchors: ['Examples', 'Description', 'API'],
                subComponents: [
                  {
                    path: 'grid-area',
                    name: 'NeonGridArea',
                  },
                ],
              },
              {
                path: 'inline',
                page: 'Inline',
                keywords: 'layout horizontal',
                component: 'NeonInline',
              },
              {
                path: 'list-layout',
                page: 'ListLayout',
                name: 'List Layout',
                keywords: 'page',
                component: 'NeonListLayout',
              },
              {
                path: 'modal',
                page: 'Modal',
                keywords: 'dialog',
                component: 'NeonModal',
              },
              {
                path: 'page',
                page: 'Page',
                component: 'NeonPage',
              },
              {
                path: 'page-header',
                page: 'PageHeader',
                name: 'Page Header',
                component: 'NeonPageHeader',
              },
              {
                path: 'page-section',
                page: 'PageSection',
                name: 'Page Section',
                component: 'NeonPageSection',
              },
              {
                path: 'side-nav',
                page: 'SideNav',
                name: 'Side Nav',
                component: 'NeonSideNav',
              },
              {
                path: 'stack',
                page: 'Stack',
                keywords: 'layout vertical',
                component: 'NeonStack',
              },
              {
                path: 'sticky-buttons',
                page: 'StickyButtons',
                name: 'Sticky Buttons',
                keywords: 'mobile navigation',
                component: 'NeonStickyButtons',
              },
              {
                path: 'swiper',
                page: 'Swiper',
                component: 'NeonSwiper',
                keywords: 'scroll horizontally swipe overflow',
              },
              {
                path: 'top-nav',
                page: 'TopNav',
                name: 'Top Nav',
                component: 'NeonTopNav',
              },
            ],
          },
          {
            path: 'navigation',
            name: 'Navigation',
            children: [
              {
                path: 'action-menu',
                page: 'ActionMenu',
                name: 'Action Menu',
                component: 'NeonActionMenu',
                keywords: 'filter menu navigation',
              },
              {
                path: 'anchor',
                page: 'Anchor',
                component: 'NeonAnchor',
                keywords: 'link navigation',
              },
              {
                path: 'breadcrumbs',
                page: 'Breadcrumbs',
                component: 'NeonBreadcrumbs',
              },
              {
                path: 'dropdown-menu',
                page: 'DropdownMenu',
                name: 'Dropdown Menu',
                keywords: 'select navigation',
                component: 'NeonDropdownMenu',
              },
              {
                path: 'link',
                page: 'Link',
                component: 'NeonLink',
                keywords: 'link navigation',
              },
              {
                path: 'menu',
                page: 'Menu',
                keywords: 'priority navigation',
                component: 'NeonMenu',
              },
              {
                path: 'mobile-menu',
                page: 'MobileMenu',
                name: 'Mobile Menu',
                keywords: 'mobile menu navigation',
                component: 'NeonMobileMenu',
              },
              {
                path: 'pagination',
                page: 'Pagination',
                keywords: 'page table list',
                component: 'NeonPagination',
              },
              {
                path: 'stepper',
                page: 'Stepper',
                component: 'NeonStepper',
                keywords: 'wizard progress navigation',
              },
              {
                path: 'tree-menu',
                page: 'TreeMenu',
                name: 'Tree Menu',
                component: 'NeonTreeMenu',
                keywords: 'navigation',
              },
            ],
          },
          {
            path: 'presentation',
            name: 'Presentation',
            children: [
              {
                path: 'avatar',
                page: 'Avatar',
                keywords: 'avatar profile picture',
                component: 'NeonAvatar',
              },
              {
                path: 'badge',
                page: 'Badge',
                component: 'NeonBadge',
                keywords: 'avatar profile picture',
              },
              {
                path: 'dropdown',
                page: 'Dropdown',
                keywords: 'popup',
                component: 'NeonDropdown',
              },
              {
                path: 'empty-state',
                page: 'EmptyState',
                name: 'Empty State / Error',
                keywords: 'error no results',
                component: 'NeonEmptyState',
              },
              {
                path: 'expansion-indicator',
                page: 'ExpansionIndicator',
                name: 'Expansion Indicator',
                keywords: 'dropdown select menu',
                component: 'NeonExpansionIndicator',
              },
              {
                path: 'expansion-panel',
                page: 'ExpansionPanel',
                name: 'Expansion Panel',
                keywords: 'expand collapse collapsible accordion',
                component: 'NeonExpansionPanel',
              },
              {
                path: 'header',
                page: 'AppHeader',
                name: 'Header',
                keywords: 'page title section',
                component: 'NeonHeader',
              },
              {
                path: 'icon',
                page: 'Icon',
                name: 'Icons',
                component: 'NeonIcon',
                anchors: ['Examples', 'Description', 'API'],
              },
              {
                path: 'image-carousel',
                page: 'ImageCarousel',
                name: 'Image Carousel',
                component: 'NeonImageCarousel',
                keywords: 'swiper touch scroll',
                anchors: ['Examples', 'API'],
              },
              {
                path: 'image-loader',
                page: 'ImageLoader',
                name: 'Image Loader',
                component: 'NeonImageLoader',
                anchors: ['Examples', 'API'],
              },
              {
                path: 'label',
                page: 'Label',
                component: 'NeonLabel',
              },
              {
                path: 'labelled-content',
                page: 'LabelledContent',
                name: 'Labelled Content',
                component: 'NeonLabelledContent',
              },
              {
                path: 'table',
                page: 'Table',
                anchors: ['Examples'],
              },
              {
                path: 'tabs',
                page: 'Tabs',
                component: 'NeonTabs',
                subComponents: [
                  {
                    path: 'tab',
                    name: 'NeonTab',
                  },
                ],
              },
            ],
          },
          {
            path: 'user-input',
            name: 'User Input',
            children: [
              {
                path: 'button',
                page: 'Button',
                component: 'NeonButton',
              },
              {
                path: 'chip',
                page: 'Chip',
                keywords: 'tags tagging label filter clickable remove removable chips',
                component: 'NeonChip',
              },
              {
                path: 'chip-input',
                page: 'ChipInput',
                name: 'Chip Input',
                keywords: 'input multi-value chips tags validation delimiter separated',
                component: 'NeonChipInput',
              },
              {
                path: 'color',
                page: 'Color',
                keywords: 'colour picker',
                component: 'NeonColor',
              },
              {
                path: 'date-picker',
                page: 'DatePicker',
                name: 'Date Picker',
                keywords: 'date time picker calendar locale',
                component: 'NeonDatePicker',
              },
              {
                path: 'drop-zone',
                page: 'DropZone',
                name: 'Drop Zone',
                keywords: 'drag upload file input',
                component: 'NeonDropZone',
              },
              {
                path: 'field',
                page: 'Field',
                keywords: 'label field input optional mandatory message error',
                component: 'NeonField',
              },
              {
                path: 'field-group',
                page: 'FieldGroup',
                name: 'Field Group',
                keywords: 'input indicator combi button dropdown',
                component: 'NeonFieldGroup',
              },
              {
                path: 'file',
                page: 'File',
                keywords: 'input multiple',
                component: 'NeonFile',
              },
              {
                path: 'filter',
                page: 'Filter',
                component: 'NeonFilter',
                keywords: 'select dropdown list',
              },
              {
                path: 'filter-list',
                page: 'FilterList',
                name: 'Filter List',
                component: 'NeonFilterList',
                keywords: 'select dropdown filter multiple',
              },
              {
                path: 'input',
                page: 'Input',
                name: 'Input / Textarea',
                component: 'NeonInput',
              },
              {
                path: 'input-indicator',
                page: 'InputIndicator',
                name: 'Input Indicators',
                component: 'NeonInputIndicator',
                keywords: 'label',
              },
              {
                path: 'list',
                page: 'List',
                component: 'NeonList',
                keywords: 'chips',
              },
              {
                path: 'number',
                page: 'Number',
                keywords: 'input',
                component: 'NeonNumber',
              },
              {
                path: 'password',
                page: 'Password',
                keywords: 'input',
                component: 'NeonPassword',
              },
              {
                path: 'range-slider',
                page: 'RangeSlider',
                name: 'Range Slider',
                keywords: 'number',
                component: 'NeonRangeSlider',
              },
              {
                path: 'search',
                page: 'AppSearch',
                keywords: 'select autocomplete',
                component: 'NeonSearch',
              },
              {
                path: 'search-filter',
                page: 'SearchFilter',
                name: 'Search Filter',
                component: 'NeonSearchFilter',
                keywords: 'search dropdown list filter',
              },
              {
                path: 'select',
                page: 'Select',
                keywords: 'dropdown',
                component: 'NeonSelect',
              },
              {
                path: 'slider',
                page: 'Slider',
                keywords: 'range number',
                component: 'NeonSlider',
              },
              {
                path: 'switch',
                page: 'SwitchExample',
                name: 'Switch / Checkbox',
                component: 'NeonSwitch',
              },
              {
                path: 'toggle',
                page: 'Toggle',
                name: 'Toggle / Radio Buttons',
                component: 'NeonToggle',
              },
              {
                path: 'toggle-chip',
                page: 'ToggleChip',
                name: 'Toggle Chip',
                component: 'NeonToggleChip',
              },
            ],
          },
        ],
      },
      {
        group: 'Model',
        children: SupportingClassesDocs.modelMenu(),
      },
      {
        group: 'Utilities',
        children: SupportingClassesDocs.utilMenu(),
      },
    ];

    // inject tabs as fragments for component pages
    menu.forEach((menuGroup) => {
      if (menuGroup.group === 'Components' && menuGroup.children) {
        menuGroup.children.forEach((section) => {
          if (section.children) {
            section.children.forEach((page) => {
              if (!page.anchors) {
                page.anchors = ['Examples', 'API'];
              }
            });
          }
        });
      }
    });

    return menu;
  }

  public static getComponentConfig(componentName: string): MenuModel | null {
    function findComponent(item: MenuModel, parentPath = ''): MenuModel | null {
      const path = `${parentPath ? parentPath + '/' : ''}${item.path}`;
      if (item.component === componentName) {
        return { ...item, path };
      } else if (item.children) {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const [head, ...tail] = item.children
          .map((child) => findComponent(child, path))
          .filter((child) => child !== null);
        return head || null;
      }
      return null;
    }

    const [head, ..._tail] = Menu.menu().flatMap((group) =>
      group.children.flatMap((item) => findComponent(item)).filter((item) => item !== null),
    );
    return head;
  }
}
