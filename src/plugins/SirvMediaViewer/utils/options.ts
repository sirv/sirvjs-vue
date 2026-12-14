import optionsToString from './optionsToString';

export type OptionsInput = Record<string, unknown> | string | null | undefined;

const AUTOSTART = /(^|;)\s*autostart\s*:/;

/** Normalises an options object or string to a `data-options` string. Never mutates the input. */
export const toOptionsString = (options: OptionsInput): string => {
    if (!options) {
        return '';
    }

    return (typeof options === 'string' ? options : optionsToString(options)).trim().replace(/;+$/, '');
};

/**
 * Joins option strings and adds `autostart:off` unless one of them sets `autostart`.
 * The components start sirv.js themselves once they are mounted, so the viewer
 * doesn't need to wait for sirv.js to discover it.
 */
export const withAutostartOff = (...parts: OptionsInput[]): string => {
    const str = parts.map(toOptionsString).filter(Boolean).join(';');
    return AUTOSTART.test(str) ? str : (str ? `${str};autostart:off` : 'autostart:off');
};

/**
 * With `autostart:created` or `autostart:visible` sirv.js starts the element itself
 * (it watches the DOM), so the component must not force-start it.
 */
export const startsBySirv = (options: string): boolean => /(^|;)\s*autostart\s*:\s*(created|visible)\s*(;|$)/.test(options);

/** `null` for empty strings so Vue doesn't render the attribute. */
export const nullIfEmpty = (value: string | null | undefined): string | null => value || null;
