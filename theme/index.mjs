// Shared VitePress theme for the Zarr websites. A site uses it as is:
//
//   export { default } from '@zarr-developers/vitepress-theme/theme'
//
// or extends it with its own layout slots and components:
//
//   import ZarrTheme from '@zarr-developers/vitepress-theme/theme'
//   export default { extends: ZarrTheme, enhanceApp({ app }) { ... } }

import DefaultTheme from 'vitepress/theme'
import './style.css'

/** @type {import('vitepress').Theme} */
export default {
  extends: DefaultTheme,
}
