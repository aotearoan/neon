<template>
  <neon-link
    v-if="href"
    ref="button"
    :class="classes"
    :disabled="disabled || state !== NeonState.Ready"
    :href="disabled ? void 0 : href"
    :tabindex="!disabled ? 0 : -1"
    class="neon-button"
    no-style
    outline-style="none"
    role="button"
    v-bind="sanitizedAttributes"
    @keydown.space.prevent="clickLink"
  >
    <neon-icon
      v-if="icon || state !== NeonState.Ready"
      :color="
        buttonStyle === NeonButtonStyle.Solid
          ? NeonButtonColor.Inverse
          : buttonStyle === NeonButtonStyle.Input
            ? NeonButtonColor.LowContrast
            : color
      "
      :disabled="disabled"
      :name="iconName"
    />
    <span v-if="label" class="neon-button__label">{{ label }}</span>
  </neon-link>
  <button
    v-else
    ref="button"
    :class="classes"
    :disabled="disabled || state !== NeonState.Ready"
    :tabindex="!disabled ? 0 : -1"
    :type="buttonType"
    class="neon-button"
    v-bind="sanitizedAttributes"
    @click="clickButton"
  >
    <neon-icon
      v-if="icon || state !== NeonState.Ready"
      :aria-label="iconAriaLabel"
      :color="
        buttonStyle === NeonButtonStyle.Solid
          ? color === NeonButtonColor.LowContrast
            ? NeonButtonColor.HighContrast
            : NeonButtonColor.Inverse
          : buttonStyle === NeonButtonStyle.Input
            ? NeonButtonColor.LowContrast
            : color
      "
      :disabled="disabled"
      :name="iconName"
    />
    <span v-if="label || buttonStyle === 'input'" class="neon-button__label">
      {{ label || (buttonStyle === 'input' && '') }}
    </span>
    <neon-expansion-indicator
      v-if="indicator"
      :color="
        buttonStyle === NeonButtonStyle.Text
          ? color
          : buttonStyle === NeonButtonStyle.Solid && color === NeonButtonColor.LowContrast
            ? NeonButtonColor.HighContrast
            : NeonButtonColor.Inverse
      "
      :disabled="disabled"
      :expanded="indicatorExpanded"
      class="neon-button__indicator"
    />
  </button>
</template>

<script lang="ts" src="./NeonButton.ts" />
