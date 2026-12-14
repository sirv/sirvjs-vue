import { onBeforeUnmount, onMounted, watch, type Ref } from 'vue';
import { whenSirv } from './loadScript';

/**
 * Starts the sirv.js viewer / lazy image once the element is mounted and sirv.js is available,
 * stops it before unmount, and restarts it when `config` changes (the root element is keyed
 * by `config`, so Vue swaps in a fresh element and sirv.js builds the new one from scratch).
 */
export const useSirvInstance = (
    kind: 'viewer' | 'lazyimage',
    el: Ref<HTMLElement | null>,
    config: () => string,
    selfStart: () => boolean
): void => {
    let cancelWait: (() => void) | null = null;

    const start = () => {
        const node = el.value;
        if (!node || !selfStart()) {
            return;
        }
        cancelWait = whenSirv((sirv) => {
            cancelWait = null;
            // The element may have been replaced or removed while we waited.
            if (el.value === node && node.isConnected) {
                sirv[kind].start(node);
            }
        });
    };

    const stop = () => {
        cancelWait?.();
        cancelWait = null;
        const node = el.value;
        if (node && typeof window !== 'undefined' && window.Sirv) {
            window.Sirv[kind].stop(node);
        }
    };

    onMounted(start);
    onBeforeUnmount(stop);

    // Stop before Vue patches the DOM, start again after it has rendered the new element.
    watch(config, stop, { flush: 'pre' });
    watch(config, start, { flush: 'post' });
};
