<template>
  <div
    :class="[
      `neon-date-picker--${size}`,
      `neon-date-picker--${color}`,
      {
        'neon-date-picker--disabled': disabled,
        'neon-date-picker--open': calendarOpen,
      },
    ]"
    class="neon-date-picker"
  >
    <neon-dropdown
      :id="id"
      ref="dropdown"
      v-model="calendarOpen"
      :color="color"
      :disabled="disabled"
      :icon-aria-label="openCalendarLabel"
      :indicator="false"
      :label="formattedValue"
      :placement="placement"
      :size="size"
      dropdown-style="input"
      icon="calendar"
      @update:model-value="toggleCalendar"
    >
      <div ref="calendarRef" class="neon-date-picker__calendar">
        <template v-if="yearSelectionOpen">
          <div class="neon-date-picker__calendar-header">
            <span class="neon-date-picker__calendar-title-readonly">
              {{ `${calendar.pageDecadeStart}–${calendar.pageDecadeStart + 9}` }}
            </span>
            <div class="neon-date-picker__calendar-header-actions">
              <neon-button
                :aria-label="previousDecadeLabel"
                :circular="true"
                :color="color"
                :disabled="isPreviousDecadeDisabled"
                button-style="text"
                class="neon-date-picker__previous-button"
                icon="chevron-left"
                size="m"
                @click.stop.prevent.capture="onPreviousDecade()"
                @keydown.enter.stop.prevent.capture="onPreviousDecade()"
              />
              <neon-button
                :aria-label="nextDecadeLabel"
                :circular="true"
                :color="color"
                :disabled="isNextDecadeDisabled"
                button-style="text"
                class="neon-date-picker__next-button"
                icon="chevron-right"
                size="m"
                @click.stop.prevent.capture="onNextDecade()"
                @keydown.enter.stop.prevent.capture="onNextDecade()"
              />
            </div>
          </div>
          <hr />
          <div class="neon-date-picker__calendar-options">
            <neon-button
              v-for="index in 10"
              :key="index"
              :class="{
                'neon-date-picker__calendar-option--selected':
                  calendar.pageYear === calendar.pageDecadeStart + index - 1,
                'neon-date-picker__calendar-option--today':
                  calendar.today.year === calendar.pageDecadeStart + index - 1,
                'neon-date-picker__calendar-option--disabled': isYearDisabled(calendar.pageDecadeStart + index - 1),
              }"
              :color="color"
              :disabled="isYearDisabled(calendar.pageDecadeStart + index - 1)"
              :full-width="true"
              :label="`${calendar.pageDecadeStart + index - 1}`"
              button-style="text"
              class="neon-date-picker__calendar-option"
              size="s"
              @click.stop.prevent.capture="selectYear(calendar.pageDecadeStart + index - 1)"
              @keydown.enter.stop.prevent.capture="selectYear(calendar.pageDecadeStart + index - 1)"
            />
          </div>
        </template>
        <template v-else-if="monthSelectionOpen">
          <div class="neon-date-picker__calendar-header">
            <span v-if="isChangeYearDisabled" class="neon-date-picker__calendar-title-readonly">
              {{ calendar.pageYear }}
            </span>
            <neon-button
              v-else
              :aria-label="changeYearLabel"
              :label="`${calendar.pageYear}`"
              button-style="text"
              class="neon-date-picker__calendar-header-title"
              color="high-contrast"
              icon="data-transfer-horizontal"
              icon-position="right"
              size="m"
              @click.stop.prevent.capture="changeYear()"
              @keydown.enter.stop.prevent.capture="changeYear()"
            />
            <div class="neon-date-picker__calendar-header-actions">
              <neon-button
                :aria-label="previousYearLabel"
                :circular="true"
                :color="color"
                :disabled="isPreviousYearDisabled"
                button-style="text"
                class="neon-date-picker__previous-button"
                icon="chevron-left"
                size="m"
                @click.stop.prevent.capture="onPreviousYear()"
                @keydown.enter.stop.prevent.capture="onPreviousYear()"
              />
              <neon-button
                :aria-label="nextYearLabel"
                :circular="true"
                :color="color"
                :disabled="isNextYearDisabled"
                button-style="text"
                class="neon-date-picker__next-button"
                icon="chevron-right"
                size="m"
                @click.stop.prevent.capture="onNextYear()"
                @keydown.enter.stop.prevent.capture="onNextYear()"
              />
            </div>
          </div>
          <hr />
          <div class="neon-date-picker__calendar-options">
            <neon-button
              v-for="(month, index) in calendar.months"
              :key="index"
              :class="{
                'neon-date-picker__calendar-option--selected': index + 1 === calendar.pageMonth,
                'neon-date-picker__calendar-option--today':
                  index + 1 === calendar.today.month && calendar.today.year === calendar.pageYear,
                'neon-date-picker__calendar-option--disabled': isMonthDisabled(calendar.pageYear, index + 1),
              }"
              :color="color"
              :disabled="isMonthDisabled(calendar.pageYear, index + 1)"
              :full-width="true"
              :label="month"
              :title="calendar.monthLongNames[index]"
              button-style="text"
              class="neon-date-picker__calendar-option"
              size="s"
              @click.stop.prevent.capture="selectMonth(index + 1)"
              @keydown.enter.stop.prevent.capture="selectMonth(index + 1)"
            />
          </div>
        </template>
        <template v-else>
          <div class="neon-date-picker__calendar-header">
            <span v-if="isChangeDateDisabled" class="neon-date-picker__calendar-title-readonly">
              {{ `${calendar.pageMonthName} ${calendar.pageYear}` }}
            </span>
            <neon-button
              v-else
              :aria-label="changeMonthLabel"
              :label="`${calendar.pageMonthName} ${calendar.pageYear}`"
              button-style="text"
              class="neon-date-picker__calendar-header-title"
              color="high-contrast"
              icon="data-transfer-horizontal"
              icon-position="right"
              size="m"
              @click.stop.prevent.capture="changeMonth()"
              @keydown.enter.stop.prevent.capture="changeMonth()"
            />
            <div class="neon-date-picker__calendar-header-actions">
              <neon-button
                :aria-label="previousMonthLabel"
                :circular="true"
                :color="color"
                :disabled="isPreviousDisabled"
                button-style="text"
                class="neon-date-picker__previous-button"
                icon="chevron-left"
                size="m"
                @click.stop.prevent.capture="onPrevious()"
                @keydown.enter.stop.prevent.capture="onPrevious()"
              />
              <neon-button
                :aria-label="nextMonthLabel"
                :circular="true"
                :color="color"
                :disabled="isNextDisabled"
                button-style="text"
                class="neon-date-picker__next-button"
                icon="chevron-right"
                size="m"
                @click.stop.prevent.capture="onNext()"
                @keydown.enter.stop.prevent.capture="onNext()"
              />
            </div>
          </div>
          <div class="neon-date-picker__calendar-dows">
            <abbr
              v-for="(dow, index) in calendar.dowNames"
              :key="dow"
              :title="calendar.dowLongNames[index]"
              class="neon-date-picker__calendar-dow"
            >
              {{ dow }}
            </abbr>
          </div>
          <hr />
          <div v-for="(dateRow, index) in calendar.dates" :key="index" class="neon-date-picker__calendar-dates">
            <template v-for="(dateCol, colIndex) in dateRow">
              <neon-button
                v-if="dateCol"
                :key="colIndex"
                :circular="true"
                :class="{
                  'neon-date-picker__calendar-date--selected':
                    modelValue === isoDate(dateCol, calendar.pageMonth, calendar.pageYear),
                  'neon-date-picker__calendar-date--today':
                    today === isoDate(dateCol, calendar.pageMonth, calendar.pageYear),
                  'neon-date-picker__calendar-date--disabled': isDisabled(
                    isoDate(dateCol, calendar.pageMonth, calendar.pageYear),
                  ),
                }"
                :color="color"
                :disabled="isDisabled(isoDate(dateCol, calendar.pageMonth, calendar.pageYear))"
                :label="`${dateCol}`"
                :tabindex="isDisabled(isoDate(dateCol, calendar.pageMonth, calendar.pageYear)) ? -1 : 0"
                :transparent="true"
                button-style="text"
                class="neon-date-picker__calendar-date"
                size="m"
                @click.stop.prevent.capture="emitDate(isoDate(dateCol, calendar.pageMonth, calendar.pageYear))"
                @keydown.enter.stop.prevent.capture="emitDate(isoDate(dateCol, calendar.pageMonth, calendar.pageYear))"
              />
              <div
                v-else
                :key="`${colIndex}-empty`"
                class="neon-date-picker__calendar-date neon-date-picker__calendar-date--empty"
              />
            </template>
          </div>
        </template>
        <hr />
        <div class="neon-button-group">
          <neon-button
            v-if="optional"
            :label="clearLabel"
            button-style="text"
            class="neon-date-picker__calendar-clear-button"
            color="low-contrast"
            size="s"
            @click.stop.prevent.capture="clear()"
            @keydown.enter.stop.prevent.capture="clear()"
          />
          <neon-button
            :color="color"
            :label="doneLabel"
            button-style="text"
            class="neon-date-picker__calendar-done-button"
            size="s"
            @click.stop.prevent.capture="done()"
            @keydown.enter.stop.prevent.capture="done()"
          />
        </div>
      </div>
    </neon-dropdown>
    <neon-input
      :color="color"
      :disabled="disabled"
      :hide-icon="true"
      :max="max"
      :min="min"
      :model-value="modelValue"
      :size="size"
      :tabindex="-1"
      class="neon-date-picker__native-input"
      type="date"
      v-bind="attrs"
      @update:model-value="emitDate"
    />
  </div>
</template>

<script lang="ts" src="./NeonDatePicker.ts"></script>

<style lang="scss" scoped>
@use '../../../sass/includes/palettes';
@use '../../../sass/includes/responsive';
@use '../../../sass/includes/outline';

.neon-date-picker {
  position: relative;
  width: fit-content;

  @each $color in palettes.$neon-input-colors {
    &--#{$color} {
      :deep(.neon-dropdown) {
        &:not(.neon-dropdown--disabled):focus-within {
          .neon-dropdown__button.neon-button--input {
            border: var(--neon-border-width-input) var(--neon-border-style) var(--neon-color-#{$color});
          }
        }
      }
    }
  }

  :deep(.neon-dropdown) {
    width: 100%;

    .neon-dropdown__content {
      min-width: fit-content;
    }

    .neon-dropdown__button .neon-button__label {
      --neon-text-transform-button: none;
      --neon-font-family-button: var(--neon-font-family-body);
      font-variant: tabular-nums;
    }
  }

  .neon-date-picker__native-input {
    pointer-events: none;
    touch-action: none;
    width: 100%;
    min-width: 100%;
    display: flex;
    opacity: 0;
    z-index: var(--neon-z-index-above);
    position: absolute;
    top: 0;
    left: 0;

    @include responsive.touchscreen {
      pointer-events: all;
    }
  }

  &__calendar {
    $cell-size: 36rem;
    user-select: none;
    padding: var(--neon-space-12);
    font-variant: tabular-nums;
    min-width: 304rem;
    width: 304rem;

    &-header {
      flex-direction: row;
      justify-content: space-between;
      margin-bottom: var(--neon-space-8);

      &-actions {
        flex-direction: row;
        align-items: center;
        justify-content: flex-start;

        .neon-date-picker__previous-button,
        .neon-date-picker__next-button {
          margin-left: var(--neon-space-4);
        }
      }
    }

    .neon-date-picker__calendar-header-title {
      flex: 0 1 auto;
      font-size: var(--neon-font-size-s);
    }

    &-change-date-button {
      margin-left: var(--neon-space-4);
    }

    &-dows,
    &-dates {
      flex-direction: row;
      justify-content: space-evenly;
    }

    &-dow {
      margin: var(--neon-space-2);
      text-align: center;
      width: $cell-size;
      min-width: $cell-size;
      text-transform: uppercase;
      font-size: var(--neon-font-size-xs);
      letter-spacing: var(--neon-letter-spacing-m);
      color: var(--neon-color-text-tertiary);
      text-decoration: none;
    }

    .neon-date-picker__calendar-date {
      margin: var(--neon-space-2);
      justify-content: center;
      min-width: $cell-size;
      width: $cell-size;
      min-height: $cell-size;
      height: $cell-size;
      border-radius: 50%;
      font-size: var(--neon-font-size-s);
      cursor: pointer;
      color: var(--neon-color-text-primary);
      background-color: transparent;

      &--empty {
        cursor: default;
      }

      &.neon-date-picker__calendar-date--disabled {
        cursor: not-allowed;
        color: var(--neon-color-disabled-text);
      }
    }
  }

  .neon-date-picker__calendar-options {
    margin-top: var(--neon-space-8);
    display: inline-flex;
    flex-direction: row;
    flex-wrap: wrap;
    gap: var(--neon-space-8);

    .neon-date-picker__calendar-option {
      width: 84rem;
      max-width: 88rem;
      font-size: var(--neon-font-size-s);
      cursor: pointer;
      color: var(--neon-color-text-primary);
      background-color: transparent;

      &.neon-date-picker__calendar-option--disabled {
        cursor: not-allowed;
        color: var(--neon-color-disabled-text);
      }
    }
  }

  .neon-date-picker__calendar-title-readonly {
    align-self: center;
    font-weight: var(--neon-font-weight-medium);
  }

  @each $color in palettes.$neon-input-colors {
    &--#{$color} {
      .neon-date-picker__calendar-date--today,
      .neon-date-picker__calendar-options .neon-date-picker__calendar-option--today {
        color: var(--neon-color-#{$color});
        background-color: rgba(var(--neon-rgb-#{$color}), 0.125);
        font-weight: var(--neon-font-weight-semi-bold);
      }

      .neon-date-picker__calendar-date--selected:not(:disabled) {
        &,
        &.neon-date-picker__calendar-date--selected:active,
        &.neon-date-picker__calendar-date--selected:focus,
        &.neon-date-picker__calendar-date--selected:hover {
          color: var(--neon-color-inverse);
          background-color: var(--neon-color-#{$color});
          font-weight: var(--neon-font-weight-semi-bold);
        }
      }

      .neon-date-picker__calendar-option--selected:not(:disabled) {
        &,
        &.neon-date-picker__calendar-option--selected:active,
        &.neon-date-picker__calendar-option--selected:focus,
        &.neon-date-picker__calendar-option--selected:hover {
          color: var(--neon-color-inverse);
          background-color: var(--neon-color-#{$color});
          font-weight: var(--neon-font-weight-semi-bold);
        }
      }

      .neon-date-picker__calendar-option:not(:disabled):not(.neon-date-picker__calendar-option--selected),
      .neon-date-picker__calendar-date:not(:disabled):not(.neon-date-picker__calendar-date--selected) {
        &:focus,
        &:active,
        &:hover {
          color: var(--neon-color-#{$color});
          background-color: rgba(var(--neon-rgb-#{$color}), 0.25);
        }
      }

      .neon-date-picker__calendar-option:not(:disabled):not(.neon-date-picker__calendar-option--selected),
      .neon-date-picker__calendar-date:not(:disabled):not(.neon-date-picker__calendar-date--selected) {
        &:focus,
        &:active {
          color: var(--neon-color-#{$color});
          background-color: rgba(var(--neon-rgb-#{$color}), 0.25);
          font-weight: var(--neon-font-weight-semi-bold);
        }
      }
    }
  }

  hr {
    margin-top: var(--neon-space-8);
    margin-bottom: var(--neon-space-8);
  }

  .neon-button-group {
    gap: var(--neon-space-8);
  }
}
</style>
