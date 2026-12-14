import { mount } from '@vue/test-utils';
import { defineComponent, h, nextTick } from 'vue';
import SirvMediaViewer from '@/plugins/SirvMediaViewer/components/SirvMediaViewer.vue';
import { installFakeSirv, removeFakeSirv, stripComments } from './helpers';

const JPG = 'https://example.com/test.jpg';
const SPIN = 'https://example.com/test.spin';

describe('SirvMediaViewer', () => {
    afterEach(() => {
        removeFakeSirv();
        vi.useRealTimers();
    });

    it('renders slides', () => {
        const wrapper = mount(SirvMediaViewer, { props: { slides: [JPG, SPIN], id: 'test-id' } });
        expect(stripComments(wrapper.element.outerHTML)).toBe(
            '<div id="test-id" class="Sirv" data-options="autostart:off">' +
            `<div data-type="zoom" data-src="${JPG}"></div>` +
            `<div data-src="${SPIN}"></div>` +
            '</div>'
        );
    });

    it('renders options, mobile options and breakpoints', () => {
        const wrapper = mount(SirvMediaViewer, {
            props: {
                options: { arrows: false },
                mobileOptions: 'thumbnails.enable:false',
                breakpoints: [{ match: { width: 600 }, options: { arrows: true } }],
                slides: [JPG]
            }
        });
        const el = wrapper.element as HTMLElement;
        expect(el.dataset.options).toBe('arrows:false;autostart:off');
        expect(el.dataset.mobileOptions).toBe('thumbnails.enable:false');
        expect(JSON.parse(el.dataset.breakpoints!)).toEqual([{ match: { width: 600 }, options: { arrows: true } }]);
    });

    it('keeps a data-options attribute working', () => {
        const wrapper = mount(SirvMediaViewer, { attrs: { 'data-options': 'fullscreen.enable:false;' } });
        expect((wrapper.element as HTMLElement).dataset.options).toBe('fullscreen.enable:false;autostart:off');
    });

    it('uses dataSrc instead of slides and the slot', () => {
        const wrapper = mount(SirvMediaViewer, {
            props: { dataSrc: 'https://example.com/a.view', slides: [JPG] }
        });
        expect(wrapper.attributes('data-src')).toBe('https://example.com/a.view');
        expect(wrapper.element.children).toHaveLength(0);
    });

    it('renders the slot when there are no slides', () => {
        const wrapper = mount(SirvMediaViewer, { slots: { default: `<img data-src="${JPG}">` } });
        expect(wrapper.find('img').attributes('data-src')).toBe(JPG);
    });

    it('gives every viewer its own id', () => {
        const wrapper = mount(defineComponent({
            render: () => h('div', [h(SirvMediaViewer), h(SirvMediaViewer)])
        }));
        const [a, b] = wrapper.findAll('.Sirv').map((w) => w.attributes('id'));
        expect(a).toMatch(/^sirv-viewer-/);
        expect(a).not.toBe(b);
    });

    it('does not mutate props', () => {
        const options = { arrows: false };
        const slides = [{ src: JPG, dataDisabled: true }];
        mount(SirvMediaViewer, { props: { options, slides } });
        expect(options).toEqual({ arrows: false });
        expect(slides).toEqual([{ src: JPG, dataDisabled: true }]);
    });

    it('starts the viewer on mount and stops it on unmount', () => {
        const sirv = installFakeSirv();
        const wrapper = mount(SirvMediaViewer, { props: { slides: [JPG] }, attachTo: document.body });
        const el = wrapper.element;

        expect(sirv.viewer.start).toHaveBeenCalledWith(el);
        wrapper.unmount();
        expect(sirv.viewer.stop).toHaveBeenCalledWith(el);
    });

    it('waits for sirv.js when it is not loaded yet', async () => {
        vi.useFakeTimers();
        const wrapper = mount(SirvMediaViewer, { props: { slides: [JPG] }, attachTo: document.body });
        const sirv = installFakeSirv();
        expect(sirv.viewer.start).not.toHaveBeenCalled();

        await vi.advanceTimersByTimeAsync(100);
        expect(sirv.viewer.start).toHaveBeenCalledWith(wrapper.element);
        wrapper.unmount();
    });

    it('leaves starting to sirv.js when autostart is created or visible', () => {
        const sirv = installFakeSirv();
        const wrapper = mount(SirvMediaViewer, {
            props: { slides: [JPG], options: { autostart: 'visible' } },
            attachTo: document.body
        });
        expect(sirv.viewer.start).not.toHaveBeenCalled();
        wrapper.unmount();
    });

    it('rebuilds the viewer when slides change', async () => {
        const sirv = installFakeSirv();
        const wrapper = mount(SirvMediaViewer, { props: { slides: [JPG] }, attachTo: document.body });
        const first = wrapper.element;

        await wrapper.setProps({ slides: [JPG, SPIN] });
        await nextTick();

        expect(sirv.viewer.stop).toHaveBeenCalledWith(first);
        expect(wrapper.element).not.toBe(first);
        expect(sirv.viewer.start).toHaveBeenLastCalledWith(wrapper.element);
        expect(wrapper.element.children).toHaveLength(2);
        wrapper.unmount();
    });
});
