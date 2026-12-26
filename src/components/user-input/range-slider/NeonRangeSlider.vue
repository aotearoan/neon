<template>
  <div
    :class="{
      'neon-range-slider--disabled': disabled,
      'neon-range-slider--all-upper-bound': modelValue[0] === modelValue[1] && modelValue[0] === max,
    }"
    class="neon-range-slider"
  >
    <output v-if="output" class="neon-slider__output">
      <span class="neon-range-slider__output-range">
        <span>{{ formattedValues[0] }}</span>
        <span class="neon-range-slider__output-range-separator"> : </span>
        <span>{{ formattedValues[1] }}</span>
      </span>
    </output>
    <neon-slider
      :id="ids && ids[0]"
      :aria-label="lowerBoundLabel"
      :color="color"
      :decimals="decimals"
      :disable-formatting="disableFormatting"
      :disabled="disabled"
      :legend="legend"
      :max="max"
      :min="min"
      :model-value="modelValue[0]"
      :output="false"
      :percentage="percentage"
      :step="step"
      :tooltip="tooltip"
      :upper-bound="modelValue[1]"
      :value-template="valueTemplate"
      class="neon-range-slider__lower"
      @update:model-value="changeLowerBound"
    ></neon-slider>
    <neon-slider
      :id="ids && ids[1]"
      :aria-label="upperBoundLabel"
      :color="color"
      :decimals="decimals"
      :disable-formatting="disableFormatting"
      :disabled="disabled"
      :legend="false"
      :lower-bound="modelValue[0]"
      :max="max"
      :min="min"
      :model-value="modelValue[1]"
      :output="false"
      :percentage="percentage"
      :step="step"
      :tooltip="tooltip"
      :value-template="valueTemplate"
      class="neon-range-slider__upper"
      @update:model-value="changeUpperBound"
    ></neon-slider>
  </div>
</template>

<script lang="ts" src="./NeonRangeSlider.ts"></script>

<style lang="scss" scoped>
@use '../../../sass/includes/palettes';

@mixin range-slider-track-lower($color) {
  $neon-color-slider-fill: var(--neon-color-#{$color});
  $neon-color-slider-track: var(--neon-color-slider-track);
  background: linear-gradient($neon-color-slider-track, $neon-color-slider-track) 0 / var(--sx) 100% no-repeat
    $neon-color-slider-fill;
}

@mixin range-slider-track-upper {
  $neon-color-slider-track: var(--neon-color-slider-track);
  background: linear-gradient($neon-color-slider-track, $neon-color-slider-track) 101% / calc(100% - var(--sx)) 100%
    no-repeat;
}

@mixin range-slider-track-lower-disabled {
  $disabled-track-color: var(--neon-color-slider-track);
  background: linear-gradient($disabled-track-color, $disabled-track-color) 0 / var(--sx) 100% no-repeat
    var(--neon-color-slider-thumb-disabled);
}

.neon-range-slider {
  position: relative;
  width: 100%;
  height: 64rem;

  :deep(.neon-range-slider__lower) {
    @each $color in palettes.$neon-input-colors {
      &.neon-slider--#{$color} {
        .neon-slider__input {
          &::-webkit-slider-runnable-track {
            @include range-slider-track-lower($color);
          }

          &::-moz-range-track {
            @include range-slider-track-lower($color);
          }

          &::-ms-track {
            @include range-slider-track-lower($color);
          }
        }
      }
    }

    .neon-slider__legend {
      position: absolute;
      bottom: -24rem;
      width: 100%;
    }

    .neon-slider__tooltip {
      bottom: calc(-1 * var(--neon-space-6));
    }

    &.neon-slider--disabled {
      .neon-slider__input {
        &::-webkit-slider-runnable-track {
          @include range-slider-track-lower-disabled;
        }

        &::-moz-range-track {
          @include range-slider-track-lower-disabled;
        }

        &::-ms-track {
          @include range-slider-track-lower-disabled;
        }
      }
    }
  }

  :deep(.neon-range-slider__upper) {
    .neon-slider__input {
      &::-webkit-slider-runnable-track {
        @include range-slider-track-upper;
      }

      &::-moz-range-track {
        @include range-slider-track-upper;
      }

      &::-ms-track {
        @include range-slider-track-upper;
      }
    }
  }

  .neon-range-slider__lower {
    &:deep(.neon-slider) {
      &.neon-slider--no-legend {
        .neon-slider__tooltip {
          bottom: calc(-1 * var(--neon-space-6));
        }
      }
    }
  }

  .neon-range-slider__upper {
    &:deep(.neon-slider) {
      .neon-slider__tooltip {
        bottom: calc(-1 * var(--neon-space-6));
      }
    }
  }

  &.neon-range-slider--disabled {
    cursor: not-allowed;

    &:deep(.neon-slider) {
      .neon-slider__output {
        color: var(--neon-color-disabled-text);
      }
    }
  }

  &.neon-range-slider__output-range-separator {
    margin-left: var(--neon-space-6);
    margin-right: var(--neon-space-6);
    font-weight: var(--neon-font-weight-semi-bold);
    opacity: 0.25;
    top: -1rem;
    position: relative;
  }

  &:deep(.neon-slider) {
    .neon-slider__output {
      font-size: var(--neon-font-size-s);
      font-variant-numeric: tabular-nums;
      height: 16rem;
      display: flex;
    }

    &,
    .neon-slider__input {
      pointer-events: none;
      touch-action: none;
    }
  }

  .neon-range-slider__lower,
  .neon-range-slider__upper {
    position: absolute;
    top: var(--neon-space-12);
    width: 100%;
  }

  &.neon-range-slider--all-upper-bound {
    .neon-range-slider__upper {
      :deep(.neon-slider__input) {
        &::-webkit-slider-thumb {
          pointer-events: none;
          touch-action: none;
        }

        &::-moz-range-thumb {
          pointer-events: none;
          touch-action: none;
        }

        &::-ms-thumb {
          pointer-events: none;
          touch-action: none;
        }
      }
    }
  }
}
</style>
