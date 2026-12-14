/**
 * Option types for Sirv Media Viewer (sirv.js v3, checked against release 3.26.2).
 * Defaults in the comments come from the option schemas in sirv.js.
 * https://sirv.com/help/articles/sirv-media-viewer/
 */

/** `'created'` starts immediately, `'visible'` when scrolled into view, `'off'`/`false` waits for `Sirv.start()`. */
export type SMVAutostart = 'created' | 'visible' | 'off' | false;

export type SMVSpinEffect = 'intro' | 'twitch' | 'spin' | 'momentum' | 'sphere' | 'none' | false;

export type SMVVideoQuality = 360 | 480 | 720 | 1080 | 1440 | 2160;

export type SMVThumbnailsPosition = 'top' | 'left' | 'right' | 'bottom';

export type SMVThumbnailsType = 'square' | 'auto' | 'bullets' | 'grid' | 'crop';

export interface SpinOptions {
    /** default `false` */
    swapSides?: boolean
    /** default `false` */
    wheel?: boolean
    /** default `'load'` */
    initialize?: 'load' | 'hover' | 'click' | 'tap'
    /** default `false` */
    freeDrag?: boolean
    /** default `false` */
    tappingFirst?: boolean
    /** default `0` */
    speed?: number
    /** default `true` */
    showHotspotsInZoom?: boolean

    thumbnail?: {
        /** default `'image'` */
        type?: 'image' | 'gif'
        gifParams?: string
    }

    zoom?: {
        /** default `true` */
        enable?: boolean
        /** default `2.5` */
        ratio?: number | 'max'
        /** default `false` */
        tiles?: boolean
        /** default `true` */
        pan?: boolean
    }

    /** default `3000` */
    inactivity?: number

    autospin?: {
        /** default `false` */
        enable?: boolean
        /** default `'sphere'` */
        type?: 'row' | 'sphere' | 'full' | 'helix'
        /** default `3600` */
        duration?: number
        /** default `3000` */
        resume?: number
    }

    hint?: {
        message?: {
            enable?: boolean
            text?: string
        }
        onStart?: {
            enable?: boolean
            effect?: SMVSpinEffect
        }
        onVisible?: {
            enable?: boolean
            effect?: SMVSpinEffect
        }
        onInactive?: {
            enable?: boolean
            effect?: SMVSpinEffect
        }
    }

    row?: SpinAxisOptions
    column?: SpinAxisOptions
}

export interface SpinAxisOptions {
    start?: number
    loop?: boolean
    increment?: number
    reverse?: boolean
    /** 1–100, default `50` */
    sensitivity?: number
}

export interface ZoomOptions {
    /** default `'inner'` */
    mode?: 'top' | 'left' | 'right' | 'bottom' | 'inner' | 'magnifier' | 'deep'
    /** default `9` */
    margin?: number
    /** default `'auto'` */
    width?: 'auto' | number
    /** default `'auto'` */
    height?: 'auto' | number
    /** default `false` */
    pan?: boolean
    /** default `2.5` (`'max'` in deep mode) */
    ratio?: number | 'max'
    /** default `true` */
    wheel?: boolean
    /** default `false` */
    tiles?: boolean
    /** default `'click'` (`'hover'` for outside modes, `'dblclick'` for inner mode on mobile) */
    trigger?: 'hover' | 'click' | 'dblclick' | 'none' | false
    /** default `true` */
    showHotspotsInZoom?: boolean

    hint?: {
        enable?: boolean
        text?: {
            hover?: string
            click?: string
            dblclick?: string
        }
    }

    map?: {
        /** default `false` */
        enable?: boolean
        /** percent, 0–50, default `25` */
        size?: number
    }
}

/** Used for Sirv videos, YouTube, Vimeo and `<video>` slides. */
export interface VideoOptions {
    /** default `false` */
    autoplay?: boolean
    /** default `false` */
    loop?: boolean
    /** 0–100, default `100` */
    volume?: number
    /** Inject JSON-LD video metadata. default `true` */
    seo?: boolean
    /** default `true` */
    preload?: boolean
    /** Image URL, `false`, or a time in seconds. default `false` */
    thumbnail?: string | number | false
    /** 1–4, default `1` */
    motionFactor?: number
    /** default `true` */
    dynamicAdaptiveStreaming?: boolean
    /** default `false` */
    background?: boolean

    quality?: {
        /** default `360` */
        min?: SMVVideoQuality
        /** default `2160` */
        max?: SMVVideoQuality
    }

    controls?: {
        enable?: boolean
        volume?: boolean
        /** default `false` */
        speed?: boolean
        /** default `false` */
        quality?: boolean
        fullscreen?: boolean
        playButton?: boolean
        playbar?: boolean
    }
}

export interface ModelOptions {
    /** default `true` */
    zoom?: boolean
    /** default `false` */
    preload?: boolean
    camera?: {
        orbit?: string | false
        target?: string | false
    }
    skybox?: {
        image?: string | false
        /** default `'0m'` */
        height?: string
    }
    environmentImage?: string | false
    /** default `'neutral'` */
    toneMapping?: 'neutral' | 'aces' | 'agx' | 'reinhard' | 'cineon' | 'linear' | 'none'
    thumbnail?: string | false
    /** default `1` */
    sensitivity?: number

    autorotate?: {
        /** default `false` */
        enable?: boolean
        /** default `0` */
        delay?: number
        /** default `15` */
        speed?: number
    }

    animation?: {
        autoplay?: boolean
        name?: string | false
        /** default `300` */
        crossfadeDuration?: number
        /** default `1` */
        timeScale?: number
    }

    ar?: {
        /** default `true` */
        enable?: boolean
        zoom?: boolean
        /** default `'floor'` */
        placement?: 'floor' | 'wall'
        xrEnvironment?: boolean
    }

    shadow?: {
        /** 0–100, default `0` */
        intensity?: number
        /** 0–100, default `100` */
        softness?: number
    }

    /** default `1` */
    exposure?: number

    hint?: {
        finger?: boolean
    }
}

export interface ViewerThumbnailsOptions {
    /** default `true` */
    enable?: boolean
    /** default `70` */
    size?: number
    /** default `'bottom'` */
    position?: SMVThumbnailsPosition
    /** default `'square'` */
    type?: SMVThumbnailsType
    /** default `'click'` */
    trigger?: 'click' | 'hover'
    /** default `'center'` */
    align?: 'center' | 'start'
    /** default `false` */
    always?: boolean
    /** CSS selector of an external container, or `false`. */
    target?: string | false
    /** default `true` */
    watermark?: boolean
}

export interface ViewerA11yOptions {
    galleryLabel?: string
    galleryRole?: string
    nextItem?: string
    prevItem?: string
    enterFullscreen?: string
    exitFullscreen?: string
    /** `%{index}` is replaced with the item number. */
    itemLabel?: string
    itemRole?: string
    /** `%{index}` is replaced with the item number. */
    thumbnailLabel?: string
    scrollForward?: string
    scrollBackward?: string
    showThumbnails?: string
    hideThumbnails?: string
    zoomIn?: string
    zoomOut?: string
}

export interface ViewerOptions {
    /** default `'horizontal'` */
    orientation?: 'horizontal' | 'vertical'
    /** default `true` */
    arrows?: boolean
    /** default `true` */
    loop?: boolean
    /** The components default this to `'off'` and start the viewer themselves once mounted. */
    autostart?: SMVAutostart
    /** default `0` */
    threshold?: number
    /** 0–100, default `80` */
    quality?: number
    /** 0–100, default `60` */
    hdQuality?: number
    itemsOrder?: string[]

    layout?: {
        /** default `'slider'` */
        type?: 'slider' | 'grid'
        /** default `'auto'` */
        aspectRatio?: 'auto' | number
        grid?: {
            /** default `2` */
            columns?: number
            /** default `20` */
            gap?: number
        }
    }

    slide?: {
        first?: number
        /** default `3000` */
        delay?: number
        preload?: boolean
        autoplay?: boolean
        animation?: {
            /** default `'fade'` */
            type?: 'off' | 'slide' | 'fade' | false
            /** default `200` */
            duration?: number
        }
        socialbuttons?: {
            enable?: boolean
            types?: {
                facebook?: boolean
                twitter?: boolean
                linkedin?: boolean
                reddit?: boolean
                tumblr?: boolean
                pinterest?: boolean
                telegram?: boolean
            }
        }
    }

    thumbnails?: ViewerThumbnailsOptions

    fullscreen?: {
        /** default `true` */
        enable?: boolean
        always?: boolean
        native?: boolean
        /** default `true` */
        history?: boolean
        thumbnails?: Omit<ViewerThumbnailsOptions, 'size' | 'trigger' | 'target'> & {
            /** default `'auto'` */
            size?: 'auto' | number
            /** default `'auto'` */
            trigger?: 'auto' | 'click' | 'hover'
            autohide?: boolean
        }
    }

    contextmenu?: {
        /** default `false` */
        enable?: boolean
        text?: {
            zoom?: {
                in?: string | false
                out?: string | false
            }
            fullscreen?: {
                enter?: string | false
                exit?: string | false
            }
            download?: string | false
        }
    }

    a11y?: ViewerA11yOptions

    spin?: SpinOptions
    zoom?: ZoomOptions
    video?: VideoOptions
    model?: ModelOptions
    /** Options for plain image slides (quality etc.). */
    image?: Record<string, unknown>
}

export type SMVBreakpointDevice = 'desktop' | 'tablet' | 'phone';

/**
 * One entry of `data-breakpoints` / `SirvOptions.viewer.breakpoints`.
 * A breakpoint without `match` always applies. The most specific matching breakpoint wins.
 */
export interface ViewerBreakpoint {
    /**
     * - a media query string;
     * - `{ device, width }`, where `width` is a max width or a `[min, max]` range in px;
     * - a function of the viewport width (only through `SirvOptions`, it can't be serialised to JSON).
     */
    match?: string
        | { device?: SMVBreakpointDevice | SMVBreakpointDevice[], width?: number | [number, number] }
        | ((width: number) => boolean)
    options: ViewerOptions
}

export interface LazyImageOptions {
    /** default `true` */
    resize?: boolean
    /** default `0` */
    threshold?: number
    /** default `'contain'` */
    fit?: 'contain' | 'cover' | 'crop' | 'none'
    /** 0–100, default `80` */
    quality?: number
    /** 0–100, default `60` */
    hdQuality?: number
    /** The component defaults this to `'off'` and starts the image itself once mounted. */
    autostart?: SMVAutostart
}

/** Shape of the global `SirvOptions` object. */
export interface SMVOptions {
    viewer?: ViewerOptions
    lazyImage?: LazyImageOptions
}

export type { SMVOptions as default };
