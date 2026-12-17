<template>
  <neon-stack gap="l">
    <neon-card>
      <neon-card-header>
        <h1>Colors</h1>
      </neon-card-header>
    </neon-card>
    <neon-card>
      <neon-card-body>
        <neon-anchor id="introduction" />
        <h2 class="neon-h4">Introduction</h2>
        <neon-stack gap="l">
          <p>
            Neon uses the concept of <strong>Functional colors</strong> where colors have semantic meaning, e.g. a brand
            color or a warning color.
          </p>
          <p>
            Throughout Neon there are many components supporting colors. When this is the case, the component supports
            each of the functional colors which allows great flexibility for designers and developers to quickly create
            the look they want without any hassle.
          </p>
          <p>
            Each functional color palette is comprised of 10 color steps - l1-l5 are the light colors used for the dark
            mode & d1-d5 are the steps used for the light mode. It is also worth noting that the colors are defined as
            both RGB variables (e.g. '255, 128, 42') and the actual color variable. The RGB variables are necessary
            where opacity is applied to colors in order to work with CSS variables.
          </p>
          <neon-stack gap="s">
            <p>
              Colors can be overridden using CSS variables, you will find all CSS base color variables in the
              src/sass/colors.scss file, e.g. to override the <em>brand</em> palette:
            </p>
            <editor v-model="colorPalette" language="scss" />
          </neon-stack>
        </neon-stack>
      </neon-card-body>
      <neon-card-body class="color-palettes">
        <neon-anchor id="brand-palettes" />
        <h2 class="neon-h4">Brand palettes</h2>
        <h3 class="neon-h5">brand</h3>
        <p>The palette for the main brand color.</p>
        <div class="color-list">
          <div class="color-list-section">
            <div
              v-for="i in 5"
              :key="`l${i}`"
              :ref="`brandl${6 - i}`"
              :class="`neon-brand-bg-color-l${6 - i}`"
              class="color-item neon-dark-text"
            >
              {{ `l${6 - i}` }}
            </div>
            <div
              v-for="i in 5"
              :key="`d${i}`"
              :ref="`brandd${i}`"
              :class="`neon-brand-bg-color-d${i}`"
              class="color-item neon-light-text"
            >
              {{ `d${i}` }}
            </div>
          </div>
        </div>
        <h3 class="neon-h5">accent</h3>
        <p>The palette for an alternative brand accent color.</p>
        <div class="color-list">
          <div class="color-list-section">
            <div
              v-for="i in 5"
              :key="`l${i}`"
              :ref="`accentl${6 - i}`"
              :class="`neon-accent-bg-color-l${6 - i}`"
              class="color-item neon-dark-text"
            >
              {{ `l${6 - i}` }}
            </div>
            <div
              v-for="i in 5"
              :key="`d${i}`"
              :ref="`accentd${i}`"
              :class="`neon-accent-bg-color-d${i}`"
              class="color-item neon-light-text"
            >
              {{ `d${i}` }}
            </div>
          </div>
        </div>
        <h3 class="neon-h5">primary</h3>
        <p>The palette for the primary color used in an application.</p>
        <div class="color-list">
          <div class="color-list-section">
            <div
              v-for="i in 5"
              :key="`l${i}`"
              :ref="`primaryl${6 - i}`"
              :class="`neon-primary-bg-color-l${6 - i}`"
              class="color-item neon-dark-text"
            >
              {{ `l${6 - i}` }}
            </div>
            <div
              v-for="i in 5"
              :key="`d${i}`"
              :ref="`primaryd${i}`"
              :class="`neon-primary-bg-color-d${i}`"
              class="color-item neon-light-text"
            >
              {{ `d${i}` }}
            </div>
          </div>
        </div>
      </neon-card-body>
      <neon-card-body class="color-palettes">
        <neon-anchor id="functional-palettes" />
        <h2 class="neon-h4">Functional palettes</h2>
        <h3 class="neon-h5">info</h3>
        <p>The color palette used to convey information in components (e.g. buttons, alerts, notes).</p>
        <div class="color-list">
          <div class="color-list-section">
            <div
              v-for="i in 5"
              :key="`l${i}`"
              :ref="`infol${6 - i}`"
              :class="`neon-info-bg-color-l${6 - i}`"
              class="color-item neon-dark-text"
            >
              {{ `l${6 - i}` }}
            </div>
            <div
              v-for="i in 5"
              :key="`d${i}`"
              :ref="`infod${i}`"
              :class="`neon-info-bg-color-d${i}`"
              class="color-item neon-light-text"
            >
              {{ `d${i}` }}
            </div>
          </div>
        </div>
        <h3 class="neon-h5">success</h3>
        <p>The color palette used to indicate successful or positive actions.</p>
        <div class="color-list">
          <div class="color-list-section">
            <div
              v-for="i in 5"
              :key="`l${i}`"
              :ref="`successl${6 - i}`"
              :class="`neon-success-bg-color-l${6 - i}`"
              class="color-item neon-dark-text"
            >
              {{ `l${6 - i}` }}
            </div>
            <div
              v-for="i in 5"
              :key="`d${i}`"
              :ref="`successd${i}`"
              :class="`neon-success-bg-color-d${i}`"
              class="color-item neon-light-text"
            >
              {{ `d${i}` }}
            </div>
          </div>
        </div>
        <h3 class="neon-h5">warn</h3>
        <p>The color palette used to indicate warnings.</p>
        <div class="color-list">
          <div class="color-list-section">
            <div
              v-for="i in 5"
              :key="`l${i}`"
              :ref="`warnl${6 - i}`"
              :class="`neon-warn-bg-color-l${6 - i}`"
              class="color-item neon-dark-text"
            >
              {{ `l${6 - i}` }}
            </div>
            <div
              v-for="i in 5"
              :key="`d${i}`"
              :ref="`warnd${i}`"
              :class="`neon-warn-bg-color-d${i}`"
              class="color-item neon-light-text"
            >
              {{ `d${i}` }}
            </div>
          </div>
        </div>
        <h3 class="neon-h5">error</h3>
        <p>The color palette used to indicate dangerous or failed actions.</p>
        <div class="color-list">
          <div class="color-list-section">
            <div
              v-for="i in 5"
              :key="`l${i}`"
              :ref="`errorl${6 - i}`"
              :class="`neon-error-bg-color-l${6 - i}`"
              class="color-item neon-dark-text"
            >
              {{ `l${6 - i}` }}
            </div>
            <div
              v-for="i in 5"
              :key="`d${i}`"
              :ref="`errord${i}`"
              :class="`neon-error-bg-color-d${i}`"
              class="color-item neon-light-text"
            >
              {{ `d${i}` }}
            </div>
          </div>
        </div>
      </neon-card-body>
      <neon-card-body class="color-palettes">
        <neon-anchor id="neutral-palettes" />
        <h2 class="neon-h4">Neutral palette</h2>
        <p>A grayscale <em>neutral</em> palette is provided & used for:
          <ul>
            <li>text colors</li>
            <li>background colors</li>
            <li>border colors</li>
            <li><em>high-contrast</em> components e.g. black & white high visibility buttons & controls</li>
            <li><em>low-contrast</em> components e.g. subtle, low visibility buttons & controls</li>
          </ul>
        </p>
        <div class="color-list">
          <div class="color-list-section">
            <neon-inline>
              <div
                v-for="i in 5"
                :key="`l${i}`"
                :ref="`neutrall${6 - i}`"
                :class="`neon-neutral-bg-color-l${6 - i}`"
                class="color-item neon-dark-text"
              >
                {{ `l${6 - i}` }}
              </div>
            </neon-inline>
            <neon-inline>
              <div
                v-for="i in 5"
                :key="`d${i}`"
                :ref="`neutrald${i}`"
                :class="`neon-neutral-bg-color-d${i}`"
                class="color-item neon-light-text"
              >
                {{ `d${i}` }}
              </div>
            </neon-inline>
          </div>
        </div>
        <neon-note color="warn">
          <span>
            <strong>Note: </strong> the <em>neutral</em> palette is transparent so it can blend into non grayscale background color overrides. This needs to betaken into account when overriding colors and creating new components.
          </span>
        </neon-note>
      </neon-card-body>
      <neon-card-body>
        <neon-anchor id="color-classes" />
        <h2 class="neon-h4">Color classes</h2>
        <neon-stack gap="l">
          <p>
            Neon provides convenience classes for text colors as well as the full complement of background colors for
            each palette
          </p>
          <neon-stack gap="s">
            <h3 class="neon-h5">Text colors</h3>
            <div>
              <div class="neon-color-text-primary">This is the primary text color</div>
              <div class="neon-color-text-secondary">This is the secondary text color</div>
              <div class="neon-color-text-tertiary">This is the tertiary text color</div>
              <div class="color-example-inverse-bg neon-color-inverse">This is the inverse text color</div>
              <div class="neon-color-brand">This is the brand text color</div>
              <div class="neon-color-accent">This is the accent text color</div>
              <div class="neon-color-primary">This is the primary text color</div>
              <div class="neon-color-info">This is the info text color</div>
              <div class="neon-color-success">This is the success text color</div>
              <div class="neon-color-warn">This is the warn text color</div>
              <div class="neon-color-error">This is the error text color</div>
            </div>
            <editor v-model="example" />
          </neon-stack>
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </neon-stack>
</template>

<script lang="ts" src="./Color.ts"></script>
