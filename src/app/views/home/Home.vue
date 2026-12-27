<script lang="ts" setup>
import { NeonButton, NeonButtonColor, NeonButtonSize, NeonButtonStyle, NeonIcon, NeonLink } from '@/neon';
</script>

<template>
  <div class="homepage">
    <div class="homepage__content">
      <neon-icon name="neon-logo" />
      <h1>What is Neon?</h1>
      <p>Neon is a super lightweight library of Vue 3 components for building performant Vue applications.</p>
      <neon-button
        :button-style="NeonButtonStyle.Solid"
        :color="NeonButtonColor.Primary"
        :size="NeonButtonSize.ExtraLarge"
        href="/for-developers/getting-started"
        label="Get started"
      />
      <h1>Why Neon?</h1>
      <p>
        Why yet another design system/component library?<br />There are several issues with other component libraries
        which Neon aims to solve.
      </p>
      <div class="highlights">
        <div class="highlight">
          <neon-icon class="highlight-icon" name="html-logo" />
          <h2>Semantic HTML components</h2>
          <p>
            One thing a lot of component libraries do poorly is opt for non-standard div based components rather than
            use semantic HTML. Neon aims to use semantic HTML everywhere this is possible. This leads to fewer issues,
            better performance, easier debugging and improved accessibility.
          </p>
          <neon-button
            :button-style="NeonButtonStyle.Outline"
            :color="NeonButtonColor.Brand"
            :size="NeonButtonSize.Large"
            href="/for-developers/getting-started"
            label="Start using Components"
          />
        </div>
        <div class="highlight">
          <neon-icon class="highlight-icon" name="feather" />
          <h2>Lightweight</h2>
          <p>
            Neon has just 2 dependencies - Vue 3 & vue-router. This makes applications developed with Neon fast & easy
            to maintain. ES6 modules are used to ensure tree shaking and SASS imports can be reduced to only the code
            used, further reducing the package size.
          </p>
          <neon-button
            :button-style="NeonButtonStyle.Outline"
            :color="NeonButtonColor.Brand"
            :size="NeonButtonSize.Large"
            href="/for-developers/getting-started"
            label="Get started now"
          />
        </div>
      </div>
      <div class="highlights">
        <div class="highlight">
          <neon-icon class="highlight-icon" name="hammer" />
          <h2>Customization</h2>
          <p>
            Neon uses CSS variables extensively to allow for customisation of component styles. It also uses
            <neon-link href="http://getbem.com/" target="_blank">BEM</neon-link>
            for CSS class definitions which makes for easy to read production source with better support for recording
            E2E tests. Further to this, targeting Neon's CSS classes is possible as Neon uses
            <neon-link href="https://semver.org/" target="_blank">SEMVER</neon-link>
            , so if a class changes you'll know about it.
          </p>
          <neon-button
            :button-style="NeonButtonStyle.Outline"
            :color="NeonButtonColor.Brand"
            :size="NeonButtonSize.Large"
            href="/for-developers/getting-started#sass"
            label="Find out about Customization"
          />
        </div>
        <div class="highlight">
          <neon-icon class="highlight-icon" name="contrast" />
          <h2>Light and dark modes</h2>
          <p>
            With growing support for light and dark modes in browsers design systems also need to provide this option.
            Neon provides light and dark modes with support for overrides using CSS variables.
          </p>
          <neon-button
            :button-style="NeonButtonStyle.Outline"
            :color="NeonButtonColor.Brand"
            :size="NeonButtonSize.Large"
            href="/design/theming#dark-mode"
            label="Find out more about dark mode"
          />
        </div>
      </div>
      <div class="highlights">
        <div class="highlight">
          <neon-icon class="highlight-icon" name="images" />
          <h2>Icon libraries</h2>
          <p>
            Icon libraries are tricky. Either you need to include a heavyweight icon font which doesnt allow you to
            select only the icons you need or you will have to write some code to integrate a font library in javascript
            which is not very flexible if you need to add a custom icon. Neon's approach is to provide an icon registry
            and a component for rendering icons. Add your own SVGs as icons and they will be available in all the
            functional colors in both light and dark modes.
          </p>
          <neon-button
            :button-style="NeonButtonStyle.Outline"
            :color="NeonButtonColor.Brand"
            :size="NeonButtonSize.Large"
            href="/presentation/icon#description"
            label="Learn more about Icons"
          />
        </div>
        <div class="highlight">
          <neon-icon class="highlight-icon" name="desktop" />
          <h2>Responsive layout</h2>
          <p>
            The 12 column grid (and other variants) are outdated and inflexible. How many times have you had to add
            classes like <em>class="col-4"</em> to your HTML? That's not very semantic at different breakpoints. CSS
            Grid is here and great at providing flexible layouts but it can be difficult to understand. Neon abstracts
            this by using a single grid for layout of the main content letting you simply define the grid in code at
            each responsive breakpoint.
          </p>
          <neon-button
            :button-style="NeonButtonStyle.Outline"
            :color="NeonButtonColor.Brand"
            :size="NeonButtonSize.Large"
            href="/layout/grid#description"
            label="Show me how to use Grid"
          />
        </div>
      </div>
      <span class="powered-by">
        This site was developed using
        <neon-link href="https://vuejs.org/" target="_blank">Vue</neon-link> and Neon o‿o
      </span>
    </div>
  </div>
</template>

<style lang="scss">
@use '../../../sass/includes/layout';
@use '../../../sass/includes/responsive';
@use '../../../sass/includes/typography';

.homepage {
  align-items: center;

  &__content {
    align-items: center;
    @include layout.padding;
  }

  .neon-icon--name-neon-logo {
    $logo-height: 200rem;
    height: $logo-height;
    width: $logo-height;
    max-width: 100%;
    align-self: center;
    margin-top: var(--neon-space-64);
    margin-bottom: var(--neon-space-20);

    @include responsive.responsive(tablet) {
      height: 0.75 * $logo-height;
      width: 0.75 * $logo-height;
    }
  }

  h1 {
    @include typography.neon-h0;
    text-align: center;
    margin-top: var(--neon-space-64);

    @include responsive.responsive(tablet) {
      @include typography.neon-h1;
      margin-top: var(--neon-space-64);
    }
  }

  .powered-by {
    font-weight: var(--neon-font-weight-extra-light);
    margin-top: var(--neon-space-40);
    text-align: center;
    color: var(--neon-color-text-tertiary);
  }

  p {
    font-size: var(--neon-h5-size);
    text-align: center;
    margin-left: auto;
    margin-right: auto;

    @include responsive.responsive(tablet) {
      font-size: var(--neon-font-size-m);
    }
  }

  .neon-button {
    margin-left: auto;
    margin-right: auto;
    margin-top: var(--neon-space-32);
  }

  .highlights {
    display: flex;
    flex-direction: row;
    justify-content: center;
    flex-wrap: wrap;
    margin-left: auto;
    margin-right: auto;

    .highlight {
      @include layout.padding;
      align-items: center;
      width: calc(100 * var(--neon-space-4));
      @include layout.margin(1, true);

      h2 {
        font-size: var(--neon-h4-size);
        font-weight: var(--neon-h4-weight);
        text-align: center;
      }

      p {
        font-size: var(--neon-font-size-m);
      }

      @include responsive.responsive(mobile-large) {
        width: calc(82 * var(--neon-space-4));
      }
    }

    .highlight-icon {
      width: 96rem;
      height: 96rem;
      margin: var(--neon-space-16);
    }
  }
}
</style>
