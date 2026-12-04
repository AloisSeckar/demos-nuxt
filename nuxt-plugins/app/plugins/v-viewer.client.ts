// import the stuff you want to use from 3rd party package
// it is also possible to load assets etc.
import { Viewer, useViewer } from 'v-viewer'

// https://nuxt.com/docs/4.x/directory-structure/app/plugins
export default defineNuxtPlugin((nuxtApp) => {
  // `nuxtApp` is Nuxt application context that can automatically be passed into plugin's callback
  // `vueApp` exposes the underlying Vue 3 application context

  // method `vueApp.component()` can be used for global component registration
  nuxtApp.vueApp.component('VueViewer', Viewer)

  // `provide()` exposes the composable as `useNuxtApp().$useViewer`
  nuxtApp.provide('useViewer', useViewer)
})
