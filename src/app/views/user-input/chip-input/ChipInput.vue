<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel" class="chip-input-examples">
    <neon-card>
      <neon-card-body>
        <neon-stack gap="l">
          <p>
            The <strong>NeonChipInput</strong> component is a multi-value input field where entered values are displayed
            as chips inside the input. Values are separated by a delimiter (comma by default) and can optionally support
            Enter key for adding chips.
          </p>
          <p>
            <strong>NeonChipInput</strong> supports validation of each value before it's added as a chip and displays
            error messages when validation fails.
          </p>
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Basic Example</h2>
        <neon-stack gap="l">
          <neon-stack gap="m">
            <neon-chip-input v-model="basicExample" placeholder="Enter values separated by comma" />
          </neon-stack>
          <editor v-model="basicTemplate" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Email Validation Example</h2>
        <neon-stack gap="l">
          <neon-stack gap="m">
            <neon-chip-input
              v-model="emailExample"
              :validate-item="validateEmail"
              placeholder="Enter email addresses"
            />
          </neon-stack>
          <editor v-model="emailTemplate" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Enter Key Support with Validation</h2>
        <neon-stack gap="l">
          <neon-stack gap="m">
            <neon-chip-input
              v-model="validationExample"
              :enter-separated="true"
              :validate-item="validateEmail"
              placeholder="Enter values (validation example)"
            />
          </neon-stack>
          <editor v-model="validationTemplate" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>

<script lang="ts" src="./ChipInput.ts"></script>
