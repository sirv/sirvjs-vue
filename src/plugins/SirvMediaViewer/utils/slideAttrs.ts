import type { SMVSlide, SMVSlideType } from '../types/SMVSlide';
import { getSlideType } from './slideType';
import { toOptionsString, nullIfEmpty } from './options';

/** A slide ready to render: the tag, its attributes and, for HTML slides, the inner HTML. */
export interface RenderedSlide {
    key: string
    tag: 'img' | 'div'
    type: SMVSlideType
    attrs: Record<string, string | null>
    html: string | null
}

const flag = (value: unknown): string | null => (value ? '' : null);

const toJson = (value: unknown): string | null => {
    if (value === undefined || value === null || value === '') {
        return null;
    }
    return typeof value === 'string' ? value : JSON.stringify(value);
};

/** Turns one item of the `slides` prop into what `<SirvComponent>` renders. Doesn't mutate the input. */
export const renderSlide = (input: string | SMVSlide, index: number): RenderedSlide => {
    const slide: SMVSlide = typeof input === 'string' ? { src: input } : { ...input };
    const src = slide.src ?? '';

    let type: SMVSlideType = slide.type || getSlideType(src);
    if (slide.staticImage === true) {
        type = 'static';
    }

    const isHtml = type === 'html';

    let dataType: string | null = null;
    if (type === 'zoom' || type === 'static') {
        dataType = type;
    }

    const group = Array.isArray(slide.dataGroup) ? slide.dataGroup.join(',') : slide.dataGroup;

    const attrs: Record<string, string | null> = {
        id: nullIfEmpty(slide.id),
        'data-type': dataType,
        'data-src': isHtml ? null : nullIfEmpty(src),
        'data-options': nullIfEmpty(toOptionsString(slide.dataOptions as any)),
        'data-mobile-options': nullIfEmpty(toOptionsString(slide.dataMobileOptions as any)),
        'data-thumbnail-image': nullIfEmpty(slide.dataThumbnailImage),
        'data-thumbnail-html': nullIfEmpty(slide.dataThumbnailHtml),
        'data-disabled': flag(slide.dataDisabled),
        'data-swipe-disabled': flag(slide.dataSwipeDisabled),
        'data-hidden-selector': flag(slide.dataHiddenSelector),
        'data-pinned': nullIfEmpty(slide.dataPinned),
        'data-group': nullIfEmpty(group),
        'data-hotspots': toJson(slide.dataHotspots),
        'data-ios-src': nullIfEmpty(slide.dataIosSrc),
        'data-title': nullIfEmpty(slide.title),
        'data-alt': nullIfEmpty(slide.alt),
        'data-description': nullIfEmpty(slide.description)
    };

    return {
        // `src` alone isn't unique (the same image can appear twice), so the index is part of the key.
        key: `${index}:${slide.id || src}`,
        tag: type === 'image' ? 'img' : 'div',
        type,
        attrs,
        html: isHtml ? src : null
    };
};
