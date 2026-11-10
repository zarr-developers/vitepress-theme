// A minimal site using the package, built in CI to check that it works.
import { defineConfig } from 'vitepress'
import { zarrConfig } from '../../config.mjs'

export default defineConfig({
  extends: zarrConfig({
    site: 'extensions',
    title: 'Example',
    description: 'A site built with @zarr-developers/vitepress-theme.',
    repo: 'zarr-developers/vitepress-theme',
  }),
  themeConfig: {
    sidebar: [{ text: 'Home', link: '/' }],
  },
})
