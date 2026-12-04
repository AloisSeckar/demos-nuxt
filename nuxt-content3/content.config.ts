// this file should exist to avoid startup warning
// https://content.nuxt.com/docs/getting-started/installation#create-your-first-collection

import { defineContentConfig, defineCollection, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    content: defineCollection({
      type: 'page',
      source: '**/*.md',
      // you can define extra meta-data in `---` blocks of markdown files
      // https://content.nuxt.com/docs/files/markdown#define-a-collection
      schema: z.object({
        // title and description are automatically available
        date: z.string(),
      }),
    }),
  },
})
