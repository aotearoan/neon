<script lang="ts" setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue';
import { Menu, type MenuModel } from './Menu';
import {
  NeonButton,
  NeonButtonColor,
  NeonButtonSize,
  NeonButtonStyle,
  NeonDrawer,
  NeonExpansionPanel,
  NeonFooter,
  NeonGrid,
  NeonGridArea,
  NeonIcon,
  NeonIconColor,
  NeonInput,
  NeonInputType,
  NeonLink,
  NeonMode,
  NeonModeUtils,
  NeonOutlineStyle,
  NeonPage,
  NeonPageAlignment,
  NeonResponsive,
  NeonResponsiveUtils,
  NeonSideNav,
  NeonSize,
  NeonTopNav,
  NeonTreeMenu,
  type NeonTreeMenuItemModel,
  type NeonTreeMenuSectionModel,
  type NeonTreeMenuSubMenuModel,
} from '@/neon';
import { useRoute, useRouter } from 'vue-router';
import { version } from '@/../version';
import { SupportingClassesDocs } from '@/app/SupportingClassesDocs';

export interface AppMenuGroup {
  group: string;
  expanded: boolean;
  children: NeonTreeMenuSectionModel[];
}

export interface AppMenuLinkModel extends NeonTreeMenuItemModel {
  keywords?: string;
}

const router = useRouter();
const route = useRoute();

const modes = Object.values(NeonMode);
const modeIcons = ['light-mode-sunny', 'moon', 'contrast'];
const selectedModeIndex = ref(2);
const indexModel = ref<AppMenuGroup[]>([]);
const indexFilter = ref('');
const menuOpen = ref(false);
const isMobile = ref(false);
const isTablet = ref(false);

const expandAll = computed(() => indexFilter.value.length > 0);

const lowercaseFilter = computed(() => (indexFilter.value || '').toLowerCase());

const filterLink = (item: AppMenuLinkModel): NeonTreeMenuItemModel | undefined => {
  const searchString =
    item.label.toString() +
    (item.keywords ? item.keywords.toString() : '') +
    (item.subMenu ? item.subMenu.map((sm) => sm.label).join(' ') : '');
  return searchString.toLowerCase().includes(lowercaseFilter.value) ? item : undefined;
};

const filterSection = (item: NeonTreeMenuSectionModel): NeonTreeMenuSectionModel | undefined => {
  const children: NeonTreeMenuItemModel[] = [];
  if (item.children) {
    item.children.forEach((child) => {
      const filteredChild = filterLink(child);
      if (filteredChild) {
        children.push(filteredChild);
      }
    });
  }

  return children.length > 0
    ? { ...item, children }
    : item.label.toString().toLowerCase().includes(lowercaseFilter.value)
      ? item
      : undefined;
};

const filteredModel = computed((): AppMenuGroup[] => {
  const groups: AppMenuGroup[] = [];

  if (indexFilter.value && indexFilter.value.length > 0) {
    indexModel.value.forEach((group) => {
      const children: NeonTreeMenuSectionModel[] = [];
      group.children.forEach((item) => {
        const filteredItem = filterSection(item);
        if (filteredItem) {
          children.push(filteredItem);
        }
      });

      if (children.length > 0) {
        const filteredGroup = {
          group: group.group,
          expanded: true,
          children,
        };
        groups.push(filteredGroup);
      }
    });
  } else {
    groups.push(...indexModel.value);
  }

  return groups;
});

const layouts = ref([
  {
    breakpoint: NeonResponsive.All,
    grid: [['section-content']],
  },
]);

const versionString: string = `v${version}`;

const toggleMode = () => {
  selectedModeIndex.value = (selectedModeIndex.value + 1) % modes.length;
  const mode = modes[selectedModeIndex.value];
  localStorage.setItem('mode', mode);
  NeonModeUtils.switchMode(mode);
};

const selectedModeIcon = computed(() => modeIcons[selectedModeIndex.value]);

const handleResize = () => {
  isMobile.value = window.matchMedia(NeonResponsiveUtils.breakpoints[NeonResponsive.MobileLarge]).matches;
  isTablet.value = window.matchMedia(NeonResponsiveUtils.breakpoints[NeonResponsive.Tablet]).matches;
};

const getSubMenu = (child: MenuModel, path: string): NeonTreeMenuSubMenuModel[] => {
  if (child.anchors) {
    return child.anchors.map((anchor) => ({
      label: anchor || '',
      href: `/${path}/${child.path}#${anchor.toLowerCase().replace(/\s+/g, '-')}`,
    }));
  } else if (child.children) {
    return child.children.map((subMenuItem) => ({
      label: subMenuItem.name || '',
      href: `/${path}/${child.path}/${subMenuItem.path}`,
    }));
  }

  return [];
};

onMounted(async () => {
  await SupportingClassesDocs.init();

  const path = localStorage.getItem('path');
  if (path) {
    localStorage.removeItem('path');
    await router.push({ path: path.replace('neon', '') });
  }

  const savedMode = localStorage.getItem('mode') as NeonMode;
  selectedModeIndex.value = modes.indexOf(savedMode ?? NeonMode.System);
  NeonModeUtils.init(savedMode ?? NeonMode.System);
  window.addEventListener('resize', handleResize, { passive: true });
  handleResize();

  indexModel.value = Menu.menu().map((group) => ({
    group: group.group,
    expanded: false,
    children: group.children.map((item) => ({
      label: item.name || item.page || item.path,
      key: item.path,
      children: item.children?.map((child) => ({
        label: child.name || child.page || child.path,
        key: child.path,
        keywords:
          (child.keywords || '') +
          (child.component ? ` ${child.component.toLowerCase()}` : '') +
          (child.subComponents ? '' + child.subComponents.map((sc) => sc.name.toLowerCase()).join(' ') : ''),
        href: group.group !== 'Model' && group.group !== 'Utilities' ? `/${item.path}/${child.path}` : undefined,
        subMenu: getSubMenu(child, item.path),
      })),
    })),
  }));
});

onUnmounted(() => {
  NeonModeUtils.destroy();
  window.removeEventListener('resize', handleResize);
});

watch(
  () => route.path,
  (to: string) => {
    menuOpen.value = false;
    const [_to, key, childKey] = to.split('/');
    indexModel.value
      .filter((group) => group.children.find((section) => section.key === key))
      .forEach((group) => {
        group.expanded = true;
        group.children
          .filter((section) => section.key === key)
          .forEach((section) => {
            section.expanded = true;
          });
        group.children = [
          ...group.children.map((item) => ({
            ...item,
            children: item.children?.map((item) => ({ ...item, expanded: item.key === childKey })),
          })),
        ];
      });
    indexModel.value = [...indexModel.value];
  },
  { immediate: true },
);

watch(
  () => route.hash,
  (to: string) => {
    setTimeout(() => {
      if (to) {
        const el = document.getElementById(to.substring(1));
        if (el) {
          el.scrollIntoView();
        }
      } else {
        window.scrollTo(0, 0);
      }
    }, 250);
  },
  { immediate: false },
);
</script>

<template>
  <div class="neon-app--standard-page">
    <neon-page :page-align="NeonPageAlignment.LEFT">
      <template v-if="isTablet" #top-nav>
        <neon-top-nav class="app-top-nav">
          <span class="logo-wrapper top-nav-logo-wrapper">
            <neon-button
              :button-style="NeonButtonStyle.Text"
              :color="NeonButtonColor.HighContrast"
              :size="isMobile ? NeonButtonSize.Small : NeonButtonSize.Medium"
              :transparent="true"
              aria-label="Open menu"
              icon="menu"
              @click="menuOpen = true"
            />
            <neon-drawer :full-width="true" :open="menuOpen" class="app-side-nav" @close="menuOpen = false">
              <div class="app__drawer-filter">
                <label class="menu-filter" for="menuFilterDrawer">Filter menu</label>
                <neon-input
                  id="menuFilterDrawer"
                  v-model="indexFilter"
                  :type="NeonInputType.Text"
                  placeholder="Filter"
                />
              </div>
              <div class="app__drawer-menu">
                <neon-expansion-panel
                  v-for="section in filteredModel"
                  :key="section.group"
                  v-model="section.expanded"
                  :full-width="true"
                  :label="section.group"
                  class="menu-expansion-panel"
                >
                  <neon-tree-menu
                    :id="`sideNavMenu${section.group}`"
                    v-model="section.children"
                    :exact-highlighting="true"
                    :expand-all="expandAll"
                  />
                </neon-expansion-panel>
              </div>
            </neon-drawer>
            <neon-link :outline-style="NeonOutlineStyle.None" aria-label="home" class="homepage-link" href="/" no-style>
              <neon-icon
                :color="NeonIconColor.HighContrast"
                aria-label="Neon logo"
                class="homepage-logo"
                name="neon-wordmark"
              />
            </neon-link>
            <span class="tagline neon-color-text-brand">A Vue 3 Design System</span>
          </span>
          <span class="top-nav-actions">
            <neon-button
              :button-style="NeonButtonStyle.Text"
              :circular="true"
              :color="NeonButtonColor.HighContrast"
              :size="isMobile ? NeonButtonSize.Small : NeonButtonSize.Large"
              :transparent="true"
              aria-label="View on GitHub"
              class="github-link"
              href="https://github.com/aotearoan/neon"
              icon="github"
            />
            <neon-button
              :button-style="NeonButtonStyle.Text"
              :circular="true"
              :color="NeonButtonColor.HighContrast"
              :icon="selectedModeIcon"
              :size="isMobile ? NeonButtonSize.Small : NeonButtonSize.Large"
              :transparent="true"
              aria-label="light/dark toggle"
              name="dark-mode-toggle"
              @click="toggleMode()"
            />
          </span>
        </neon-top-nav>
      </template>
      <template #side-nav>
        <neon-side-nav class="app-side-nav">
          <template #sticky>
            <div class="app-header">
              <neon-link
                :outline-style="NeonOutlineStyle.None"
                aria-label="home"
                class="homepage-link"
                href="/"
                no-style
              >
                <neon-icon
                  :color="NeonIconColor.HighContrast"
                  aria-label="Neon logo"
                  class="homepage-logo"
                  name="neon-wordmark"
                />
              </neon-link>
              <span class="side-nav-actions">
                <neon-button
                  :button-style="NeonButtonStyle.Text"
                  :circular="true"
                  :color="NeonButtonColor.HighContrast"
                  :transparent="true"
                  aria-label="View on GitHub"
                  class="github-link"
                  href="https://github.com/aotearoan/neon"
                  icon="github"
                />
                <neon-button
                  :button-style="NeonButtonStyle.Text"
                  :circular="true"
                  :color="NeonButtonColor.HighContrast"
                  :icon="selectedModeIcon"
                  :transparent="true"
                  aria-label="Light/dark toggle"
                  name="dark-mode-toggle"
                  @click="toggleMode()"
                />
              </span>
            </div>
            <span class="tagline neon-color-text-brand">A Vue 3 Design System</span>
            <label class="menu-filter" for="menuFilterSideNav">Filter menu</label>
            <neon-input
              id="menuFilterSideNav"
              v-model="indexFilter"
              :size="NeonSize.Medium"
              :type="NeonInputType.Text"
              placeholder="Filter..."
            />
          </template>
          <template #scrolling>
            <neon-expansion-panel
              v-for="section in filteredModel"
              :key="section.group"
              v-model="section.expanded"
              :full-width="true"
              :label="section.group"
              :size="NeonSize.Large"
              class="menu-expansion-panel"
            >
              <neon-tree-menu
                :id="`drawerMenu${section.group}`"
                v-model="section.children"
                :exact-highlighting="true"
                :expand-all="expandAll"
              />
            </neon-expansion-panel>
          </template>
        </neon-side-nav>
      </template>
      <template #content>
        <neon-grid id="content" :layouts="layouts" class="content">
          <neon-grid-area id="section-content">
            <router-view v-slot="{ Component }">
              <transition mode="out-in" name="neon-fade-transition">
                <component :is="Component" />
              </transition>
            </router-view>
          </neon-grid-area>
        </neon-grid>
      </template>
      <template #footer>
        <neon-footer class="app-footer">
          <div class="app-footer__contents">
            <span>
              {{ versionString !== '0' ? versionString : '' }} &copy; copyright aotearoan
              {{ new Date().getFullYear() }}
            </span>
          </div>
        </neon-footer>
      </template>
    </neon-page>
  </div>
</template>

<style lang="scss">
// This structure allows you to not only use the theme and light/dark modes,
// but to also use the defined variables, mixins and functions in your own components and pages.
@use '../sass/includes/responsive';
@use '../sass/includes/scrollbars';
@use '../sass/theme';
@use './sass/fonts';
@use './sass/global';
@use './sass/variables';

.app {
  @include responsive.responsive(tablet) {
    .content {
      padding-left: 0;
      padding-right: 0;
    }
  }

  &.neon {
    --neon-height-mobile-menu: 0rem;
    --neon-height-mobile-menu-indicator: 0rem;

    .app-side-nav {
      & > hr {
        display: none;
      }

      .tagline {
        display: flex;
        margin-top: var(--neon-space-8);
        margin-bottom: var(--neon-space-32);
      }

      .neon-side-nav__sticky {
        padding-bottom: var(--neon-space-8);
      }

      .neon-side-nav__scrolling {
        padding-top: var(--neon-space-16);
      }

      .side-nav-actions {
        display: flex;
        flex-direction: row;
        justify-content: center;
        align-items: center;

        .neon-select {
          width: 100%;
        }

        & > .neon-button {
          margin-left: var(--neon-space-8);
        }
      }
    }

    .app__drawer-menu,
    .app__drawer-filter {
      padding: var(--neon-space-16);
    }

    .app__drawer-menu {
      overflow-x: hidden;
      overflow-y: auto;
      @include scrollbars.scrollbars;
    }

    .homepage-logo {
      width: 163rem;
      height: 40rem;
    }

    .app-top-nav {
      .homepage-logo {
        width: 122rem;
        height: 30rem;

        @include responsive.responsive(mobile-large) {
          width: 81.5rem;
          height: 20rem;
        }
      }

      @include responsive.responsive(larger-than-tablet) {
        display: none !important;
      }

      .top-nav-logo-wrapper {
        display: flex;
        flex-direction: row;
        align-items: center;

        & > * {
          margin-right: var(--neon-space-8);
        }
      }
    }

    .app-footer {
      &__contents {
        align-items: center;
        justify-content: center;
      }
    }

    .app-top-nav,
    .app-side-nav {
      .neon-tree-menu {
        text-transform: capitalize;
      }
    }
  }
}

.neon-app {
  .app-header {
    flex-direction: row;
    align-items: flex-start;
    justify-content: space-between;
  }
}
</style>
