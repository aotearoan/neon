<template>
  <div class="neon-chip-input__wrapper">
    <div
      :class="[
        `neon-chip-input__container--${size}`,
        `neon-chip-input__container--${color}`,
        {
          'neon-chip-input__container--disabled': disabled,
          'neon-chip-input__container--focused': focused,
          'neon-chip-input__container--error': computedState === 'error',
        },
      ]"
      class="neon-chip-input__container"
      @click="focus()"
    >
      <template v-if="modelValue.length > 0">
        <neon-chip
          v-for="(chipItem, index) in modelValue"
          :id="chipItem.key"
          :key="chipItem.key"
          :class="{ 'neon-chip--last-chip': index === modelValue.length - 1 }"
          :color="chipItem.chipColor"
          :disabled="disabled"
          :icon="chipItem.icon"
          :label="chipItem.label"
          :size="size"
          action="remove"
          @close="removeChip(chipItem)"
        />
      </template>
      <neon-input
        ref="chipInput"
        :autocomplete="autocomplete"
        :color="color"
        :disabled="disabled"
        :hide-icon="true"
        :inputmode="inputmode"
        :model-value="currentInputValue"
        :placeholder="placeholder"
        :size="size"
        :state="computedState"
        :state-highlight="stateHighlight"
        :state-icon="stateIcon"
        class="neon-chip-input__input"
        v-bind="sanitizedAttributes"
        @blur="onBlur()"
        @focus="onFocus()"
        @keydown="handleKeyDown"
        @update:model-value="handleInputChange"
      />
    </div>
    <span v-if="computedErrorMessage" class="neon-chip-input__error neon-color-error">
      {{ computedErrorMessage }}
    </span>
  </div>
</template>

<script lang="ts" src="./NeonChipInput.ts"></script>
