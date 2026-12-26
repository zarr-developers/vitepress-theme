// @ts-check
// Shared VitePress config for the Zarr websites. Each site extends it:
//
//   import { defineConfig } from 'vitepress'
//   import { zarrConfig } from '@zarr-developers/vitepress-theme/config'
//
//   export default defineConfig({
//     extends: zarrConfig({ site: 'extensions', ... }),
//     themeConfig: { sidebar: ... },
//   })
//
// This file is loaded by Node directly (VitePress doesn't bundle config
// imports from node_modules), so it must stay plain JavaScript.

/** @typedef {import('vitepress').UserConfig<import('vitepress').DefaultTheme.Config>} ZarrUserConfig */
/** @typedef {import('vitepress').DefaultTheme.NavItem} NavItem */

const PACKAGE_NAME = '@zarr-developers/vitepress-theme'

/** The Zarr websites built with this package, by the `site` key. */
export const SITES = {
  'zarr.dev': 'https://zarr.dev',
  extensions: 'https://extensions.zarr.dev',
  zeps: 'https://zarr.dev/zeps',
}

/**
 * The top nav shared by all sites. `site` names which site a link belongs to;
 * links without one are external.
 *
 * @type {Array<{ text: string, site?: keyof typeof SITES, link?: string, items?: Array<{ text: string, site?: keyof typeof SITES, link: string }> }>}
 */
const NAV = [
  { text: 'Implementations', site: 'zarr.dev', link: '/implementations' },
  { text: 'Datasets', site: 'zarr.dev', link: '/datasets' },
  { text: 'Adopters', site: 'zarr.dev', link: '/adopters' },
  {
    text: 'Community',
    items: [
      { text: 'Overview', site: 'zarr.dev', link: '/community' },
      { text: 'Affiliated Projects', site: 'zarr.dev', link: '/affiliated-projects' },
      { text: 'Office Hours', site: 'zarr.dev', link: '/office-hours' },
      { text: 'ZEPs', site: 'zeps', link: '/' },
      { text: 'Slides', site: 'zarr.dev', link: '/slides' },
    ],
  },
  {
    text: 'Resources',
    items: [
      { text: 'Specification', link: 'https://zarr-specs.readthedocs.io/' },
      { text: 'Extensions', site: 'extensions', link: '/' },
      { text: 'Documentation', link: 'https://zarr.readthedocs.io/en/stable/' },
      { text: 'Conventions', site: 'zarr.dev', link: '/conventions' },
      { text: 'Blog', link: 'https://zarr.dev/blog/' },
    ],
  },
]

/**
 * Resolves a nav link as seen from `current`: links within the current site
 * stay relative; links to another Zarr site become absolute but open in the
 * same tab without the external-link icon, so the sites feel like one.
 *
 * @param {{ text: string, site?: keyof typeof SITES, link?: string, items?: any[] }} item
 * @param {keyof typeof SITES} current
 * @returns {NavItem}
 */
function resolveNavItem(item, current) {
  if (item.items) {
    const items = item.items.map((i) => resolveNavItem(i, current))
    // VitePress highlights a menu only by its own activeMatch, not its items'.
    const activeMatch = items.map((i) => 'activeMatch' in i && i.activeMatch).find(Boolean)
    return activeMatch ? { text: item.text, items, activeMatch } : { text: item.text, items }
  }
  const { text, site, link = '/' } = item
  // A link to the root of the current site, like Extensions on
  // extensions.zarr.dev, stays highlighted on all of its pages.
  if (site === current) return link === '/' ? { text, link, activeMatch: '^/' } : { text, link }
  if (!site) return { text, link }
  return { text, link: SITES[site] + link, target: '_self', noIcon: true }
}

const BLUESKY_ICON =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 530"><path d="M135.72 44.03C202.216 93.951 273.74 195.17 300 249.49c26.262-54.316 97.782-155.54 164.28-205.46C512.26 8.009 590-19.862 590 68.825c0 17.712-10.155 148.79-16.111 170.07-20.703 73.984-96.144 92.854-163.25 81.433 117.3 19.964 147.14 86.092 82.697 152.22-122.39 125.59-175.91-31.511-189.63-71.766-2.514-7.38-3.69-10.832-3.708-7.896-.017-2.936-1.193.516-3.707 7.896-13.714 40.255-67.233 197.36-189.63 71.766-64.444-66.128-34.605-132.26 82.697-152.22-67.108 11.421-142.55-7.45-163.25-81.433C20.15 217.612 9.997 86.535 9.997 68.825c0-88.687 77.742-60.816 125.72-24.795z" fill="currentColor"/></svg>'
const ZULIP_ICON =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12c0 1.81.49 3.51 1.34 4.97L2 22l5.16-1.35A9.95 9.95 0 0 0 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2z" fill="currentColor"/></svg>'

/**
 * @param {object} options
 * @param {keyof typeof SITES} options.site Which Zarr site this is; decides the nav and URLs.
 * @param {string} options.title Site title, also used for social previews.
 * @param {string} options.description Site description, also used for social previews.
 * @param {string} options.repo GitHub repo of the site, e.g. 'zarr-developers/zarr-extensions',
 *   for the "Edit this page" links.
 * @param {string} [options.github] Where the GitHub icon points. Defaults to the repo.
 * @returns {ZarrUserConfig}
 */
export function zarrConfig({ site, title, description, repo, github = `https://github.com/${repo}` }) {
  const url = SITES[site]
  // Icons and the logo live in zarr.dev's public/ folder; other sites load them from there.
  const asset = (/** @type {string} */ path) => (site === 'zarr.dev' ? path : `https://zarr.dev${path}`)

  return {
    title,
    description,
    cleanUrls: true,
    lastUpdated: true,
    // Without the trailing slash, the sitemap would drop the path of a site like zarr.dev/zeps.
    sitemap: { hostname: `${url}/` },
    head: [
      ['link', { rel: 'icon', type: 'image/x-icon', href: asset('/favicon.ico') }],
      ['link', { rel: 'icon', type: 'image/png', sizes: '16x16', href: asset('/favicon-16x16.png') }],
      ['link', { rel: 'icon', type: 'image/png', sizes: '32x32', href: asset('/favicon-32x32.png') }],
      ['link', { rel: 'apple-touch-icon', sizes: '180x180', href: asset('/apple-touch-icon.png') }],
      ['link', { rel: 'mask-icon', href: asset('/safari-pinned-tab.svg'), color: '#5bbad5' }],
      ['meta', { name: 'theme-color', content: '#ffffff' }],
      ['meta', { property: 'og:type', content: 'website' }],
      ['meta', { property: 'og:site_name', content: title }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: description }],
      ['meta', { property: 'og:image', content: 'https://zarr.dev/android-chrome-512x512.png' }],
      ['meta', { property: 'og:url', content: `${url}/` }],
      ['meta', { name: 'twitter:card', content: 'summary' }],
      ['meta', { name: 'twitter:title', content: title }],
      ['meta', { name: 'twitter:description', content: description }],
      ['meta', { name: 'twitter:image', content: 'https://zarr.dev/android-chrome-512x512.png' }],
      ['script', { async: '', src: 'https://www.googletagmanager.com/gtag/js?id=G-BCRR9QE7Z0' }],
      ['script', {}, `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-BCRR9QE7Z0');`],
    ],
    vite: {
      // The theme ships CSS, which Node can't import during the server build.
      ssr: { noExternal: [PACKAGE_NAME] },
    },
    themeConfig: {
      logo: asset('/android-chrome-192x192.png'),
      search: { provider: 'local' },
      nav: NAV.map((item) => resolveNavItem(item, site)),
      socialLinks: [
        { icon: { svg: BLUESKY_ICON }, link: 'https://bsky.app/profile/zarr.dev', ariaLabel: 'Bluesky' },
        { icon: 'mastodon', link: 'https://fosstodon.org/@zarr' },
        { icon: 'github', link: github },
        { icon: { svg: ZULIP_ICON }, link: 'https://ossci.zulipchat.com/', ariaLabel: 'Zulip' },
      ],
      editLink: {
        pattern: `https://github.com/${repo}/edit/main/:path`,
        text: 'Edit this page on GitHub',
      },
      footer: {
        copyright: 'Copyright © Zarr contributors',
      },
    },
  }
}
