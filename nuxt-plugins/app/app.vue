<template>
  <div>
    <h1>nuxt-plugin</h1>
    <div>How to use plugins in Nuxt</div>
    <div><a href="https://nuxt.com/docs/4.x/directory-structure/server#server-plugins">Nitro plugin</a> runs on server startup (see server-side console output)</div>
    <div><a href="https://github.com/mirari/v-viewer">v-viewer</a> is then added through a client plugin to be used here</div>

    <!-- v-viewer component incorporated into page -->
    <!-- this has to be client-only because of hydraton mismatch -->
    <h2>v-viewer gallery</h2>
    <ClientOnly>
      <VueViewer class="images clearfix">
        <img
          v-for="src in images"
          :key="src"
          :src="src"
          class="image"
        >
      </VueViewer>
    </ClientOnly>

    <!-- click to open v-viewer as modal overlay with extra functions -->
    <div>
      Click each image or
      <button @click="viewer?.show()">
        Click this button
      </button>
      to open v-viewer API
    </div>

    <div class="footer">
      Sample images by <a href="https://unsplash.com/">https://unsplash.com/</a>
    </div>
  </div>
</template>

<script setup>
const images = ['01.jpg', '02.jpg', '03.jpg', '04.jpg', '05.jpg']

// because `v-viewer.client.ts` is a client-side plugin,
// `useViewer` is only available on the client side and not in SSR
const viewer = import.meta.client ? useNuxtApp().$useViewer({ images }) : undefined
</script>

<style>
.image {
  width: 200px;
  height: 150px;
  cursor: pointer;
  margin: 5px;
  display: inline-block;
}

.footer {
  margin-top: 15px;
  font-size: 12px;
}
</style>
