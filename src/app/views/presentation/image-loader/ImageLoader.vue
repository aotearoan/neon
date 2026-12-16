<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel" class="image-loader">
    <template #default>
      <neon-card>
        <neon-card-body>
          <p>
            NeonImageLoader is a component for rendering loading & error states for an image while asynchronously
            loading the image in the background.
            <br />
            Usage: define <em>max-width</em> CSS property on the NeonImageLoader component to control the size of the
            rendered image in relation to the provided width & height used for calculating the aspect ratio. To use the
            object-fit property also define a CSS height property and therefore the width/height component properties
            are not required.
          </p>
        </neon-card-body>
        <neon-card-body>
          <neon-stack gap="l">
            <h2 class="neon-h3">Neon Image Loader examples</h2>
            <neon-stack gap="s">
              <h3 class="neon-h3">Portrait</h3>
              <neon-inline class="image-loader__images" gap="l">
                <neon-image-loader
                  :delay="3000"
                  :height="800"
                  :src="portraitImage"
                  :width="523"
                  alt="Portrait image with aspect ratio"
                  class="image-loader__image"
                />
                <neon-image-loader
                  :delay="3000"
                  :src="portraitImage"
                  alt="Portrait image without aspect ratio"
                  class="image-loader__image"
                />
              </neon-inline>
              <br />
              <editor v-model="portraitTemplate" />
            </neon-stack>
            <neon-stack gap="s">
              <h3 class="neon-h3">Landscape</h3>
              <neon-inline class="image-loader__images" gap="l">
                <neon-image-loader
                  :delay="3000"
                  :height="502"
                  :src="landscapeImage"
                  :width="750"
                  alt="Landscape image with aspect ratio"
                  class="image-loader__image"
                />
                <neon-image-loader
                  :delay="3000"
                  :src="landscapeImage"
                  alt="Landscape image without aspect ratio"
                  class="image-loader__image"
                />
              </neon-inline>
              <br />
              <editor v-model="landscapeTemplate" />
            </neon-stack>
            <neon-stack gap="s">
              <h3 class="neon-h3">Error state</h3>
              <neon-inline class="image-loader__images" gap="l">
                <neon-image-loader
                  :delay="3000"
                  :height="502"
                  :src="errorImage"
                  :width="750"
                  alt="Landscape image with aspect ratio"
                  class="image-loader__image"
                />
                <neon-image-loader
                  :delay="3000"
                  :src="errorImage"
                  alt="Landscape image without aspect ratio"
                  class="image-loader__image"
                />
              </neon-inline>
            </neon-stack>
            <neon-stack gap="s">
              <h3 class="neon-h3">Object fit contain</h3>
              <neon-inline class="image-loader__images" gap="l">
                <neon-image-loader
                  :delay="3000"
                  :src="portraitImage"
                  alt="Portrait image with objet fit contain"
                  class="image-loader__image-fixed"
                  object-fit="contain"
                />
                <neon-image-loader
                  :delay="3000"
                  :src="landscapeImage"
                  alt="Landscape image with objet fit contain"
                  class="image-loader__image-fixed"
                  object-fit="contain"
                />
              </neon-inline>
              <br />
              <editor v-model="containTemplate" />
            </neon-stack>
            <neon-stack gap="s">
              <h3 class="neon-h3">Object fit cover</h3>
              <neon-inline class="image-loader__images" gap="l">
                <neon-image-loader
                  :delay="3000"
                  :src="portraitImage"
                  alt="Portrait image with objet fit cover"
                  class="image-loader__image-fixed"
                  object-fit="cover"
                />
                <neon-image-loader
                  :delay="3000"
                  :src="landscapeImage"
                  alt="Landscape image with objet fit cover"
                  class="image-loader__image-fixed"
                  object-fit="cover"
                />
              </neon-inline>
              <br />
              <editor v-model="coverTemplate" />
            </neon-stack>
          </neon-stack>
        </neon-card-body>
      </neon-card>
    </template>
  </component-documentation>
</template>

<script lang="ts" src="./ImageLoader.ts"></script>
