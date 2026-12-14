# Changelog

## 2.0.0

Brought in line with sirv.js 3.26 and moved to a current toolchain.

### Breaking changes

- `vue` is now a peer dependency (`^3.5`); `vue-router`, `core-js` and `load-script2` are no longer installed with the package.
- Node.js 22.12 or later is needed to build the package (consumers aren't affected).
- The package is built with Vite: ESM `dist/index.js`, UMD `dist/index.umd.cjs`, types in `dist/types/`. Imports through the package name keep working.
- With the UMD build, install the plugin yourself: `Vue.createApp(…).use(SirvjsVue.default)`. The old automatic install relied on `Vue.use`, which Vue 3 doesn't have, so it never ran.
- `dataPinned` takes `'start'` or `'end'`, as sirv.js does. `'left'` / `'right'` were documented before but never reached sirv.js.
- The unused `dataBgSrc` prop of `<sirv-media-viewer>` is removed.
- The types follow the current sirv.js API. `SMVEvents` is now a mapped type; use `SMVEventMap` and `SMVEventHandler` for new code. `SMVSlide.dataDisabled`, `dataSwipeDisabled` and `dataHiddenSelector` are booleans.

### Fixes

- `dataPinned` was never rendered.
- A slide URL that wasn't a known image extension (`.avif`, an image with `?w=200`, …) became an HTML slide and its URL was shown as text. It's an image slide now, as in sirv.js.
- The components no longer change the `options` and `slides` objects passed to them.
- Changing `slides`, `options` or `data-src` now rebuilds the viewer.
- Generated ids could repeat when several components mounted at once; they are unique now.
- When sirv.js loaded after the component mounted, the viewer never started. The components now wait for sirv.js.
- `this.$smv` was `undefined` when sirv.js loaded after the plugin was installed; it now always returns the current `window.Sirv`.
- A failed `loadScript()` stayed failed for the life of the page; it can now be retried.
- The slide prop validators never ran (the option was misspelt `valdatator`). Props are now checked by the TypeScript types.

### New

- Slide properties: `dataGroup`, `dataHotspots`, `dataMobileOptions`, `dataIosSrc`, `title`, `alt`, `description`, `type: 'static'`.
- `<sirv-media-viewer>` props: `mobile-options`, `breakpoints`; `options` also accepts a string.
- `<sirv-image>`: `alt` prop.
- `whenSirv(callback)` helper; `SirvMediaViewer` and `SirvImage` are exported for local registration.
- Types for every sirv.js API: viewer, items, spin/zoom/video/model/image content, hotspots, filters, all events and all options (layout, a11y, thumbnails `align`/`trigger`, video quality up to 2160p, model `toneMapping`, breakpoints, …).

### Security

- Vue CLI, webpack 4/5, Jest 27 and Babel are replaced with Vite, Vitest and ESLint 10, which clears every open Dependabot alert. `npm audit` reports 0 vulnerabilities.
