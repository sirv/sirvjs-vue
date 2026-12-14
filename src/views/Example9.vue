<template>
    <p>Reactive slides and options</p>
    <div class="example">
        <div class="tool">
            <sirv-media-viewer id="reactive-viewer" :slides="slides" :options="options" />
            <p class="api">
                <button class="btn" @click="addSlide">Add slide</button>
                <button class="btn" :disabled="slides.length < 2" @click="removeSlide">Remove slide</button>
                <button class="btn" :disabled="slides.length < 2" @click="toggleThumbnails">Move thumbnails to {{ nextPosition }}</button>
            </p>
        </div>
        <div class="code"><div class="wrapper">
    <pre class="prettyprint lang-html">
&lt;sirv-media-viewer :slides="slides" :options="options" /&gt;

&lt;script setup lang="ts"&gt;
import { ref } from 'vue';
import type { ViewerOptions } from '@sirv/sirvjs-vue';

const slides = ref(['https://demo.sirv.com/demo/snug/teal-b-throw.jpg']);
const options = ref&lt;ViewerOptions&gt;({ thumbnails: { position: 'bottom' } });

// Any change rebuilds the viewer with the new slides and options.
slides.value = [...slides.value, 'https://demo.sirv.com/demo/snug/teal.spin'];
&lt;/script&gt;
    </pre>
        </div></div>
    </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import type { ViewerOptions } from '@/plugins/SirvMediaViewer';

defineOptions({ name: 'ExamplePage9' });

const pool = [
    'https://demo.sirv.com/demo/snug/teal.spin',
    'https://demo.sirv.com/demo/snug/unpacked.jpg',
    'https://demo.sirv.com/demo/snug/sofa-build.mp4',
    'https://demo.sirv.com/demo/snug/teal-shadow.jpg',
    'https://demo.sirv.com/model.glb'
];

const slides = ref<string[]>(['https://demo.sirv.com/demo/snug/teal-b-throw.jpg']);
const options = ref<ViewerOptions>({ thumbnails: { position: 'bottom' } });

const addSlide = () => {
    slides.value = [...slides.value, pool[(slides.value.length - 1) % pool.length]];
};
const removeSlide = () => {
    slides.value = slides.value.slice(0, -1);
};
// Thumbnails are only shown with two or more slides, so the button is disabled for one slide.
const nextPosition = computed(() => (options.value.thumbnails?.position === 'bottom' ? 'left' : 'bottom'));
const toggleThumbnails = () => {
    options.value = { ...options.value, thumbnails: { position: nextPosition.value } };
};
</script>

<style scoped>
.api .btn {
    display: inline-block;
    margin: 10px;
}
</style>
