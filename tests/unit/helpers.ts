import { vi } from 'vitest';

/** A fake `window.Sirv` with spies on the methods the components call. */
export const installFakeSirv = () => {
    const sirv = {
        version: 'test',
        build: 'test',
        viewer: { start: vi.fn(), stop: vi.fn() },
        lazyimage: { start: vi.fn(), stop: vi.fn() }
    };
    (window as any).Sirv = sirv;
    return sirv;
};

export const removeFakeSirv = () => {
    delete (window as any).Sirv;
};

export const stripComments = (html: string): string => html.replace(/<!--[\s\S]*?-->/g, '');
