<template>
  <nav ref="menuWrapper" class="neon-mobile-menu__wrapper">
    <ul :class="[`neon-mobile-menu--${color}`]" class="neon-mobile-menu no-style" role="menubar">
      <li
        v-for="item in menu"
        :key="item.key"
        ref="menuItem"
        :class="{ 'neon-mobile-menu__item--disabled': item.disabled }"
        class="neon-mobile-menu__item"
        role="menuitem"
        tabindex="-1"
      >
        <neon-link
          :key="`${item.key}Link`"
          :class="{ 'router-link-active': item.href && routeMatches(item.href) }"
          :href="!item.disabled ? item.href : null"
          :no-style="true"
          :tabindex="item.disabled ? -1 : 0"
          class="neon-mobile-menu__link"
          outline-style="none"
          @keydown.enter="!item.disabled && onClick(item.key)"
        >
          <div class="neon-mobile-menu__link-container" tabindex="-1" @click="!item.disabled && onClick(item.key)">
            <neon-icon
              v-if="item.icon"
              :id="`${item.key}MobileMenuIcon`"
              :key="`${item.key}LinkIcon`"
              :disabled="item.disabled"
              :name="item.icon"
              class="neon-mobile-menu__item-icon"
            />
            <span class="neon-mobile-menu__item-label">{{ item.label }}</span>
          </div>
        </neon-link>
      </li>
    </ul>
  </nav>
</template>

<script lang="ts" src="./NeonMobileMenu.ts" />

<style lang="scss" scoped>
@use '../../../sass/includes/palettes';

.neon-mobile-menu {
  user-select: none;
  flex-direction: row;
  width: 100%;
  background-color: var(--neon-background-color-mobile-menu);
  border-top: var(--neon-height-mobile-menu-indicator) solid var(--neon-border-color-top-mobile-menu);

  &__item {
    width: 100%;

    .neon-mobile-menu__link {
      min-width: 100%;
    }

    .neon-mobile-menu__link-container {
      padding-top: var(--neon-space-12);
      padding-bottom: var(--neon-space-12);
      width: 100%;
      justify-content: center;
      flex-direction: column;
      align-items: center;
      position: relative;
      gap: var(--neon-space-4);
      font-family: var(--neon-font-family-mobile-menu);
      font-size: var(--neon-font-size-mobile-menu);
      line-height: var(--neon-line-height-mobile-menu);
      font-weight: var(--neon-font-weight-mobile-menu);
      color: var(--neon-color-mobile-menu);
      transition: all ease-in-out var(--neon-animation-speed-fastest);

      &:before {
        content: '';
        position: absolute;
        top: calc(-1 * var(--neon-height-mobile-menu-indicator));
        left: 0;
        width: 100%;
        opacity: 0;
        height: var(--neon-height-mobile-menu-indicator);
        transition: color ease-in-out var(--neon-animation-speed-fastest);
      }
    }

    &:not(.neon-mobile-menu__item--disabled) {
      .neon-mobile-menu__link {
        &:hover {
          .neon-mobile-menu__link-container {
            color: var(--neon-color-mobile-menu-active);

            &:before {
              opacity: 1;
            }
          }
        }

        &:focus {
          .neon-mobile-menu__link-container {
            color: var(--neon-color-mobile-menu-active);
          }
        }

        &.router-link-active {
          .neon-mobile-menu__link-container {
            color: var(--neon-color-mobile-menu-active);

            &:before {
              opacity: 1;
            }
          }
        }
      }
    }

    .neon-mobile-menu__item-icon {
      width: 24rem;
      height: 24rem;
    }

    .neon-mobile-menu__link {
      width: 100%;
      text-decoration: none;
      height: var(--neon-height-mobile-menu);
    }

    &--disabled {
      .neon-mobile-menu__link-container {
        opacity: 1;
        cursor: not-allowed;
        color: var(--neon-color-disabled-text);
      }
    }
  }

  @each $color in palettes.$neon-menu-colors {
    &.neon-mobile-menu--#{$color} {
      .neon-mobile-menu__item:not(.neon-mobile-menu__item--disabled) {
        .neon-mobile-menu__link {
          .neon-mobile-menu__link-container:before {
            background-color: var(--neon-color-#{$color});
          }

          &:focus {
            background-color: rgba(var(--neon-rgb-#{$color}), var(--neon-opacity-mobile-menu-focus));
          }
        }
      }
    }
  }
}
</style>
