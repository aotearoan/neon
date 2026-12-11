<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <p>
          Use <strong>NeonSkeletonLoader</strong> to create loading state patterns indicating data loading is in
          progress.
        </p>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Skeleton loader with 5 rows</h2>
        <neon-stack gap="l">
          <neon-stack gap="l">
            <neon-skeleton-loader :count="5" />
          </neon-stack>
          <editor v-model="template" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>

<script lang="ts" src="./SkeletonLoader.ts"></script>
