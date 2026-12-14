import type SMVSlider from './SMVSlider';
import type { SMVLazyImage } from './SMVContent';
import type { SMVEventName, SMVEventHandler } from './SMVEvents';
import type { SMVSlideInfo } from './SMVSlider';

/** Returned by `on()`. Call it to unsubscribe; it returns `false` when there was nothing to remove. */
export type SMVUnsubscribe = () => boolean;

/** Read-only item passed to viewer filters. */
export type SMVFilterItem = SMVSlideInfo;

export type SMVFilter = (viewerId: string, items: SMVFilterItem[]) => SMVFilterItem[];

export interface ViewerFilters {
    /** Adds a filter. `first: true` runs it before the filters already added. */
    add: (callback: SMVFilter, first?: boolean) => void;
    remove: (callback: SMVFilter) => void;
    removeAll: () => void;
}

type Target = string | Element;

interface Events {
    on: <N extends SMVEventName>(eventName: N, fn: SMVEventHandler<N>) => SMVUnsubscribe;
    /** Without `fn` removes every handler of the event. */
    off: <N extends SMVEventName>(eventName: N, fn?: SMVEventHandler<N>) => void;
}

export interface Viewer extends Events {
    start: (query?: Target, context?: Element | Document) => void;
    stop: (query?: Target, context?: Element | Document) => void;
    getInstance: (query: Target, context?: Element | Document) => SMVSlider | null;
    /** @deprecated does nothing */
    refresh: () => void;
    filters: ViewerFilters;
}

export interface LazyImage extends Events {
    start: (query?: Target, context?: Element | Document) => void;
    stop: (query?: Target, context?: Element | Document) => void;
    getInstance: (query: Target, context?: Element | Document) => SMVLazyImage | null;
    /** @deprecated does nothing */
    refresh: () => void;
}

/** The global `window.Sirv` object. */
export interface SMV extends Events {
    readonly version: string;
    readonly build: string;

    lazyimage: LazyImage;
    viewer: Viewer;

    /** Starts every `.Sirv` element matched (ignores `autostart`). */
    start: (query?: Target, context?: Element | Document) => void;
    stop: (query?: Target, context?: Element | Document) => void;
    getInstance: (query: Target, type?: 'viewer' | 'lazyimage', context?: Element | Document) => SMVSlider | SMVLazyImage | null;

    /** @deprecated does nothing */
    refresh: () => void;
    /** Calls `callback` straight away; kept for backwards compatibility. */
    whenReady: (callback: () => void) => void;
    /** Calls `callback` straight away; kept for backwards compatibility. */
    whenLoaded: (callback: () => void) => void;
}

export type { SMV as default };
