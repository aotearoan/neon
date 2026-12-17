<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <neon-stack gap="l">
          <p>
            Use <strong>NeonTooltip</strong> to display tooltips or popovers. It is recommended that tooltip content
            should be kept to a single line. Use the popover style for larger content.
          </p>
          <p>To use <strong>NeonTooltip</strong> provide the <em>target</em> and <em>content</em> slots.</p>
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Tooltip styles</h2>
        <neon-stack gap="l">
          <div>
            <p>
              Hover over
              <neon-tooltip placement="top">
                <template #target>
                  <strong>me</strong>
                </template>
                <template #content>
                  <span>Tooltip content</span>
                </template>
              </neon-tooltip>
              to see the tooltip style.
            </p>
            <p>
              Hover over
              <neon-tooltip placement="right" tooltip-style="popover">
                <template #target>
                  <strong>me</strong>
                </template>
                <template #content>
                  <span aria-level="6" class="neon-h6" role="heading">Popover content</span>
                  <p>
                    Spicy jalapeno bacon ipsum dolor amet biltong porchetta cupim sausage pork loin. Ham porchetta
                    brisket, kielbasa ham hock sirloin ground round strip steak jowl jerky short ribs pork loin
                    frankfurter.
                  </p>
                </template>
              </neon-tooltip>
              to see the popover style.
            </p>
            <br />
            <neon-tooltip outline-style="border" placement="right" tooltip-style="popover">
              <template #target>
                <neon-button color="low-contrast" label="Hover me" size="s" />
              </template>
              <template #content>
                <span aria-level="6" class="neon-h6" role="heading">Popover content</span>
                <p>
                  Spicy jalapeno bacon ipsum dolor amet biltong porchetta cupim sausage pork loin. Ham porchetta
                  brisket, kielbasa ham hock sirloin ground round strip steak jowl jerky short ribs pork loin
                  frankfurter.
                </p>
              </template>
            </neon-tooltip>
          </div>
          <editor v-model="styleTemplate" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Tooltip placement</h2>
        <neon-stack gap="l">
          <div>
            <!-- top -->
            <p>
              Tooltip placement
              <neon-tooltip>
                <template #target>
                  <strong>top</strong>
                </template>
                <template #content>
                  <span>Tooltip content</span>
                </template>
              </neon-tooltip>
              .
            </p>
            <!-- left -->
            <p>
              Tooltip placement
              <neon-tooltip placement="left">
                <template #target>
                  <strong>left</strong>
                </template>
                <template #content>
                  <span>Tooltip content</span>
                </template>
              </neon-tooltip>
              .
            </p>
            <!-- bottom -->
            <p>
              Tooltip placement
              <neon-tooltip placement="bottom">
                <template #target>
                  <strong>bottom</strong>
                </template>
                <template #content>
                  <span>Tooltip content</span>
                </template>
              </neon-tooltip>
              .
            </p>
            <!-- right -->
            <p>
              Tooltip placement
              <neon-tooltip placement="right">
                <template #target>
                  <strong>right</strong>
                </template>
                <template #content>
                  <span>Tooltip content</span>
                </template>
              </neon-tooltip>
              .
            </p>
          </div>
          <editor v-model="placementTemplate" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>

<script lang="ts" src="./Tooltip.ts"></script>
