<template>
  <div class="neon-image-carousel-wrapper">
    <div
      :class="{
        'neon-image-carousel--initialised': initialised,
        'neon-image-carousel--expanded': isExpanded,
      }"
      class="neon-image-carousel"
      tabindex="0"
      @keydown.stop.prevent.left="previous"
      @keydown.stop.prevent.right="next"
      @keydown.esc="isExpanded && toggleExpanded()"
    >
      <div class="neon-image-carousel__container" tabindex="-1">
        <neon-button
          v-if="isExpanded"
          :title="closeLabel"
          button-style="text"
          class="neon-image-carousel__button neon-image-carousel__close"
          color="high-contrast"
          icon="times"
          size="l"
          transparent
          @click="isExpanded && toggleExpanded()"
        />
        <neon-button
          :disabled="currentImage === 0"
          :title="previousLabel"
          :transparent="true"
          button-style="text"
          class="neon-image-carousel__button neon-image-carousel__previous"
          color="high-contrast"
          icon="chevron-left"
          size="l"
          @click.capture.stop="previous"
        />
        <ul ref="carouselItems" class="no-style neon-image-carousel__items">
          <li
            v-for="(image, index) in images"
            :key="image.src"
            ref="carouselItem"
            :class="{ 'neon-image-carousel__item--active': index === currentImage }"
            class="neon-image-carousel__item"
          >
            <video
              v-if="isVideoFilename(image.src)"
              :aria-label="image.alt"
              class="neon-image-carousel__video"
              controls
              @click.stop="!isExpanded && toggleExpanded()"
            >
              <source :src="image.src" />
            </video>
            <img
              v-else
              :alt="image.alt"
              :src="image.src"
              class="neon-image-carousel__image"
              @click.stop="!isExpanded && toggleExpanded()"
            />
            <p v-if="isExpanded && image.title" class="neon-image-carousel__item-title">{{ image.title }}</p>
          </li>
        </ul>
        <neon-button
          :disabled="currentImage === images.length - 1"
          :title="nextLabel"
          :transparent="true"
          button-style="text"
          class="neon-image-carousel__button neon-image-carousel__next"
          color="high-contrast"
          icon="chevron-right"
          size="l"
          @click.capture.stop="next"
        />
      </div>
      <neon-stack class="neon-image-carousel__nav-container" gap="s">
        <neon-inline class="neon-image-carousel__nav" gap="s" tabindex="-1">
          <neon-link
            v-for="(_image, index) in images"
            :key="index"
            :aria-label="`Display image ${index + 1}`"
            class="neon-image-carousel__nav-item-link"
            no-style
            outline-style="none"
            role="button"
            tabindex="0"
            @keydown.stop.prevent.capture.enter="scrollTo(index)"
            @keydown.stop.prevent.capture.space="scrollTo(index)"
          >
            <div
              :class="{ 'neon-image-carousel__nav-item--active': index === currentImage }"
              class="neon-image-carousel__nav-item"
              tabindex="-1"
              @click.capture.stop="scrollTo(index)"
            >
              <div class="neon-image-carousel__nav-item-indicator"></div>
            </div>
          </neon-link>
        </neon-inline>
        <span v-if="!hideLabel" class="neon-image-carousel__label" tabindex="-1">
          {{ imageCountLabel || `${images.length} ${images.length === 1 ? 'image' : 'images'}` }}
        </span>
      </neon-stack>
    </div>
  </div>
</template>

<script lang="ts" src="./NeonImageCarousel.ts" />

<style lang="scss" scoped>
@use '../../../sass/includes/layout';
@use '../../../sass/includes/outline';
@use '../../../sass/includes/responsive';
@use '../../../sass/includes/scrollbars';

.neon-image-carousel {
  user-select: none;
  transition: backdrop-filter ease-in-out var(--neon-animation-speed-fast);
  width: 100%;
  height: 100%;

  &:focus-visible {
    outline: none;
    @include outline.box-shadow-outline(var(--neon-color-outline-high-contrast));
  }

  .neon-image-carousel__container {
    flex-direction: row;
    align-items: center;
    flex: 1 1 auto;
    gap: var(--neon-space-16);
    min-height: 0;

    &:focus-visible {
      outline: none;
    }
  }

  .neon-image-carousel__items {
    display: flex;
    flex-direction: row;
    width: 100%;
    height: 100%;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    overscroll-behavior-x: contain;

    @include scrollbars.hide-scrollbars();

    &:focus-visible {
      outline: none;
    }
  }

  .neon-image-carousel__item {
    display: flex;
    flex-direction: column;
    gap: var(--neon-space-8);
    justify-content: center;
    min-width: 100%;
    padding: var(--neon-space-2);
    scroll-snap-align: start;
    scroll-snap-stop: always;
    opacity: 0;
    transition: opacity ease-in-out var(--neon-animation-speed-fast);

    &-title {
      text-align: center;
      font-weight: var(--neon-font-weight-normal);
      font-size: var(--neon-font-size-m);
      font-style: italic;
      color: var(--neon-color-image-carousel-expanded-button);
      margin-left: auto;
      margin-right: auto;
      padding: 0 var(--neon-space-16);
      text-shadow: var(--neon-text-shadow-image-carousel-expanded);
    }
  }

  .neon-image-carousel__image,
  .neon-image-carousel__video {
    object-fit: contain;
    cursor: pointer;
    max-width: 100%;
    max-height: 100%;
    min-height: 0;
  }

  .neon-image-carousel__nav {
    padding-top: var(--neon-space-12);

    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
  }

  .neon-image-carousel__nav-item {
    justify-content: center;
    align-items: center;
    cursor: pointer;

    &-indicator {
      width: 12rem;
      height: 12rem;
      border-radius: 12rem;
      background-color: var(--neon-color-disabled-border);
      transition: all ease-in-out var(--neon-animation-speed-fast);
    }

    &--active,
    &:hover {
      .neon-image-carousel__nav-item-indicator {
        background-color: var(--neon-color-image-carousel-nav-indicator);
      }

      margin-left: var(--neon-image-carousel-swipe-distance);
    }

    &--active {
      .neon-image-carousel__nav-item-indicator {
        width: 32rem;
      }
    }

    &:focus-visible {
      outline: none;
    }

    &-link:focus-visible {
      outline: none;

      .neon-image-carousel__nav-item-indicator {
        outline: none;
        @include outline.box-shadow-outline(var(--neon-color-outline-high-contrast));
      }
    }
  }

  .neon-image-carousel__label {
    text-align: center;
    width: 100%;
    padding-top: var(--neon-space-4);
    font-size: var(--neon-font-size-xs);
    line-height: var(--neon-font-size-m);
    color: var(--neon-color-text-tertiary);
  }

  .neon-image-carousel__previous,
  .neon-image-carousel__next {
    @include responsive.touchscreen {
      display: none;
    }
  }

  &.neon-image-carousel--expanded {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    @include layout.height(100);
    max-width: 100%;
    max-height: 100%;
    background-color: var(--neon-background-color-overlay-opaque);
    z-index: var(--neon-z-index-top);
    -webkit-backdrop-filter: blur(var(--neon-blur-radius-image-carousel));
    backdrop-filter: blur(var(--neon-blur-radius-image-carousel));
    gap: var(--neon-space-8);

    .neon-image-carousel__container {
      padding-top: var(--neon-gutter);
      max-height: 100%;
      min-height: 0;
      height: 100%;

      .neon-image-carousel__button {
        &:not(:disabled) {
          color: var(--neon-color-image-carousel-expanded-button);

          &:hover,
          &:focus-visible {
            background-color: var(--neon-background-color-image-carousel-expanded-button);
          }
        }

        &:disabled {
          color: var(--neon-color-image-carousel-expanded-button-disabled);
        }
      }
    }

    .neon-image-carousel__image,
    .neon-image-carousel__video {
      cursor: default;
    }

    .neon-image-carousel__close {
      position: absolute;
      top: 0;
      right: 0;
      border-radius: 0;
    }

    .neon-image-carousel__label {
      font-size: var(--neon-font-size-m);
      line-height: var(--neon-line-height-ratio);
      color: var(--neon-color-image-carousel-expanded-label);
      text-shadow: var(--neon-text-shadow-image-carousel-expanded);
    }

    .neon-image-carousel__nav-container {
      padding-bottom: var(--neon-gutter);
    }

    .neon-image-carousel__nav-item {
      &-indicator {
        width: 12rem;
        height: 12rem;
        border-color: var(--neon-color-image-carousel-expanded-nav-indicator);
        transition: all ease-in-out var(--neon-animation-speed-fast);
      }

      &--active,
      &:hover {
        .neon-image-carousel__nav-item-indicator {
          background-color: var(--neon-color-image-carousel-expanded-nav-indicator);
        }
      }

      &--active {
        .neon-image-carousel__nav-item-indicator {
          width: 32rem;
        }
      }
    }
  }
}

.neon-image-carousel--initialised {
  .neon-image-carousel__item {
    opacity: 1;
  }
}
</style>
