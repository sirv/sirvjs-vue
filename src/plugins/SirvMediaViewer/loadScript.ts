import type SMV from './types/SMV';

export const SIRV_SCRIPT_URL = 'https://scripts.sirv.com/sirvjs/v3/sirv.js';

const getSirv = (): SMV | undefined => (typeof window !== 'undefined' ? window.Sirv : undefined);

let scriptPromise: Promise<SMV> | null = null;

const appendScript = (src: string, attrs: Record<string, string | boolean>, parentNode: Element): Promise<void> =>
    new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.async = true;

        Object.entries(attrs).forEach(([name, value]) => {
            if (value === false) {
                return;
            }
            script.setAttribute(name, value === true ? '' : value);
        });

        script.onload = () => {
            script.onerror = script.onload = null;
            resolve();
        };
        script.onerror = () => {
            script.onerror = script.onload = null;
            script.remove();
            reject(new Error(`Failed to load ${src}`));
        };

        // Set src last so the attributes are in place before the request starts.
        script.src = src;
        parentNode.appendChild(script);
    });

/**
 * Adds the sirv.js `<script>` to the page once and resolves with `window.Sirv`.
 * If sirv.js is already on the page, resolves straight away. A failed load can be retried.
 *
 * @param attrs extra attributes for the `<script>` element (`true` → empty attribute, `false` → skipped)
 * @param parentNode where to append the script, `document.head` by default
 */
export const loadScript = (
    attrs: Record<string, string | boolean> = {},
    parentNode?: Element
): Promise<SMV> => {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
        return Promise.reject(new Error('loadScript() can only run in the browser'));
    }

    const loaded = getSirv();
    if (loaded) {
        return Promise.resolve(loaded);
    }

    if (!scriptPromise) {
        scriptPromise = appendScript(SIRV_SCRIPT_URL, attrs, parentNode || document.head)
            .then(() => {
                const sirv = getSirv();
                if (!sirv) {
                    throw new Error('sirv.js loaded but window.Sirv is not defined');
                }
                return sirv;
            })
            .catch((err) => {
                scriptPromise = null;
                throw err;
            });
    }

    return scriptPromise;
};

const POLL_MIN = 50;
const POLL_MAX = 1000;

/**
 * Calls `callback` with `window.Sirv` as soon as it exists:
 * straight away, after `loadScript()` resolves, or once a `<script>` added some other way has run.
 * Returns a function that cancels the wait.
 */
export const whenSirv = (callback: (sirv: SMV) => void): (() => void) => {
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let interval = POLL_MIN;

    const poll = () => {
        timer = setTimeout(check, interval);
        interval = Math.min(interval * 2, POLL_MAX);
    };

    function check() {
        if (cancelled) {
            return;
        }
        const sirv = getSirv();
        if (sirv) {
            callback(sirv);
        } else if (scriptPromise) {
            // On failure keep polling: the app may retry loadScript() or add the script itself.
            scriptPromise.then(check, poll);
        } else {
            poll();
        }
    }

    check();

    return () => {
        cancelled = true;
        clearTimeout(timer);
    };
};

/** For tests only. */
export const resetLoadScript = (): void => {
    scriptPromise = null;
};
