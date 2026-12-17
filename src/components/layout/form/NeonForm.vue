<template>
  <form ref="form" :class="{ 'neon-form--full-height': fullHeight }" class="neon-form" @submit.prevent="onSubmit">
    <neon-stack :gap="gap" class="neon-form__wrapper">
      <div ref="content" class="neon-form__content">
        <!-- @slot form contents -->
        <slot name="content"></slot>
      </div>
      <div
        v-if="hasActions"
        :class="{ 'neon-form__actions-container--sticky': useStickyActions }"
        class="neon-form__actions-container"
      >
        <div ref="actions" class="neon-form__actions">
          <!-- @slot form actions -->
          <slot name="actions"></slot>
        </div>
      </div>
    </neon-stack>
  </form>
</template>

<script lang="ts" src="./NeonForm.ts"></script>
