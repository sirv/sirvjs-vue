import type { App, Plugin } from 'vue';
import SirvMediaViewer from './components/SirvMediaViewer.vue';
import SirvImage from './components/SirvImage.vue';
import { loadScript, SIRV_SCRIPT_URL } from './loadScript';
import type SMV from './types/SMV';

declare global {
    interface Window {
        Sirv?: SMV
        /** Global SirvOptions object read by sirv.js. */
        SirvOptions?: import('./types/SMVOptions').SMVOptions
    }
}

declare module 'vue' {
    interface ComponentCustomProperties {
        /** `window.Sirv`, or `undefined` until sirv.js has loaded. */
        readonly $smv: SMV | undefined
    }

    interface GlobalComponents {
        SirvMediaViewer: typeof SirvMediaViewer
        SirvImage: typeof SirvImage
    }
}

const SirvjsVue: Plugin = {
    install(app: App) {
        // A getter, so it also works when sirv.js loads after the plugin is installed.
        Object.defineProperty(app.config.globalProperties, '$smv', {
            get: () => (typeof window !== 'undefined' ? window.Sirv : undefined),
            configurable: true
        });

        app.component('SirvMediaViewer', SirvMediaViewer);
        app.component('SirvImage', SirvImage);
    }
};

export { SirvjsVue, SirvMediaViewer, SirvImage, loadScript, SIRV_SCRIPT_URL };
export { whenSirv } from './loadScript';
export { default as optionsToString } from './utils/optionsToString';

export type { SMV, ViewerFilters, SMVFilter, SMVFilterItem, SMVUnsubscribe } from './types/SMV';
export type {
    SMVSlider, SMVItem, SMVItemsSettings, SMVSlideInfo, SMVComponentName
} from './types/SMVSlider';
export type {
    SMVContentBase, SMVImage, SMVZoom, SMVSpin, SMVVideo, SMVModel, SMVModelMaterial,
    SMVGenericContent, SMVLazyImage, SMVHotspots, SMVHotspotVisibility
} from './types/SMVContent';
export type { SMVEventMap, SMVEventName, SMVEventHandler, SMVEventPayload, SMVEvents } from './types/SMVEvents';
export type {
    SMVOptions, ViewerOptions, LazyImageOptions, SpinOptions, ZoomOptions, VideoOptions, ModelOptions,
    ViewerBreakpoint, SMVAutostart
} from './types/SMVOptions';
export type { SMVSlide, SMVSlideType, SMVSlideOptions } from './types/SMVSlide';

export default SirvjsVue;
