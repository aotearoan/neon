<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <p>
          A drawer is a slide out panel for representing data which may be secondary or not fit on the main screen.
          Examples are a responsive navigation menu, more details of a selected item on the page. Drawers can be opened
          from top, bottom, left or right and an overlay covers the screen to focus more attention on the drawer
          contents.
        </p>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Drawer examples</h2>
        <neon-stack gap="l">
          <neon-inline gap="m">
            <!-- Left (CloseIcon - true) -->
            <neon-button color="low-contrast" label="Open left" @click="onOpenLeft(true)"></neon-button>
            <neon-drawer :open="openLeft" close-icon position="left" @close="onOpenLeft(false)">
              <div v-html="contents"></div>
            </neon-drawer>
            <!-- Right -->
            <neon-button color="low-contrast" label="Open right" @click="onOpenRight(true)"></neon-button>
            <neon-drawer :open="openRight" position="right" @close="onOpenRight(false)">
              <div v-html="contents"></div>
            </neon-drawer>
            <!-- Top (overlay = false) -->
            <neon-button color="low-contrast" label="Open top" @click="onOpenTop(true)"></neon-button>
            <neon-drawer :open="openTop" :overlay="false" position="top" @close="onOpenTop(false)">
              <div v-html="contents"></div>
            </neon-drawer>
            <!-- Bottom -->
            <neon-button color="low-contrast" label="Open bottom" @click="onOpenBottom(true)"></neon-button>
            <neon-drawer :dismissible="false" :open="openBottom" position="bottom">
              <div v-html="contents"></div>
              <br />
              <neon-button
                color="low-contrast"
                label="Close"
                style="align-self: flex-end"
                @click="onOpenBottom(false)"
              />
            </neon-drawer>
            <!-- Drawer with form - If you want to force the form to have the button on the bottom use "full-height" -->
            <neon-button
              color="low-contrast"
              label="Open drawer with form"
              @click="onOpenFormDrawer(true)"
            ></neon-button>
            <neon-drawer :open="openFormDrawer" close-icon position="right" @close="onOpenFormDrawer(false)">
              <neon-form button-position-type="sticky" full-height gap="m" @submitted="onOpenFormDrawer(false)">
                <template #content>
                  <neon-stack gap="m">
                    <h6>Registration</h6>
                    <neon-input placeholder="First name" />
                    <neon-input placeholder="Last name" />
                    <neon-input placeholder="Email" />
                  </neon-stack>
                </template>
                <template #actions>
                  <neon-inline gap="m">
                    <neon-button color="low-contrast" label="Cancel" @click="onOpenFormDrawer(false)" />
                    <neon-button button-type="submit" label="Save" />
                  </neon-inline>
                </template>
              </neon-form>
            </neon-drawer>
          </neon-inline>
          <editor v-model="template" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>

<script lang="ts" src="./Drawer.ts"></script>
