<template>
    <div
        v-if="dataBgSrc"
        :id="imageId"
        ref="root"
        :key="config"
        class="Sirv"
        :data-bg-src="dataBgSrc"
        :data-options="imageOptions"
    />
    <img
        v-else
        :id="imageId"
        ref="root"
        :key="config"
        class="Sirv"
        :data-src="dataSrc || null"
        :data-options="imageOptions"
        :alt="alt"
    >
</template>

<script setup lang="ts">
import { computed, useId, useTemplateRef } from 'vue';
import { startsBySirv, withAutostartOff } from '../utils/options';
import { useSirvInstance } from '../useSirvInstance';
import type { LazyImageOptions } from '../types/SMVOptions';

defineOptions({ name: 'SirvImage' });

const props = withDefaults(defineProps<{
    /** Lazy image options, as an object or a `data-options` string. */
    options?: LazyImageOptions | string
    /** Same as `options`; lets `data-options="..."` keep working as an attribute. */
    dataOptions?: LazyImageOptions | string
    /** Image URL for a background image. Overrides `dataSrc`. */
    dataBgSrc?: string
    dataSrc?: string
    alt?: string
    id?: string
}>(), {
    options: undefined,
    dataOptions: undefined,
    dataBgSrc: undefined,
    dataSrc: undefined,
    alt: undefined,
    id: undefined
});

const autoId = `sirv-image-${useId()}`;
const imageId = computed(() => props.id || autoId);

const imageOptions = computed(() => withAutostartOff(props.options as any, props.dataOptions as any));

const config = computed(() => JSON.stringify([imageId.value, props.dataBgSrc, props.dataSrc, imageOptions.value]));

const root = useTemplateRef<HTMLElement>('root');

useSirvInstance('lazyimage', root, () => config.value, () => !startsBySirv(imageOptions.value));
</script>
