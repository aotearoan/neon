<template>
  <div class="neon-notifications">
    <neon-alert v-model="topLeft" placement="top-left" />
    <neon-alert v-model="topRight" placement="top-right" />
    <neon-alert v-model="bottomLeft" placement="bottom-left" />
    <neon-alert v-model="bottomRight" placement="bottom-right" />
    <neon-toast v-model="top" placement="top" />
    <neon-toast v-model="bottom" placement="bottom" />
  </div>
</template>

<script lang="ts" src="./NeonNotifications.ts"></script>
