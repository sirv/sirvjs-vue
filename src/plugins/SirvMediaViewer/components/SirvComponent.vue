<template>
    <!-- HTML slides render the slide's own markup, supplied by the app (not by end users). -->
    <!-- eslint-disable-next-line vue/no-v-html -->
    <div v-if="slide.html !== null" v-bind="slide.attrs" v-html="slide.html" />
    <component :is="slide.tag" v-else v-bind="slide.attrs" />
</template>

<script setup lang="ts">
import type { RenderedSlide } from '../utils/slideAttrs';

defineOptions({ name: 'SirvComponent' });

defineProps<{
    slide: RenderedSlide
}>();
</script>
