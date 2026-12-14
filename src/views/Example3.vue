<template>
    <p>Options, slide properties</p>
    <div class="example">
        <div class="tool">
            <sirv-media-viewer
                data-options="fullscreen.enable:false;"
                :slides="[{
                    src: 'https://demo.sirv.com/demo/snug/teal-b-throw.jpg',
                    type: 'image'
                },
                'https://demo.sirv.com/demo/snug/unpacked.jpg',
                {
                    src: 'https://demo.sirv.com/demo/snug/teal-shadow.jpg',
                    dataOptions: {
                        mode: 'deep',
                        map: {
                            enable: true
                        }
                    }
                }]"
            />
        </div>
        <div class="code"><div class="wrapper">
    <pre class="prettyprint lang-html">
&lt;sirv-media-viewer
    data-options="fullscreen.enable:false;"
    :slides="[{
        src: 'https://demo.sirv.com/demo/snug/teal-b-throw.jpg',
        type: 'image'
    },
    'https://demo.sirv.com/demo/snug/unpacked.jpg',
    {
        src: 'https://demo.sirv.com/demo/snug/teal-shadow.jpg',
        dataOptions: {
            mode: 'deep',
            map: {
                enable: true
            }
        }
    }]"
&gt;&lt;/sirv-media-viewer&gt;
    </pre>
        </div></div>
    </div>
    <div class="description">
        <p><pre class="string">data-options="fullscreen.enable:false;"</pre> it is a common way to use local Sirv Media Viewer <a href="https://sirv.com/help/articles/sirv-media-viewer/">options</a></p>
        <p><pre class="string">:slides="[]"</pre> it is a list of your slides</p>
        <p>You can use just url string</p>
        <p><pre class="string">
:slides="[
    'https://demo.sirv.com/demo/snug/teal-b-throw.jpg',
    'https://demo.sirv.com/demo/snug/unpacked.jpg',
    'https://demo.sirv.com/demo/snug/teal-shadow.jpg'
]"</pre></p>    
        <p>or use object for more detailed customization of slides</p>
        <p><pre class="string">
:slides="[{
        src: 'https://demo.sirv.com/demo/snug/teal-b-throw.jpg',
    },
    {
        src: 'https://demo.sirv.com/demo/snug/unpacked.jpg',
    },
    {
        src: 'https://demo.sirv.com/demo/snug/teal-shadow.jpg'
}]"</pre></p>
        <p>Object (slide) properties</p>
        <p>
            <ul>
                <li><pre class="string">id</pre> - Slide id [String]</li>
                <li><pre class="string">src</pre> - Source URL, or HTML for <pre class="string">html</pre> slides [String]</li>
                <li><pre class="string">type</pre> - <pre class="string">zoom</pre> (default for images), <pre class="string">image</pre>, <pre class="string">static</pre>, <pre class="string">html</pre>. Spins, videos, YouTube, Vimeo and 3D models are detected from the URL</li>
                <li><pre class="string">dataOptions</pre> - Slide options [Object | String]</li>
                <li><pre class="string">dataMobileOptions</pre> - Slide options for mobile devices [Object | String]</li>
                <li><pre class="string">dataThumbnailImage</pre> - Custom thumbnail image [String]</li>
                <li><pre class="string">dataThumbnailHtml</pre> - Custom thumbnail html [String]</li>
                <li><pre class="string">dataDisabled</pre> - Disable slide [Boolean]</li>
                <li><pre class="string">dataSwipeDisabled</pre> - Disable slide swipe [Boolean]</li>
                <li><pre class="string">dataHiddenSelector</pre> - Hide thumbnail [Boolean]</li>
                <li><pre class="string">dataPinned</pre> - Pin thumbnail: <pre class="string">start</pre> or <pre class="string">end</pre></li>
                <li><pre class="string">dataGroup</pre> - Group name(s) [String | String[]]</li>
                <li><pre class="string">dataHotspots</pre> - Hotspots [Object | Array | String]</li>
                <li><pre class="string">dataIosSrc</pre> - <pre class="string">.usdz</pre> file for AR on iOS (3D models) [String]</li>
                <li><pre class="string">title</pre>, <pre class="string">alt</pre>, <pre class="string">description</pre> - Slide texts [String]</li>
            </ul>
        </p>
        <p>Additional information about Sirv Media Viewer you can find <a href="https://sirv.com/help/articles/sirv-media-viewer/">here</a></p>
    </div>
</template>
<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
    name: 'ExamplePage3'
});
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped></style>
