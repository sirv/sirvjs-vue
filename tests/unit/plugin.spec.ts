import { createApp, defineComponent, h, resolveComponent } from 'vue';
import { mount } from '@vue/test-utils';
import SirvjsVue, { loadScript, SIRV_SCRIPT_URL } from '@/plugins/SirvMediaViewer';
import { resetLoadScript } from '@/plugins/SirvMediaViewer/loadScript';
import { installFakeSirv, removeFakeSirv } from './helpers';

const scripts = () => Array.from(document.head.querySelectorAll(`script[src="${SIRV_SCRIPT_URL}"]`)) as HTMLScriptElement[];

describe('plugin', () => {
    afterEach(removeFakeSirv);

    it('registers the components under both names', () => {
        const app = createApp({});
        app.use(SirvjsVue);
        expect(app.component('SirvMediaViewer')).toBeTruthy();
        expect(app.component('SirvImage')).toBeTruthy();

        const wrapper = mount(defineComponent({ render: () => h(resolveComponent('sirv-image') as any, { dataSrc: 'a.jpg' }) }), {
            global: { plugins: [SirvjsVue] }
        });
        expect(wrapper.find('img.Sirv').exists()).toBe(true);
    });

    it('exposes window.Sirv as $smv even when sirv.js loads later', () => {
        const wrapper = mount(defineComponent({ render: () => h('div') }), {
            global: { plugins: [SirvjsVue] }
        });
        const vm = wrapper.vm as any;
        expect(vm.$smv).toBeUndefined();

        const sirv = installFakeSirv();
        expect(vm.$smv).toBe(sirv);
    });
});

describe('loadScript', () => {
    beforeEach(() => {
        resetLoadScript();
        scripts().forEach((s) => s.remove());
    });
    afterEach(removeFakeSirv);

    it('resolves straight away when sirv.js is already on the page', async () => {
        const sirv = installFakeSirv();
        await expect(loadScript()).resolves.toBe(sirv);
        expect(scripts()).toHaveLength(0);
    });

    it('adds the script once and resolves with window.Sirv', async () => {
        const p1 = loadScript({ 'data-test': 'yes', defer: true, nomodule: false });
        const p2 = loadScript();
        expect(scripts()).toHaveLength(1);

        const script = scripts()[0];
        expect(script.getAttribute('data-test')).toBe('yes');
        expect(script.hasAttribute('defer')).toBe(true);
        expect(script.hasAttribute('nomodule')).toBe(false);

        const sirv = installFakeSirv();
        script.dispatchEvent(new Event('load'));

        await expect(p1).resolves.toBe(sirv);
        await expect(p2).resolves.toBe(sirv);
    });

    it('can be retried after a failed load', async () => {
        const p1 = loadScript();
        scripts()[0].dispatchEvent(new Event('error'));
        await expect(p1).rejects.toThrow('Failed to load');
        expect(scripts()).toHaveLength(0);

        const p2 = loadScript();
        expect(scripts()).toHaveLength(1);
        const sirv = installFakeSirv();
        scripts()[0].dispatchEvent(new Event('load'));
        await expect(p2).resolves.toBe(sirv);
    });

    it('appends to a custom parent node', async () => {
        const parent = document.createElement('div');
        document.body.appendChild(parent);
        const p = loadScript({}, parent);
        const script = parent.querySelector('script')!;
        expect(script.src).toBe(SIRV_SCRIPT_URL);
        installFakeSirv();
        script.dispatchEvent(new Event('load'));
        await p;
        parent.remove();
    });
});
