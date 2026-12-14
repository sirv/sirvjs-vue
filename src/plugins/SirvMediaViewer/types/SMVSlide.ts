import type { ModelOptions, SpinOptions, VideoOptions, ZoomOptions } from './SMVOptions';

/** Options of one slide: the options of its content type, without the `spin.` / `zoom.` / … prefix. */
export type SMVSlideOptions = SpinOptions | ZoomOptions | VideoOptions | ModelOptions;

/**
 * Slide type for the `slides` prop.
 * - `zoom`: image with zoom (default for image URLs);
 * - `image`: plain image without zoom;
 * - `static`: static image (no responsive resizing);
 * - `html`: `src` is an HTML string;
 * - `spin`, `video`, `youtube`, `vimeo`, `model`: sirv.js detects them from the URL,
 *   the value is accepted for readability and for compatibility with 1.x.
 */
export type SMVSlideType = 'zoom' | 'image' | 'static' | 'html' | 'spin' | 'video' | 'youtube' | 'vimeo' | 'model';

/** One item of the `slides` prop of `<sirv-media-viewer>`. */
export interface SMVSlide {
    src?: string
    type?: SMVSlideType
    id?: string
    /** Slide options (`data-options`), e.g. `{ mode: 'deep' }` for a zoom slide. */
    dataOptions?: SMVSlideOptions | string
    /** Slide options for mobile devices (`data-mobile-options`). */
    dataMobileOptions?: SMVSlideOptions | string
    /** `'start'` or `'end'`: pins the thumbnail to the start or end of the thumbnails bar. */
    dataPinned?: 'start' | 'end'
    dataThumbnailImage?: string
    dataThumbnailHtml?: string
    dataDisabled?: boolean
    dataSwipeDisabled?: boolean
    dataHiddenSelector?: boolean
    /** Group name(s), used by `enableGroup()` / `disableGroup()` / `switchGroup()`. */
    dataGroup?: string | string[]
    /** Hotspots: data object/array, or the name of a global variable that holds them. */
    dataHotspots?: object | object[] | string
    /** `.usdz` file for AR Quick Look on iOS (model slides). */
    dataIosSrc?: string
    title?: string
    alt?: string
    description?: string
    /** @deprecated use `type: 'static'` */
    staticImage?: boolean
}

export type { SMVSlide as default };
