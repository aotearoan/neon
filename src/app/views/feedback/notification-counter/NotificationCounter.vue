<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <p>
          Place a <strong>NeonNotificationCounter</strong> inside a positioned flex element and it will position the
          styled counter in the top right hand corner of the parent.
        </p>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Notification counters</h2>
        <neon-stack gap="l">
          <neon-inline class="example--margin-top" gap="l">
            <span class="positioned-element">No value<neon-notification-counter :active="active" /></span>
            <span class="positioned-element">With value<neon-notification-counter :active="active" :count="9" /></span>
            <span class="positioned-element"
              >Large number<neon-notification-counter :active="active" :count="42"
            /></span>
            <span class="positioned-element"
              >With color<neon-notification-counter :active="active" :count="9" color="brand"
            /></span>
          </neon-inline>
          <neon-switch v-model="active" label="Activate notifications" />
          <editor v-model="template" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>

<script lang="ts" src="./NotificationCounter.ts"></script>
