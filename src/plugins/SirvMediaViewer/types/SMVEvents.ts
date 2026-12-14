import type SMVSlider from './SMVSlider';
import type { SMVItem } from './SMVSlider';
import type {
    SMVGenericContent, SMVImage, SMVLazyImage, SMVModel, SMVSpin, SMVVideo, SMVZoom
} from './SMVContent';

/**
 * Handlers receive a copy of the relevant API object with an extra `type` getter
 * (the event name). There is no `event` field with raw player data.
 */
export type SMVEventPayload<T> = T & { readonly type: string };

/** Event name → the API the handler receives. */
export interface SMVEventMap {
    'viewer:ready': SMVSlider
    /** Also fired when a video item enters/leaves its own fullscreen. */
    'viewer:fullscreenIn': SMVSlider
    'viewer:fullscreenOut': SMVSlider
    'viewer:beforeSlideIn': SMVItem
    'viewer:beforeSlideOut': SMVItem
    'viewer:afterSlideIn': SMVItem
    'viewer:afterSlideOut': SMVItem
    'viewer:enableItem': SMVItem
    'viewer:disableItem': SMVItem
    'viewer:itemInit': SMVItem
    'viewer:itemReady': SMVItem
    'viewer:thumbnailClick': SMVItem
    'viewer:thumbnailHover': SMVItem
    'viewer:stats': SMVSlider

    'spin:init': SMVSpin
    'spin:ready': SMVSpin
    'spin:rotate': SMVSpin
    'spin:rotateEnd': SMVSpin
    'spin:zoomIn': SMVSpin
    'spin:zoomOut': SMVSpin

    'zoom:init': SMVZoom
    'zoom:ready': SMVZoom
    'zoom:zoomIn': SMVZoom
    'zoom:zoomOut': SMVZoom

    'image:init': SMVImage
    'image:ready': SMVImage
    'staticimage:init': SMVImage
    'staticimage:ready': SMVImage

    'video:init': SMVVideo
    'video:ready': SMVVideo
    'video:play': SMVVideo
    'video:pause': SMVVideo
    'video:resume': SMVVideo
    'video:end': SMVVideo
    'video:seek': SMVVideo

    'model:init': SMVModel
    'model:ready': SMVModel
    'model:play': SMVModel
    'model:pause': SMVModel
    'model:loop': SMVModel
    'model:finished': SMVModel

    'youtube:init': SMVGenericContent
    'youtube:ready': SMVGenericContent
    'vimeo:init': SMVGenericContent
    'vimeo:ready': SMVGenericContent
    'htmlvideo:init': SMVGenericContent
    'htmlvideo:ready': SMVGenericContent
    'html:init': SMVGenericContent
    'html:ready': SMVGenericContent

    'lazyimage:onLoad': SMVLazyImage
}

export type SMVEventName = keyof SMVEventMap;

export type SMVEventHandler<N extends SMVEventName> = (event: SMVEventPayload<SMVEventMap[N]>) => void;

/**
 * Map of optional handlers, handy for keeping subscriptions.
 * @deprecated kept for compatibility with 1.x; use `SMVEventMap` / `SMVEventHandler`.
 */
export type SMVEvents = { [N in SMVEventName]?: SMVEventHandler<N> | (() => boolean) };

export type { SMVEvents as default };
