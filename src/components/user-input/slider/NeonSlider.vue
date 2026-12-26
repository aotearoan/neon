<template>
  <div
    :class="[
      {
        'neon-slider--disabled': disabled,
        'neon-slider--no-legend': !legend,
      },
      `neon-slider--${color}`,
    ]"
    :style="'--min: ' + min + ';--max: ' + computedMax + ';--val: ' + rendered"
    class="neon-slider"
  >
    <output v-if="output" :for="id" class="neon-slider__output">{{ formattedValue }}</output>
    <input
      :id="id"
      ref="slider"
      :aria-valuemax="computedMax"
      :aria-valuemin="min"
      :aria-valuenow="rendered"
      :disabled="disabled"
      :max="computedMax"
      :min="min"
      :step="computedStep"
      :value="rendered"
      class="neon-slider__input"
      type="range"
      v-bind="sanitizedAttributes"
      @input="changeValue"
    />
    <div v-if="legend" class="neon-slider__legend">
      <span class="neon-slider__legend-item">{{ formattedMin }}</span>
      <span class="neon-slider__legend-item">{{ formattedMax }}</span>
    </div>
    <output v-if="tooltip" :for="id" class="neon-slider__tooltip">
      <div class="neon-slider__tooltip-content">
        <span class="neon-slider__tooltip-value">{{ formattedValue }}</span>
      </div>
    </output>
  </div>
</template>

<script lang="ts" src="./NeonSlider.ts"></script>

<style lang="scss" scoped>
@use 'sass:math';
@use '../../../sass/includes/palettes';

/* from https://css-tricks.com/sliding-nightmare-understanding-range-input/ */
$neon-width-slider-tooltip: 201rem;

@mixin track {
  box-sizing: border-box;
  border: none;
  border-radius: var(--neon-border-radius-slider-track);
  width: 100%;
  height: var(--neon-height-slider-track);
}

@mixin thumb {
  box-sizing: border-box;
  border: none;
  width: var(--neon-width-slider-thumb);
  height: var(--neon-height-slider-thumb);
  border-radius: var(--neon-border-radius-slider-thumb);
  pointer-events: all;
  background: var(--neon-color-slider-thumb);
  box-shadow: var(--neon-box-shadow-slider);
  border: var(--neon-border-slider-thumb);
  z-index: var(--neon-z-index-above);
  position: relative;
}

/* from https://css-tricks.com/sliding-nightmare-understanding-range-input/ */
@mixin track-color($color) {
  background: var(--neon-color-slider-track);
  $neon-color-slider-fill: var(--neon-color-#{$color});
  background: linear-gradient($neon-color-slider-fill, $neon-color-slider-fill) 0 / var(--sx) 100% no-repeat
    var(--neon-color-slider-track);
}

@mixin disabled-track {
  cursor: not-allowed;
  $disabled-track-color: var(--neon-color-disabled-text);
  background: linear-gradient($disabled-track-color, $disabled-track-color) 0 / var(--sx) 100% no-repeat
    var(--neon-color-slider-track);
}

@mixin thumb-disabled {
  position: relative;
  cursor: not-allowed;
  background: var(--neon-color-slider-thumb-disabled);
  box-shadow: none;
  border-color: var(--neon-color-slider-thumb-disabled);
}

.neon-slider {
  --range: calc(var(--max) - var(--min));
  --ratio: calc((var(--val) - var(--min)) / var(--range));
  --sx: calc(0.5 * var(--neon-width-slider-thumb) + var(--ratio) * (100% - var(--neon-width-slider-thumb)));
  position: relative;

  @each $color in palettes.$neon-input-colors {
    &.neon-slider--#{$color} {
      $neon-color-slider-fill: var(--neon-color-#{$color});
      /* create a transparent fixed width container to position centered above the thumb, that way we can center the
         variable width contents using flex */
      .neon-slider__tooltip {
        div {
          background: $neon-color-slider-fill;

          &:after {
            border-top-color: $neon-color-slider-fill;
          }
        }
      }

      .neon-slider__input {
        &::-webkit-slider-runnable-track {
          @include track-color($color);
        }

        &::-moz-range-track {
          @include track-color($color);
        }

        &::-ms-track {
          @include track-color($color);
        }
      }
    }
  }

  .neon-slider__output {
    font-size: var(--neon-font-size-s);
    margin-bottom: var(--neon-space-4);
    display: flex;
    font-variant-numeric: tabular-nums;
  }

  /* create a transparent fixed width container to position centered above the thumb, that way we can center the
     variable width contents using flex */
  .neon-slider__tooltip {
    opacity: 0;
    position: absolute;
    display: flex;
    width: $neon-width-slider-tooltip;
    bottom: 52rem;
    left: calc(var(--sx) - #{math.floor(0.5 * $neon-width-slider-tooltip)});
    justify-content: center;
    transition: opacity var(--neon-animation-speed-slow) ease-in-out;
    transition-delay: 1.5s;

    div {
      user-select: none;
      display: flex;
      font-size: var(--neon-font-size-s);
      font-variant: tabular-nums;
      line-height: 1;
      font-weight: var(--neon-font-weight-semi-bold);
      letter-spacing: 0;
      padding: var(--neon-space-8);
      border-radius: var(--neon-border-radius-slider-tooltip);
      box-shadow: var(--neon-box-shadow-slider);
      color: var(--neon-color-inverse);

      &:after {
        content: '';
        position: absolute;
        width: 0;
        height: 0;
        border-top: 6rem solid;
        border-left: 5rem solid transparent;
        border-right: 5rem solid transparent;
        top: 100%;
        left: calc(50% - 1rem);
        margin-left: -4rem;
        margin-top: -1rem;
      }
    }
  }

  &:hover .neon-slider__tooltip {
    opacity: 1;
    transition: opacity var(--neon-animation-speed-slow) ease-in-out;
    transition-delay: 0s;
  }

  .neon-slider__input {
    outline: none;

    &:focus {
      $neon-box-shadow-slider-thumb-focus: 0 0 0 4rem var(--neon-color-hover);

      &::-webkit-slider-thumb {
        box-shadow: $neon-box-shadow-slider-thumb-focus;
      }

      &::-moz-range-thumb {
        box-shadow: $neon-box-shadow-slider-thumb-focus;
      }

      &::-ms-thumb {
        box-shadow: $neon-box-shadow-slider-thumb-focus;
      }
    }

    &,
    &::-webkit-slider-thumb {
      -webkit-appearance: none;
    }

    &::-moz-focus-outer {
      border: 0;
    }

    margin: 0;
    padding: 0;
    width: 100%;
    height: var(--neon-height-slider-thumb);
    background: transparent;

    &::-webkit-slider-runnable-track {
      @include track;
    }

    &::-moz-range-track {
      @include track;
    }

    &::-ms-track {
      @include track;
    }

    &::-moz-range-progress {
      display: none;
    }

    &::-ms-fill-lower {
      display: none;
    }

    &::-webkit-slider-thumb {
      margin-top: calc(0.5 * (var(--neon-height-slider-track) - var(--neon-height-slider-thumb)));
      @include thumb;
    }

    &::-moz-range-thumb {
      @include thumb;
    }

    &::-ms-thumb {
      margin-top: 0;
      @include thumb;
    }

    &::-ms-tooltip {
      display: none;
    }
  }

  .neon-slider__legend {
    flex-direction: row;
    font-size: var(--neon-font-size-s);
    display: flex;
    justify-content: space-between;
    color: var(--neon-color-placeholder);
  }

  &.neon-slider--no-legend {
    .neon-slider__tooltip {
      bottom: 34rem;
    }
  }

  &.neon-slider--disabled {
    cursor: not-allowed;

    .neon-slider__tooltip {
      visibility: hidden;
    }

    .neon-slider__legend {
      opacity: 1;
    }

    .neon-slider__output,
    .neon-slider__legend {
      color: var(--neon-color-disabled-text);
    }

    .neon-slider__input {
      &::-webkit-slider-runnable-track {
        @include disabled-track;
      }

      &::-moz-range-track {
        @include disabled-track;
      }

      &::-ms-track {
        @include disabled-track;
      }

      &::-webkit-slider-thumb {
        @include thumb-disabled;
      }

      &::-moz-range-thumb {
        @include thumb-disabled;
      }

      &::-ms-thumb {
        @include thumb-disabled;
      }
    }
  }
}
</style>
