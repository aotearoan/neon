<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel" class="focus-layout">
    <neon-card>
      <neon-card-body>
        <p>
          NeonFocusLayout is a component for a focussed page layout with no headers, footers or side navigation and a
          narrow width to support registration, login forms and other use cases where we want to restrict the user's
          focus to a single task.
        </p>
      </neon-card-body>
      <neon-card-header>
        <h2 class="neon-h3">Example</h2>
      </neon-card-header>
      <neon-card-body>
        <neon-inline class="focus-layout__example-images" gap="l">
          <img alt="focus layout example" src="/images/focus-layout.png" />
          <img alt="focus layout example desktop" src="/images/focus-layout-desktop.png" />
        </neon-inline>
      </neon-card-body>
      <neon-card-body>
        <editor v-model="templateBasic" />
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>

<script lang="ts" src="./FocusLayout.ts"></script>
