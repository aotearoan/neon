<template>
  <nav
    v-if="modelValue"
    :id="id"
    :class="[
      `neon-tree-menu--${color}`,
      exactHighlighting ? 'neon-tree-menu--exact' : 'neon-tree-menu--active',
      { 'neon-tree-menu--expand-all': expandAll },
    ]"
    class="neon-tree-menu"
  >
    <ul class="no-style">
      <li
        v-for="section in modelValue"
        :key="section.key"
        :class="{
          'neon-tree-menu__section--expanded':
            (section.expanded || expandAll) && section.children && section.children?.length !== 0,
          'neon-tree-menu__section--disabled': section.disabled,
        }"
        class="neon-tree-menu__section"
      >
        <neon-link
          :href="section.href"
          :no-style="!section.href"
          :target="section.external ? '_blank' : undefined"
          class="neon-tree-menu__section-link"
          outline-style="none"
          tabindex="-1"
          @click="
            !section.disabled &&
            ((section.children?.length || 0) > 0 ? onSectionClick(section.key) : emit('click', section.href))
          "
        >
          <neon-icon
            v-if="section.icon"
            :id="id + '_' + section.key"
            :name="section.icon"
            class="neon-tree-menu__section-link-icon"
          />
          <span
            :tabindex="section.disabled ? -1 : 0"
            class="neon-tree-menu__section-link-label neon-tree-menu__section-link-label--outline-text"
            role="link"
            @keydown.space.stop.prevent="!section.disabled && onSectionClick(section.key)"
            @keydown.enter="section.href && click($event)"
            @keydown.space="section.href && click($event)"
          >
            {{ section.label }}
          </span>
          <neon-icon
            v-if="section.children && section.children.length !== 0"
            class="neon-tree-menu__section-link-expansion-icon"
            name="chevron-right"
          />
        </neon-link>
        <ul class="no-style neon-tree-menu__items">
          <li v-for="link in section.children" :key="link.key" class="neon-tree-menu__item">
            <neon-link
              :href="link.href"
              :no-style="true"
              :target="link.external ? '_blank' : undefined"
              class="neon-tree-menu__item-link"
              outline-style="none"
              tabindex="-1"
              @click="(link.subMenu?.length || 0) > 0 ? onItemClick(link.key) : emit('click', link.href)"
            >
              <span
                class="neon-tree-menu__item-link-label neon-tree-menu__item-link-label--outline-text"
                role="link"
                tabindex="0"
                @keydown.enter="click($event)"
                @keydown.space.prevent="onItemClick(link.key)"
              >
                {{ link.label }}
              </span>
            </neon-link>
            <ul
              v-if="link.subMenu && link.subMenu.length > 0"
              :class="{
                'neon-tree-menu__sub-menu--expanded':
                  (expandAll || link.expanded) && link.subMenu && link.subMenu.length !== 0,
              }"
              class="no-style neon-tree-menu__sub-menu"
            >
              <li v-for="subMenu in link.subMenu" :key="subMenu.href" class="neon-tree-menu__sub-menu-item">
                <neon-link
                  :href="subMenu.href"
                  class="neon-link--no-style neon-tree-menu__sub-menu-item-link"
                  no-style
                  outline-style="none"
                  tabindex="-1"
                  @click="emit('click', subMenu.href)"
                >
                  <span
                    class="neon-tree-menu__sub-menu-item-link-label neon-tree-menu__sub-menu-item-link-label--outline-text"
                    role="link"
                    tabindex="0"
                    @keydown.space.prevent="click($event)"
                    @keydown.enter.prevent="click($event)"
                  >
                    {{ subMenu.label }}
                  </span>
                </neon-link>
              </li>
            </ul>
          </li>
        </ul>
      </li>
    </ul>
  </nav>
</template>

<script lang="ts" src="./NeonTreeMenu.ts"></script>

<style lang="scss" scoped>
@use '../../../sass/includes/outline';
@use '../../../sass/includes/palettes';

.neon-tree-menu {
  &__section-link,
  &__item-link,
  &__sub-menu-item-link {
    display: flex;
    width: 100%;
    letter-spacing: var(--neon-letter-spacing-s);
    margin: 0;
    text-decoration: none;
    user-select: none;
    cursor: pointer;

    &-label {
      pointer-events: none;
      touch-action: none;
      outline: none;
    }
  }

  &--exact {
    .neon-tree-menu__section-link,
    .neon-tree-menu__item-link,
    .neon-tree-menu__sub-menu-item-link {
      &:deep(.neon-link--exact-active) > span {
        font-weight: var(--neon-font-weight-tree-menu-selected);
      }
    }
  }

  &--active {
    .neon-tree-menu__section-link,
    .neon-tree-menu__item-link,
    .neon-tree-menu__sub-menu-item-link {
      &:deep(.neon-link--active) > span {
        font-weight: var(--neon-font-weight-tree-menu-selected);
      }
    }
  }

  a.neon-tree-menu__section-link {
    font-size: var(--neon-font-size-tree-menu-section);
    font-weight: var(--neon-font-weight-tree-menu-section);
    padding: var(--neon-space-8) 0;
    width: 100%;

    &,
    &:visited {
      color: var(--neon-color-tree-menu-section);
    }

    .neon-tree-menu__section-link-icon {
      width: 16rem;
      height: 16rem;
      margin-right: var(--neon-space-12);
    }

    .neon-tree-menu__section-link-expansion-icon {
      width: 16rem;
      height: 16rem;
      margin-left: auto;
      transition: transform var(--neon-animation-speed-fast) ease-in-out;
    }
  }

  a.neon-tree-menu__item-link {
    font-size: var(--neon-font-size-tree-menu-item);
    font-weight: var(--neon-font-weight-tree-menu-item);
    padding: var(--neon-space-4) 0;
    width: 100%;

    &,
    &:visited {
      color: var(--neon-color-tree-menu-item);
    }
  }

  a.neon-tree-menu__sub-menu-item-link {
    font-size: var(--neon-font-size-tree-menu-sub-menu-item);
    font-weight: var(--neon-font-weight-tree-menu-sub-menu-item);
    padding: var(--neon-space-2) 0 var(--neon-space-2) var(--neon-space-16);
    width: 100%;

    &,
    &:visited {
      color: var(--neon-color-tree-menu-sub-menu-item);
    }
  }

  .neon-tree-menu__section {
    .neon-tree-menu__items {
      display: none;
    }

    &--expanded {
      padding-bottom: var(--neon-space-8);

      .neon-tree-menu__section-link {
        padding-bottom: var(--neon-space-4);
      }

      .neon-tree-menu__section-link-expansion-icon {
        transform: rotate(90deg);
      }

      .neon-tree-menu__items {
        display: flex;
        gap: var(--neon-space-4);
        padding-left: var(--neon-padding-left-tree-menu-items);
      }
    }
  }

  &.neon-tree-menu--expand-all {
    .neon-tree-menu__section {
      .neon-tree-menu__items {
        display: flex;
      }
    }
  }

  &__sub-menu {
    display: none;
    gap: var(--neon-space-2);

    &--expanded {
      display: flex;
    }
  }

  @each $color in palettes.$neon-menu-colors {
    &--#{$color} {
      :deep(.neon-tree-menu__section .neon-tree-menu__section-link.neon-link--exact-active),
      :deep(.neon-tree-menu__item .neon-tree-menu__item-link.neon-link--exact-active),
      :deep(.neon-tree-menu__sub-menu-item .neon-tree-menu__sub-menu-item-link.neon-link--exact-active) {
        color: var(--neon-color-#{$color});
      }

      .neon-tree-menu__section .neon-tree-menu__section-link,
      .neon-tree-menu__item .neon-tree-menu__item-link,
      .neon-tree-menu__sub-menu-item .neon-tree-menu__sub-menu-item-link {
        &:active,
        &:hover {
          color: var(--neon-color-#{$color});
        }

        &-label {
          pointer-events: none;
          touch-action: none;
          outline: none;
          @include outline.focus-text-outline(var(--neon-rgb-#{$color}));
        }
      }

      &.neon-tree-menu--exact {
        :deep(.neon-tree-menu__section .neon-tree-menu__section-link.neon-link--exact-active),
        :deep(.neon-tree-menu__item .neon-tree-menu__item-link.neon-link--exact-active),
        :deep(.neon-tree-menu__sub-menu-item .neon-tree-menu__sub-menu-item-link.neon-link--exact-active) {
          color: var(--neon-color-#{$color});
        }
      }

      &.neon-tree-menu--active {
        :deep(.neon-tree-menu__section .neon-tree-menu__section-link.neon-link--active),
        :deep(.neon-tree-menu__item .neon-tree-menu__item-link.neon-link--active),
        :deep(.neon-tree-menu__sub-menu-item .neon-tree-menu__sub-menu-item-link.neon-link--active) {
          color: var(--neon-color-#{$color});
        }
      }
    }
  }

  .neon-tree-menu__section--disabled a.neon-tree-menu__section-link {
    cursor: default;

    &,
    &:visited,
    &:hover,
    &:active {
      color: var(--neon-color-disabled-text);
    }
  }
}
</style>
