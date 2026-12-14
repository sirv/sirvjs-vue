import optionsToString from '@/plugins/SirvMediaViewer/utils/optionsToString';
import { getSlideType } from '@/plugins/SirvMediaViewer/utils/slideType';
import { startsBySirv, withAutostartOff } from '@/plugins/SirvMediaViewer/utils/options';
import { renderSlide } from '@/plugins/SirvMediaViewer/utils/slideAttrs';

describe('optionsToString', () => {
    it('flattens nested objects', () => {
        expect(optionsToString({ arrows: false, zoom: { mode: 'deep', hint: { enable: false } } }))
            .toBe('arrows:false;zoom.mode:deep;zoom.hint.enable:false');
    });

    it('joins arrays and skips undefined', () => {
        expect(optionsToString({ itemsOrder: ['zoom', 'spin'], loop: undefined })).toBe('itemsOrder:zoom,spin');
    });

    it('returns an empty string for an empty object', () => {
        expect(optionsToString({})).toBe('');
    });
});

describe('withAutostartOff', () => {
    it('adds autostart:off by default', () => {
        expect(withAutostartOff(undefined)).toBe('autostart:off');
        expect(withAutostartOff({ arrows: false })).toBe('arrows:false;autostart:off');
        expect(withAutostartOff('fullscreen.enable:false;')).toBe('fullscreen.enable:false;autostart:off');
    });

    it('keeps an autostart the user set', () => {
        expect(withAutostartOff({ autostart: 'visible' })).toBe('autostart:visible');
        expect(withAutostartOff(undefined, 'autostart:created')).toBe('autostart:created');
    });

    it('does not mutate the options object', () => {
        const options = { arrows: false };
        withAutostartOff(options);
        expect(options).toEqual({ arrows: false });
    });

    it('knows when sirv.js starts the element itself', () => {
        expect(startsBySirv('autostart:off')).toBe(false);
        expect(startsBySirv('arrows:false;autostart:visible')).toBe(true);
        expect(startsBySirv('autostart: created ;loop:false')).toBe(true);
    });
});

describe('getSlideType', () => {
    it.each([
        ['https://demo.sirv.com/a.jpg', 'zoom'],
        ['https://demo.sirv.com/a.jpg?w=200', 'zoom'],
        ['https://demo.sirv.com/a.avif', 'zoom'],
        ['https://demo.sirv.com/a', 'zoom'],
        ['https://demo.sirv.com/a.spin', 'spin'],
        ['https://demo.sirv.com/a.spin?image=1', 'spin'],
        ['https://demo.sirv.com/model.GLB', 'model'],
        ['https://demo.sirv.com/a.mp4', 'video'],
        ['https://demo.sirv.com/a.MOV#t=3', 'video'],
        ['https://www.youtube.com/watch?v=lc72Bk16qFk', 'youtube'],
        ['https://youtu.be/lc72Bk16qFk', 'youtube'],
        ['https://vimeo.com/243244233', 'vimeo'],
        ['<div>Hello</div>', 'html'],
        ['', 'html']
    ])('%s → %s', (src, type) => {
        expect(getSlideType(src)).toBe(type);
    });
});

describe('renderSlide', () => {
    it('renders an image URL as a zoom slide', () => {
        const s = renderSlide('https://e.com/a.jpg', 0);
        expect(s.tag).toBe('div');
        expect(s.attrs['data-type']).toBe('zoom');
        expect(s.attrs['data-src']).toBe('https://e.com/a.jpg');
        expect(s.html).toBeNull();
    });

    it('lets sirv.js detect spins, videos and models', () => {
        for (const src of ['https://e.com/a.spin', 'https://e.com/a.mp4', 'https://e.com/a.glb']) {
            expect(renderSlide(src, 0).attrs['data-type']).toBeNull();
        }
    });

    it('renders type image as <img>', () => {
        expect(renderSlide({ src: 'https://e.com/a.jpg', type: 'image' }, 0).tag).toBe('img');
    });

    it('renders static images', () => {
        expect(renderSlide({ src: 'https://e.com/a.jpg', type: 'static' }, 0).attrs['data-type']).toBe('static');
        expect(renderSlide({ src: 'https://e.com/a.jpg', staticImage: true }, 0).attrs['data-type']).toBe('static');
    });

    it('renders HTML slides', () => {
        const s = renderSlide({ src: '<b>Hi</b>', type: 'html' }, 0);
        expect(s.html).toBe('<b>Hi</b>');
        expect(s.attrs['data-src']).toBeNull();
    });

    it('maps slide properties to data attributes', () => {
        const s = renderSlide({
            src: 'https://e.com/a.jpg',
            id: 'one',
            dataOptions: { mode: 'deep', map: { enable: true } },
            dataMobileOptions: 'zoom.mode:inner',
            dataPinned: 'start',
            dataDisabled: true,
            dataSwipeDisabled: true,
            dataHiddenSelector: true,
            dataGroup: ['red', 'blue'],
            dataHotspots: [{ id: 1 }],
            dataThumbnailImage: 'https://e.com/t.jpg',
            dataThumbnailHtml: '<i>t</i>',
            dataIosSrc: 'https://e.com/a.usdz',
            title: 'Title',
            alt: 'Alt',
            description: 'Description'
        }, 0);

        expect(s.attrs).toMatchObject({
            id: 'one',
            'data-options': 'mode:deep;map.enable:true',
            'data-mobile-options': 'zoom.mode:inner',
            'data-pinned': 'start',
            'data-disabled': '',
            'data-swipe-disabled': '',
            'data-hidden-selector': '',
            'data-group': 'red,blue',
            'data-hotspots': '[{"id":1}]',
            'data-thumbnail-image': 'https://e.com/t.jpg',
            'data-thumbnail-html': '<i>t</i>',
            'data-ios-src': 'https://e.com/a.usdz',
            'data-title': 'Title',
            'data-alt': 'Alt',
            'data-description': 'Description'
        });
    });

    it('does not mutate the slide object', () => {
        const slide = { src: 'https://e.com/a.jpg', dataDisabled: true };
        renderSlide(slide, 0);
        expect(slide).toEqual({ src: 'https://e.com/a.jpg', dataDisabled: true });
    });

    it('gives repeated sources different keys', () => {
        expect(renderSlide('https://e.com/a.jpg', 0).key).not.toBe(renderSlide('https://e.com/a.jpg', 1).key);
    });
});
