/**
 * Turns a nested options object into the sirv.js `data-options` string:
 * `{ zoom: { mode: 'deep' }, arrows: false }` → `zoom.mode:deep;arrows:false`.
 * Arrays are joined with commas (`itemsOrder:zoom,spin`).
 */
const optionsToString = (opt: unknown, path?: string): string => {
    if (Array.isArray(opt)) {
        return `${path}:${opt.join(',')}`;
    }

    if (typeof opt === 'object' && opt !== null) {
        return Object.entries(opt)
            .filter(([, value]) => value !== undefined)
            .map(([key, value]) => optionsToString(value, path ? `${path}.${key}` : key))
            .filter(Boolean)
            .join(';');
    }

    return path ? `${path}:${opt}` : '';
};

export default optionsToString;
