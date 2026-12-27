<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import {
  NeonCard,
  NeonCardBody,
  NeonCardHeader,
  NeonInline,
  NeonInputColor,
  NeonLayoutSize,
  NeonOrientation,
  NeonSwiper,
  NeonToggleChip,
  NeonToggleChipSize,
} from '@/neon';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Handle horizontally overflowing content');

const filterAccepted = ref<boolean>(false);
const filterPending = ref<boolean>(false);
const filterRejected = ref<boolean>(false);
const filterPaid = ref<boolean>(false);
const filterCancelled = ref<boolean>(false);

const template = `<neon-inline gap="s">
  <span>Status:</span>
  <neon-swiper>
    <neon-inline gap="s">
      <neon-toggle-chip v-model="filterAccepted"
                        color="primary"
                        label="Accepted"
                        size="s"
                        :show-check="false"
      />
      <neon-toggle-chip v-model="filterPending"
                        color="primary"
                        label="Pending"
                        size="s"
                        :show-check="false"
      />
      <neon-toggle-chip v-model="filterRejected"
                        color="primary"
                        label="Rejected"
                        size="s"
                        :show-check="false"
      />
      <neon-toggle-chip v-model="filterPaid"
                        color="primary"
                        label="Paid"
                        size="s"
                        :show-check="false"
      />
      <neon-toggle-chip v-model="filterCancelled"
                        color="primary"
                        label="Cancelled"
                        size="s"
                        :show-check="false"
      />
    </neon-inline>
  </neon-swiper>
</neon-inline>`;

const templateVertical = `<neon-swiper orientation="vertical">
  <p>I'm baby lo-fi small batch mlkshk before they sold out ennui single-origin coffee pitchfork asymmetrical.
    Vice fingerstache put a bird on it keytar. Brunch pour-over umami edison bulb next level seitan scenester.
    Lo-fi vaporware subway tile locavore austin gatekeep, sustainable vape mustache selvage iPhone yuccie master
    cleanse everyday carry hashtag. Affogato hexagon enamel pin organic readymade.</p>
  <p>Tilde chartreuse direct trade, hella brunch etsy deep v. Letterpress meh ugh readymade single-origin
    coffee. Etsy wolf air plant swag yes plz man braid praxis skateboard narwhal salvia hot chicken bicycle
    rights messenger bag four loko. Hammock pinterest hot chicken, kombucha disrupt cold-pressed mlkshk
    try-hard. Kitsch pug pork belly hella Brooklyn, hot chicken shaman squid craft beer slow-carb health goth.
    Pug taxidermy lumbersexual man bun mustache jianbing single-origin coffee fanny pack glossier lomo marxism
    mixtape.</p>
  <p>Tumblr flexitarian listicle organic. Tbh echo park scenester, biodiesel tumeric activated charcoal
    blackbird spyplane af iPhone tonx ascot typewriter. Scenester subway tile prism chillwave cupping cred
    pinterest vibecession salvia next level vegan hell of shabby chic. Tattooed tilde semiotics roof party.
    Small batch ethical intelligentsia kombucha microdosing iPhone pinterest grailed butcher.</p>
</neon-swiper>`;

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonSwiper')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <p>
          Automatically handle horizontally overflowing content by placing it in a NeonSwiper component allowing for
          smooth horizontal scrolling with all input devices. Resize your screen to test it out.
        </p>
      </neon-card-body>
      <neon-card-header>
        <h2 class="neon-h3">Horizontal example</h2>
      </neon-card-header>
      <neon-card-body>
        <neon-inline :gap="NeonLayoutSize.Small">
          <span>Status:</span>
          <neon-swiper>
            <neon-inline :gap="NeonLayoutSize.Small">
              <neon-toggle-chip
                v-model="filterAccepted"
                :color="NeonInputColor.Primary"
                :show-check="false"
                :size="NeonToggleChipSize.Small"
                label="Accepted"
              />
              <neon-toggle-chip
                v-model="filterPending"
                :color="NeonInputColor.Primary"
                :show-check="false"
                :size="NeonToggleChipSize.Small"
                label="Pending"
              />
              <neon-toggle-chip
                v-model="filterRejected"
                :color="NeonInputColor.Primary"
                :show-check="false"
                :size="NeonToggleChipSize.Small"
                label="Rejected"
              />
              <neon-toggle-chip
                v-model="filterPaid"
                :color="NeonInputColor.Primary"
                :show-check="false"
                :size="NeonToggleChipSize.Small"
                label="Paid"
              />
              <neon-toggle-chip
                v-model="filterCancelled"
                :color="NeonInputColor.Primary"
                :show-check="false"
                :size="NeonToggleChipSize.Small"
                label="Cancelled"
              />
            </neon-inline>
          </neon-swiper>
        </neon-inline>
      </neon-card-body>
      <neon-card-body>
        <editor :model-value="template" />
      </neon-card-body>
      <neon-card-header>
        <h2 class="neon-h3">Vertical example</h2>
      </neon-card-header>
      <neon-card-body>
        <neon-swiper :orientation="NeonOrientation.Vertical" class="vertical-swiper-example">
          <p>
            I'm baby lo-fi small batch mlkshk before they sold out ennui single-origin coffee pitchfork asymmetrical.
            Vice fingerstache put a bird on it keytar. Brunch pour-over umami edison bulb next level seitan scenester.
            Lo-fi vaporware subway tile locavore austin gatekeep, sustainable vape mustache selvage iPhone yuccie master
            cleanse everyday carry hashtag. Affogato hexagon enamel pin organic readymade.
          </p>
          <p>
            Tilde chartreuse direct trade, hella brunch etsy deep v. Letterpress meh ugh readymade single-origin coffee.
            Etsy wolf air plant swag yes plz man braid praxis skateboard narwhal salvia hot chicken bicycle rights
            messenger bag four loko. Hammock pinterest hot chicken, kombucha disrupt cold-pressed mlkshk try-hard.
            Kitsch pug pork belly hella Brooklyn, hot chicken shaman squid craft beer slow-carb health goth. Pug
            taxidermy lumbersexual man bun mustache jianbing single-origin coffee fanny pack glossier lomo marxism
            mixtape.
          </p>
          <p>
            Tumblr flexitarian listicle organic. Tbh echo park scenester, biodiesel tumeric activated charcoal blackbird
            spyplane af iPhone tonx ascot typewriter. Scenester subway tile prism chillwave cupping cred pinterest
            vibecession salvia next level vegan hell of shabby chic. Tattooed tilde semiotics roof party. Small batch
            ethical intelligentsia kombucha microdosing iPhone pinterest grailed butcher.
          </p>
        </neon-swiper>
      </neon-card-body>
      <neon-card-body>
        <editor :model-value="templateVertical" />
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>

<style lang="scss">
.vertical-swiper-example.neon-swiper {
  max-width: 300rem;
  max-height: 400rem;
  border: var(--neon-border);
  overflow: auto;

  p {
    padding: var(--neon-space-16);
  }
}
</style>
