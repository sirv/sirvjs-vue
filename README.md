# Vue components for Sirv.js

[![Test](https://github.com/sirv/sirvjs-vue/actions/workflows/test.yml/badge.svg?branch=master)](https://github.com/sirv/sirvjs-vue/actions/workflows/test.yml)

Vue 3 components for [Sirv Media Viewer](https://sirv.com/help/articles/sirv-media-viewer/) and [Sirv lazy images](https://sirv.com/help/articles/responsive-images-smv/), with TypeScript types for the whole sirv.js API.

Requires Vue 3.5 or later. Upgrading from 1.x? See [CHANGELOG.md](CHANGELOG.md).

## Install

```
npm install @sirv/sirvjs-vue
```

sirv.js itself is loaded from Sirv's CDN, either with a tag in your HTML (usually before `</head>`):

```html
<script src="https://scripts.sirv.com/sirvjs/v3/sirv.js"></script>
```

or from code with [`loadScript()`](#loadscript). Don't bundle sirv.js: it loads its styles and modules from the same CDN folder.

## Register the plugin

```ts
import { createApp } from 'vue';
import SirvjsVue from '@sirv/sirvjs-vue';
import App from './App.vue';

createApp(App)
    .use(SirvjsVue)
    .mount('#app');
```

This registers `<SirvMediaViewer>` / `<sirv-media-viewer>` and `<SirvImage>` / `<sirv-image>` globally and adds `this.$smv` (`window.Sirv`, `undefined` until sirv.js has loaded).
The components can also be imported one by one:

```ts
import { SirvMediaViewer, SirvImage } from '@sirv/sirvjs-vue';
```

## Sirv Media Viewer

```vue
<sirv-media-viewer
    :slides="[
        'https://demo.sirv.com/demo/snug/teal-b-throw.jpg',
        'https://demo.sirv.com/demo/snug/teal.spin',
        { src: 'https://demo.sirv.com/demo/snug/unpacked.jpg', type: 'image' }
    ]"
    :options="{ thumbnails: { position: 'left' }, fullscreen: { enable: false } }"
/>
```

| Prop | Type | |
|---|---|---|
| `slides` | `Array<string \| SMVSlide>` | Slides. A string is a URL. See [slide properties](#slide-properties). |
| `options` | `ViewerOptions \| string` | [Viewer options](https://sirv.com/help/articles/sirv-media-viewer/), as an object or a `data-options` string. A `data-options="…"` attribute works too. |
| `mobile-options` | `ViewerOptions \| string` | Options for mobile devices (`data-mobile-options`). |
| `breakpoints` | `ViewerBreakpoint[] \| string` | Options by screen size (`data-breakpoints`): an array, a JSON string or the name of a global variable. |
| `data-src` | `string` | A `.view` file (smart gallery), or a single spin, image, video or model URL. Overrides `slides`. |
| `id` | `string` | Viewer id. A unique id is generated when it's left out. |

Slides can also be written as children, in sirv.js markup:

```vue
<sirv-media-viewer data-options="fullscreen.enable:false">
    <img data-src="https://demo.sirv.com/demo/snug/teal-b-throw.jpg">
    <div data-src="https://demo.sirv.com/demo/snug/teal.spin"></div>
</sirv-media-viewer>
```

**Updates.** A change to `slides`, `options`, `mobile-options`, `breakpoints`, `data-src` or `id` rebuilds the viewer.
Children written in the slot are read once; to change them, change the component's `key`.

**Starting.** The viewer starts as soon as it is mounted and sirv.js is on the page (it waits for sirv.js if needed).
With `autostart: 'visible'` or `'created'` in the options, sirv.js decides when to start it instead.

### Slide properties

| Property | Type | |
|---|---|---|
| `src` | `string` | URL, or HTML for `html` slides. |
| `type` | `string` | `zoom` (default for images), `image` (no zoom), `static`, `html`. Spins, videos, YouTube, Vimeo and 3D models are detected from the URL. |
| `id` | `string` | Slide id. |
| `dataOptions` | `object \| string` | Slide options, e.g. `{ mode: 'deep' }` for a zoom slide. |
| `dataMobileOptions` | `object \| string` | Slide options on mobile devices. |
| `dataThumbnailImage` | `string` | Custom thumbnail image. |
| `dataThumbnailHtml` | `string` | Custom thumbnail HTML. |
| `dataDisabled` | `boolean` | Disable the slide. |
| `dataSwipeDisabled` | `boolean` | Disable swiping on the slide. |
| `dataHiddenSelector` | `boolean` | Hide the slide's thumbnail. |
| `dataPinned` | `'start' \| 'end'` | Pin the thumbnail to the start or end of the thumbnails bar. |
| `dataGroup` | `string \| string[]` | Groups for `enableGroup()` / `disableGroup()` / `switchGroup()`. |
| `dataHotspots` | `object \| object[] \| string` | Hotspots, or the name of a global variable that holds them. |
| `dataIosSrc` | `string` | `.usdz` file for AR on iOS (3D models). |
| `title`, `alt`, `description` | `string` | Slide texts. |

HTML slides render `src` with `v-html`: pass only markup you trust, never text that users typed.

## Lazy image

```vue
<sirv-image data-src="https://demo.sirv.com/demo/snug/teal-b-throw.jpg" alt="Teal sofa" />
<sirv-image data-bg-src="https://demo.sirv.com/demo/snug/teal-b-throw.jpg" :options="{ fit: 'cover' }" />
```

| Prop | Type | |
|---|---|---|
| `data-src` | `string` | Image URL. |
| `data-bg-src` | `string` | Background image URL. Renders a `<div>` and overrides `data-src`. |
| `options` | `LazyImageOptions \| string` | [Lazy image options](https://sirv.com/help/articles/responsive-images-smv/). |
| `alt` | `string` | Alternative text. |
| `id` | `string` | Image id. A unique id is generated when it's left out. |

## Events and API

`window.Sirv` is fully typed. Event handlers receive the matching API object:

```vue
<script setup lang="ts">
import { onBeforeUnmount, shallowRef } from 'vue';
import { whenSirv, type SMVSlider } from '@sirv/sirvjs-vue';

// sirv.js API objects are not plain objects: keep them in shallowRef(), not ref()/reactive().
const viewer = shallowRef<SMVSlider | null>(null);
const unsubscribe: Array<() => boolean> = [];

const cancel = whenSirv((sirv) => {
    unsubscribe.push(
        sirv.on('viewer:ready', (e) => {
            if (e.id === 'my-viewer') {
                viewer.value = e;
            }
        }),
        sirv.on('viewer:afterSlideIn', (item) => console.log(item.index, item.component))
    );
});

onBeforeUnmount(() => {
    cancel();
    unsubscribe.forEach((off) => off());
});
</script>
```

`whenSirv(callback)` calls `callback` with `window.Sirv` as soon as sirv.js is available and returns a function that cancels the wait.

Main types: `SMV` (`window.Sirv`), `SMVSlider` (viewer), `SMVItem` (slide), `SMVSpin`, `SMVZoom`, `SMVVideo`, `SMVModel`, `SMVLazyImage`,
`SMVEventMap` (event name → payload), `ViewerOptions`, `LazyImageOptions`, `SMVSlide`.

## loadScript

Adds the sirv.js `<script>` to the page once and resolves with `window.Sirv`.

```ts
import { loadScript } from '@sirv/sirvjs-vue';

loadScript().then((sirv) => {
    // sirv.js is ready
});
```

`loadScript([attrs], [parentNode]): Promise<SMV>`

- `attrs`: attributes for the `<script>` element, e.g. `{ 'data-foo': 'bar', defer: true }` (`true` adds an empty attribute, `false` skips it).
- `parentNode`: where to append the script, `document.head` by default.

Resolves straight away if sirv.js is already on the page. If loading fails the promise rejects, and a later call tries again.
In SSR, call it on the client only (for example in `onMounted`).

## Without a bundler

```html
<script src="https://scripts.sirv.com/sirvjs/v3/sirv.js"></script>
<script src="https://unpkg.com/vue@3/dist/vue.global.prod.js"></script>
<script src="https://unpkg.com/@sirv/sirvjs-vue@2"></script>
<script>
    Vue.createApp({}).use(SirvjsVue.default).mount('#app');
</script>
```

## Development

```
npm install
npm run dev         # demo app
npm test            # unit tests (Vitest)
npm run lint
npm run typecheck
npm run build       # library into dist/
npm run build:demo  # demo into demo-dist/
```

The demo uses relative paths, so the contents of `demo-dist/` can be uploaded to any folder.

[Examples](https://test1.sirv.com/sergey/sirvjs-vue/index.html)
