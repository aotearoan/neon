<template>
  <neon-stack gap="l">
    <h1 class="neon-h3">Table</h1>
    <neon-note color="warn">
      <span>
        For simple semantic HTML tables, Neon provides default styling, however this has limited support for
        responsiveness so please use carefully.
      </span>
    </neon-note>
    <neon-card>
      <neon-card-body>
        <h2 class="neon-h3">HTML Table style example</h2>
        <neon-stack gap="l">
          <table>
            <thead>
              <tr>
                <th>header 1</th>
                <th>header 2</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Value 1</td>
                <td>Value 2</td>
              </tr>
              <tr>
                <td>Value 3</td>
                <td>Value 4</td>
              </tr>
            </tbody>
          </table>
          <editor v-model="template" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </neon-stack>
</template>

<script lang="ts" src="./Table.ts"></script>
