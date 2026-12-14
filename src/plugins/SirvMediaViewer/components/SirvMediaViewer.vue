<template>
    <div
        :id="viewerId"
        ref="root"
        :key="config"
        class="Sirv"
        :data-src="dataSrc || null"
        :data-options="viewerOptions"
        :data-mobile-options="mobileOptionsString"
        :data-breakpoints="breakpointsString"
    >
        <SirvComponent v-for="slide in renderedSlides" :key="slide.key" :slide="slide" />
        <slot v-if="renderedSlides.length === 0" />
    </div>
</template>

<script setup lang="ts">
import { computed, useId, useTemplateRef } from 'vue';
import SirvComponent from './SirvComponent.vue';
import { renderSlide } from '../utils/slideAttrs';
import { nullIfEmpty, startsBySirv, toOptionsString, withAutostartOff } from '../utils/options';
import { useSirvInstance } from '../useSirvInstance';
import type { SMVSlide } from '../types/SMVSlide';
import type { ViewerBreakpoint, ViewerOptions } from '../types/SMVOptions';

defineOptions({ name: 'SirvMediaViewer' });

const props = withDefaults(defineProps<{
    /** Viewer options, as an object or a `data-options` string. */
    options?: ViewerOptions | string
    /** Same as `options`; lets `data-options="..."` keep working as an attribute. */
    dataOptions?: ViewerOptions | string
    /** Options for mobile devices (`data-mobile-options`). */
    mobileOptions?: ViewerOptions | string
    /** Breakpoints (`data-breakpoints`): an array, a JSON string, or the name of a global variable. */
    breakpoints?: ViewerBreakpoint[] | string
    /** A `.view` / `.spin` / image / video / model URL, or a comma-separated list. Overrides `slides`. */
    dataSrc?: string
    slides?: Array<string | SMVSlide> | string | SMVSlide
    id?: string
}>(), {
    options: undefined,
    dataOptions: undefined,
    mobileOptions: undefined,
    breakpoints: undefined,
    dataSrc: undefined,
    slides: () => [],
    id: undefined
});

const autoId = `sirv-viewer-${useId()}`;
const viewerId = computed(() => props.id || autoId);

const renderedSlides = computed(() => {
    if (props.dataSrc) {
        return [];
    }
    const list = Array.isArray(props.slides) ? props.slides : [props.slides];
    return list.filter(Boolean).map(renderSlide);
});

const viewerOptions = computed(() => withAutostartOff(props.options as any, props.dataOptions as any));
const mobileOptionsString = computed(() => nullIfEmpty(toOptionsString(props.mobileOptions as any)));
const breakpointsString = computed(() => {
    const bp = props.breakpoints;
    if (!bp) {
        return null;
    }
    return typeof bp === 'string' ? bp : JSON.stringify(bp);
});

// Everything sirv.js reads when it builds the viewer. A change rebuilds the viewer.
const config = computed(() => JSON.stringify([
    viewerId.value,
    props.dataSrc,
    viewerOptions.value,
    mobileOptionsString.value,
    breakpointsString.value,
    renderedSlides.value
]));

const root = useTemplateRef<HTMLElement>('root');

useSirvInstance('viewer', root, () => config.value, () => !startsBySirv(viewerOptions.value));
</script>
