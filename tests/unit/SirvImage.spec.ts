import { mount } from '@vue/test-utils';
import SirvImage from '@/plugins/SirvMediaViewer/components/SirvImage.vue';
import { installFakeSirv, removeFakeSirv } from './helpers';

const JPG = 'https://example.com/test.jpg';

describe('SirvImage', () => {
    afterEach(removeFakeSirv);

    it('renders an <img>', () => {
        const wrapper = mount(SirvImage, { props: { dataSrc: JPG, id: 'img', alt: 'A sofa' } });
        expect(wrapper.html()).toBe(
            `<img id="img" class="Sirv" data-src="${JPG}" data-options="autostart:off" alt="A sofa">`
        );
    });

    it('renders a background image', () => {
        const wrapper = mount(SirvImage, { props: { dataBgSrc: JPG, options: { fit: 'cover' } } });
        expect(wrapper.element.tagName).toBe('DIV');
        expect(wrapper.attributes('data-bg-src')).toBe(JPG);
        expect(wrapper.attributes('data-options')).toBe('fit:cover;autostart:off');
    });

    it('starts, restarts and stops the lazy image', async () => {
        const sirv = installFakeSirv();
        const wrapper = mount(SirvImage, { props: { dataSrc: JPG }, attachTo: document.body });
        const first = wrapper.element;
        expect(sirv.lazyimage.start).toHaveBeenCalledWith(first);

        await wrapper.setProps({ dataSrc: 'https://example.com/other.jpg' });
        expect(sirv.lazyimage.stop).toHaveBeenCalledWith(first);
        expect(sirv.lazyimage.start).toHaveBeenLastCalledWith(wrapper.element);

        const second = wrapper.element;
        wrapper.unmount();
        expect(sirv.lazyimage.stop).toHaveBeenLastCalledWith(second);
    });
});
