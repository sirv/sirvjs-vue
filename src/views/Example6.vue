<template>
    <p>Options, slide properties</p>
    
    <div class="example">
        <div class="tool">
            <sirv-media-viewer
                :id="id"
                :slides="[{
                    id: 'test-image',
                    src: 'https://demo.sirv.com/demo/snug/teal-b-throw.jpg',
                    type: 'image'
                },
                {
                    id: 'test-spin',
                    src: 'https://demo.sirv.com/demo/snug/teal.spin',
                },
                {
                    id: 'test-zoom',
                    src: 'https://demo.sirv.com/demo/snug/unpacked.jpg'
                },
                {
                    id: 'test-model',
                    src: 'https://demo.sirv.com/model.glb'
                }]"
            />
        </div>
        <div class="code"><div class="wrapper">
    <pre class="prettyprint lang-html">
&lt;sirv-media-viewer
    :id="id"
    :slides="[{
        id: 'test-image',
        src: 'https://demo.sirv.com/demo/snug/teal-b-throw.jpg',
        type: 'image'
    },
    {
        id: 'test-spin',
        src: 'https://demo.sirv.com/demo/snug/teal.spin',
    },
    {
        id: 'test-zoom',
        src: 'https://demo.sirv.com/demo/snug/unpacked.jpg'
    },
    {
        id: 'test-model',
        src: 'https://demo.sirv.com/model.glb'
    }]"
&gt;&lt;/sirv-media-viewer&gt;
    </pre>
        </div></div>
    </div>
    <div class="description">
        <p>API example</p>
        <p class="api">
            <button :disabled="!viewer" class="btn" @click="prev">Prev</button>
            <button :disabled="!viewer" class="btn" @click="next">Next</button>
        </p>
        <div class="code">
            <div class="wrapper">
                <pre class="prettyprint lang-javascript">
&lt;script setup lang="ts"&gt;
import { onBeforeUnmount, shallowRef } from 'vue';
import { whenSirv, type SMVSlider } from '@sirv/sirvjs-vue';

const id = 'smv-test';
// sirv.js API objects are not plain objects: keep them in shallowRef, not ref/reactive.
const viewer = shallowRef&lt;SMVSlider | null&gt;(null);
const unsubscribe: Array&lt;() =&gt; boolean&gt; = [];

const cancel = whenSirv((sirv) =&gt; {
    unsubscribe.push(
        sirv.on('viewer:ready', (e) =&gt; {
            if (e.id === id) {
                viewer.value = e;
            }
        }),
        sirv.on('spin:init', (e) =&gt; console.log('spin:init', e.id)),
        sirv.on('zoom:ready', (e) =&gt; console.log('zoom:ready', e.id)),
        sirv.on('model:ready', (e) =&gt; console.log('model:ready', e.id)),
        sirv.on('image:ready', (e) =&gt; console.log('image:ready', e.id))
    );
});

const prev = () =&gt; viewer.value?.prev();
const next = () =&gt; viewer.value?.next();

onBeforeUnmount(() =&gt; {
    cancel();
    unsubscribe.forEach((off) =&gt; off());
});
&lt;/script&gt;
                </pre>
            </div>
        </div>
        <p>Additional information about events and API you can find into <a href="https://sirv.com/help/articles/sirv-media-viewer/">documentation</a></p>
    </div>
</template>
<script setup lang="ts">
import { onBeforeUnmount, shallowRef } from 'vue';
import { whenSirv, type SMVSlider } from '@/plugins/SirvMediaViewer';

defineOptions({ name: 'ExamplePage6' });

const id = 'smv-test';
const viewer = shallowRef<SMVSlider | null>(null);
const unsubscribe: Array<() => boolean> = [];

const cancel = whenSirv((sirv) => {
    unsubscribe.push(
        sirv.on('viewer:ready', (e) => {
            if (e.id === id) {
                viewer.value = e;
                console.log('viewer:ready', e);
            }
        }),
        sirv.on('spin:init', (e) => console.log('spin:init', e.id)),
        sirv.on('zoom:ready', (e) => console.log('zoom:ready', e.id)),
        sirv.on('model:ready', (e) => console.log('model:ready', e.id)),
        sirv.on('image:ready', (e) => console.log('image:ready', e.id))
    );
});

const prev = () => viewer.value?.prev();
const next = () => viewer.value?.next();

onBeforeUnmount(() => {
    cancel();
    unsubscribe.forEach((off) => off());
});
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
.api .btn {
    display: inline-block;
    margin: 10px;
}
.description .code {
    padding: 0;
}
</style>
