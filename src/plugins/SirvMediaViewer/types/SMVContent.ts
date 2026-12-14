/**
 * APIs of the content inside a viewer item (`viewer.child(i).content`, or `.spin`, `.zoom`, …)
 * and of a lazy image. Members are getters or methods defined with `Object.defineProperties`,
 * so they are not enumerable: don't spread these objects or wrap them in `reactive()`,
 * keep them in `shallowRef()` / `markRaw()`.
 */

/** Members shared by every content type. */
export interface SMVContentBase {
    readonly id: string;
    readonly url: string;
    readonly title: string;
    readonly description: string;
    readonly node: HTMLElement | null;
    isReady: () => boolean;
    resize: () => boolean;
    getOptions: () => Readonly<Record<string, unknown>>;
    /** The item (slide) this content belongs to. */
    parent: () => import('./SMVSlider').SMVItem;
}

export interface SMVHotspotVisibility {
    popup?: boolean;
    tooltip?: boolean;
    pointer?: boolean;
}

export interface SMVHotspots {
    add: (data: object | object[]) => unknown;
    remove: (index: number | string) => unknown;
    removeAll: () => unknown;
    list: () => HTMLElement[];
    setVisibility: (index: number | string, state: SMVHotspotVisibility) => unknown;
    enable: () => unknown;
    disable: () => unknown;
}

export interface SMVWithHotspots {
    hotspots: SMVHotspots;
    /** @deprecated use `hotspots.add()` */
    addHotspot: (data: object | object[]) => unknown;
    /** @deprecated use `hotspots.remove()` */
    removeHotspot: (index: number | string) => unknown;
    /** @deprecated use `hotspots.removeAll()` */
    removeAllHotspots: () => unknown;
    /** @deprecated use `hotspots.list()` */
    getHotspots: () => HTMLElement[];
}

export interface SMVZoomable {
    zoomIn: (force?: boolean) => boolean;
    zoomOut: (force?: boolean) => boolean;
    isZoomed: () => boolean;
}

export type SMVImage = SMVContentBase & SMVWithHotspots;

export type SMVZoom = SMVContentBase & SMVWithHotspots & SMVZoomable;

export interface SMVSpin extends SMVContentBase, SMVWithHotspots, SMVZoomable {
    isInitialized: () => boolean;
    play: (duration?: number, type?: 'row' | 'sphere' | 'full' | 'helix') => boolean;
    pause: () => boolean;
    rotate: (columns: number, rows?: number) => boolean;
    rotateX: (frame: number) => boolean;
    rotateY: (frame: number) => boolean;
    jump: (rows: number) => boolean;
    jumpRows: (row: number) => boolean;
    jumpCols: (column: number) => boolean;
    /** 1-based row and column of the frame on screen, `null` until ready. */
    currentFrame: () => { row: number, column: number } | null;
}

export interface SMVVideo extends SMVContentBase {
    setCurrentTime: (time: number) => void;
    getCurrentTime: () => number;
}

/** A `[r, g, b, a]` array (0–1) or a CSS colour string. */
export type SMVColor = [number, number, number, number] | string;

export interface SMVModelMaterial {
    setColor: (color: SMVColor) => void;
    setTexture: (texture: unknown) => void;
    setMetallicFactor: (value: number) => void;
    setRoughnessFactor: (value: number) => void;
    setMetallicTexture: (texture: unknown) => void;
}

export interface SMVModel extends SMVContentBase {
    animationPlay: (options?: object) => void;
    animationPause: () => void;
    changeAnimation: (name: string) => void;
    getAnimationName: () => string;
    isAnimationPaused: () => boolean;
    setAnimationTimeScale: (timeScale: number) => void;
    getAvailableAnimations: () => string[];
    createTexture: (uri: string, type?: string) => Promise<unknown>;
    getMaterial: (nameOrIndex: string | number) => SMVModelMaterial | null;
}

/** YouTube, Vimeo, `<video>` and HTML slides only have the base members. */
export type SMVGenericContent = SMVContentBase;

export interface SMVLazyImage {
    readonly id: string;
    readonly url: string;
    readonly node: HTMLElement;
    isReady: () => boolean;
    resize: () => boolean;
    getOptions: () => Readonly<Record<string, unknown>>;
}

export type { SMVLazyImage as default };
