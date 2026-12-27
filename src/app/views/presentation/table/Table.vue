<script lang="ts" setup>
import { NeonCard, NeonCardBody, NeonLayoutSize, NeonNote, NeonNoteColor, NeonStack } from '@/neon';
import Editor from '@/app/components/editor/Editor.vue';

const template = `<table>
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
</table>`;
</script>

<template>
  <neon-stack :gap="NeonLayoutSize.Large">
    <h1 class="neon-h3">Table</h1>
    <neon-note :color="NeonNoteColor.Warn">
      <span>
        For simple semantic HTML tables, Neon provides default styling, however this has limited support for
        responsiveness so please use carefully.
      </span>
    </neon-note>
    <neon-card>
      <neon-card-body>
        <h2 class="neon-h3">HTML Table style example</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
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
          <editor :model-value="template" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </neon-stack>
</template>
