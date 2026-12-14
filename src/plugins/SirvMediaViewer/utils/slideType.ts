import type { SMVSlideType } from '../types/SMVSlide';

// Kept in line with sirv.js src/helper/{isSpin,isModel,isVideo,videoModule}.js.

/** Path part of a URL, without query string and hash. */
const pathOf = (src: string): string => src.split(/[?#]/)[0];

export const isSpin = (src = ''): boolean => /\.spin$/.test(pathOf(src));

export const isModel = (src = ''): boolean => /\.(glb|gltf)$/i.test(pathOf(src));

export const isVideo = (src = ''): boolean =>
    /\.(mp4|mov|qt|avi|m4v|mkv|webm|wmv|ogv|ogg|mpg|mpeg)$/i.test(pathOf(src));

export const isYoutube = (src = ''): boolean => /^(https?:)?\/\/((www|m)\.)?(youtube\.com|youtu\.be)\//i.test(src);

export const isVimeo = (src = ''): boolean => /^(https?:)?\/\/((www|player)\.)?vimeo\.com\//i.test(src);

/** A string that starts with a tag is treated as HTML content rather than a URL. */
export const isHtml = (src = ''): boolean => /^\s*</.test(src);

/**
 * Picks the slide type when the slide doesn't set one.
 * Anything with a URL that isn't a spin, model or video is an image and gets zoom,
 * the same as sirv.js does for unknown URLs.
 */
export const getSlideType = (src?: string | null): SMVSlideType => {
    if (!src || isHtml(src)) {
        return 'html';
    }
    if (isSpin(src)) {
        return 'spin';
    }
    if (isModel(src)) {
        return 'model';
    }
    if (isVideo(src)) {
        return 'video';
    }
    if (isYoutube(src)) {
        return 'youtube';
    }
    if (isVimeo(src)) {
        return 'vimeo';
    }

    return 'zoom';
};
