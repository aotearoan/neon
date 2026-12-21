<template>
  <div
    :class="[
      {
        'neon-expansion-indicator--expanded': expanded,
        'neon-expansion-indicator--disabled': disabled,
      },
      `neon-expansion-indicator--${color}`,
    ]"
    class="neon-expansion-indicator"
    role="presentation"
  >
    <svg height="16" preserveAspectRatio="xMidYMid" viewbox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">
      <g class="neon-expansion-indicator__container">
        <line class="neon-expansion-indicator__line1" stroke="currentColor" x1="2" x2="8" y1="8" y2="8"></line>
        <line class="neon-expansion-indicator__line2" stroke="currentColor" x1="14" x2="8" y1="8" y2="8"></line>
      </g>
    </svg>
  </div>
</template>

<script lang="ts" src="./NeonExpansionIndicator.ts"></script>
