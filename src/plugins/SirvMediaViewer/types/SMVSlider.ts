import type {
    SMVContentBase, SMVGenericContent, SMVImage, SMVModel, SMVSpin, SMVVideo, SMVZoom
} from './SMVContent';

/** Content name of a viewer item, as sirv.js reports it. */
export type SMVComponentName =
    | 'html' | 'image' | 'zoom' | 'spin' | 'video' | 'model'
    | 'youtube' | 'vimeo' | 'htmlvideo' | 'staticimage';

/** Read-only item description passed to viewer filters. */
export interface SMVSlideInfo {
    readonly node: HTMLElement;
    readonly id: string;
    readonly type: SMVComponentName;
    readonly url: string | null;
    readonly enabled: boolean;
}

/** Filter for `items()` / `itemsCount()`. */
export interface SMVItemsSettings {
    enabled?: boolean;
    group?: string | string[];
}

/**
 * API of one item (slide) of a viewer: `viewer.child(i)`, `viewer.items()`, item events.
 * Besides `content`, the content API is also reachable under its own name (`item.spin`, `item.zoom`, …).
 */
export interface SMVItem {
    readonly id: string;
    readonly index: number;
    readonly component: SMVComponentName;
    readonly groups: string[];
    readonly thumbnail: HTMLElement | null;
    readonly title: string;
    readonly description: string;
    readonly node: HTMLElement | null;
    readonly content: SMVContentBase | Record<string, never>;
    isDisabled: () => boolean;
    isActive: () => boolean;
    parent: () => SMVSlider;

    readonly spin?: SMVSpin;
    readonly zoom?: SMVZoom;
    readonly image?: SMVImage;
    readonly staticimage?: SMVImage;
    readonly video?: SMVVideo;
    readonly model?: SMVModel;
    readonly youtube?: SMVGenericContent;
    readonly vimeo?: SMVGenericContent;
    readonly htmlvideo?: SMVGenericContent;
    readonly html?: SMVGenericContent;
}

type ItemRef = number | string;

/**
 * Viewer instance API: `Sirv.viewer.getInstance('#id')`, `viewer:ready` events.
 * Every method returns `false`, `0` or `null` until the viewer is ready.
 * Members are not enumerable: keep the object in `shallowRef()` / `markRaw()`.
 */
export interface SMVSlider {
    readonly id: string;
    readonly node: HTMLElement;

    isReady: () => boolean;
    items: (settings?: SMVItemsSettings) => SMVItem[];
    itemsCount: (settings?: SMVItemsSettings) => number;
    disableItem: (index: ItemRef) => boolean;
    enableItem: (index: ItemRef) => boolean;
    /** `only: true` keeps only the items that belong to every listed group. */
    enableGroup: (group: string | string[], only?: boolean) => boolean;
    disableGroup: (group: string | string[], only?: boolean) => boolean;
    switchGroup: (group: string | string[], only?: boolean) => boolean;
    /** `item` is an element or an HTML string whose root is `div`, `img` or `smv-thumbnail`. */
    insertItem: (item: string | Element, index?: number) => boolean;
    removeItem: (index: ItemRef) => boolean;
    removeAllItems: () => boolean;
    jump: (index: ItemRef) => boolean;
    next: () => boolean;
    prev: () => boolean;
    isFullscreen: () => boolean;
    /** Toggles fullscreen. */
    fullscreen: () => boolean;
    child: (index: ItemRef) => SMVItem | null;
    play: (delay?: number) => boolean;
    pause: () => boolean;
    sortItems: (order?: string[] | ((a: SMVItem, b: SMVItem) => number)) => void;
}

export type { SMVSlider as default };
