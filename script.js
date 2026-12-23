// Icons
import { renderQuality } from '/glass-page.js';

export const Icons = {
    sun: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`,
    moon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z"/></svg>`,
    palette: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>`,
    coffee: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg>`,
    logout: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,
    user: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
    plus: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
    check: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    x: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    scan: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><line x1="3" y1="12" x2="21" y2="12"/></svg>`,
    settings: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
    monitor: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
    calendar: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
    list: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>`,
    bell: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
    link: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
    trash: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>`,
    users: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    refresh: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>`,
    externalLink: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
    queue: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="23" y1="11" x2="23" y2="17"/><line x1="20" y1="14" x2="26" y2="14"/></svg>`,
    robot: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><line x1="12" y1="7" x2="12" y2="11"/><line x1="8" y1="16" x2="8.01" y2="16"/><line x1="16" y1="16" x2="16.01" y2="16"/></svg>`,
    ticket: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v2z"/></svg>`,
    bolt: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
    briefcase: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>`,
    clipboard: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/></svg>`,
    mic: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>`,
    hourglass: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/></svg>`,
    alertTriangle: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
    star: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    plane: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.8 19.2L16 11l3.5-3.5C21 6 21 4 19 4c-2 0-4 2-5.5 3.5L5 4 2.8 6.2l7 3.5-3.5 3.5-1.5-.5L3 14l2 1.5 1.5 2 1-1.5-.5-1.5 3.5-3.5 3.5 7z"/></svg>`,
    frown: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M16 16s-1.5-2-4-2-4 2-4 2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>`,
    meh: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="8" y1="15" x2="16" y2="15"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>`,
    clock: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    chevronDown: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`,
    globe: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
    lock: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
};

// Theme: two independent axes, colour theme and light/dark mode.
// Default is always classic + light, regardless of OS preference.

const APP_KEY = 'gftv-helloqueue';

export const COLOR_THEMES = [
    { id: 'classic', label: 'Classic', hex: '#f4f4f4' },
    { id: 'hello', label: 'HelloTheme', hex: '#fedc00' },
];

// Page background per combination, for meta[name=theme-color].
const THEME_COLOR = {
    'classic:light': '#f4f4f4',
    'classic:dark': '#101114',
    'hello:light': '#fedc00',
    'hello:dark': '#14120a',
};

const KEY_COLOR = `${APP_KEY}.colorTheme`;
const KEY_MODE = `${APP_KEY}.mode`;
const LEGACY_KEY = 'hq_theme';

// Old single key mapped onto the two axes.
const LEGACY_MAP = {
    light: { colorTheme: 'classic', mode: 'light' },
    hello: { colorTheme: 'hello', mode: 'light' },
};

// Moves a theme saved under the old single key (hq_theme) onto the two keys
// used now, once. Anything it doesn't recognise becomes classic + light.
function migrateLegacy() {
    if (localStorage.getItem(KEY_COLOR)) {
        return;
    }
    const oldTheme = localStorage.getItem(LEGACY_KEY);
    let mapped = { colorTheme: 'classic', mode: 'light' };
    if (LEGACY_MAP[oldTheme]) {
        mapped = LEGACY_MAP[oldTheme];
    }
    localStorage.setItem(KEY_COLOR, mapped.colorTheme);
    localStorage.setItem(KEY_MODE, mapped.mode);
    localStorage.removeItem(LEGACY_KEY);
}

export function getStoredColorTheme() {
    const storedTheme = localStorage.getItem(KEY_COLOR);
    const isKnownTheme = COLOR_THEMES.some((colorTheme) => colorTheme.id === storedTheme);
    if (isKnownTheme) {
        return storedTheme;
    }
    return 'classic';
}

/* Mode preference and mode are different things. The preference is what the
   person chose and can be "time"; the mode is what the document is in and is
   only ever light or dark. */

export const MODE_PREFERENCES = ['light', 'dark', 'time'];

/* The daylight window. Duplicated in the pre-paint script in every head, which
   has to resolve this before first paint and cannot import anything. Change
   both together. */
export const LIGHT_FROM_HOUR = 9;
export const LIGHT_UNTIL_HOUR = 18;

export function getModePreference() {
    const storedPreference = localStorage.getItem(KEY_MODE);
    if (MODE_PREFERENCES.includes(storedPreference)) {
        return storedPreference;
    }
    return 'light';
}

export function isDaylightHours(now = new Date()) {
    const hour = now.getHours();
    return hour >= LIGHT_FROM_HOUR && hour < LIGHT_UNTIL_HOUR;
}

export function resolveMode(preference) {
    if (preference === 'time') {
        if (isDaylightHours()) {
            return 'light';
        }
        return 'dark';
    }
    if (preference === 'dark') {
        return 'dark';
    }
    return 'light';
}

// The mode the document is in right now, resolved. What syncMeta, the theme
// button icon, and withLightMode all want.
export function getStoredMode() {
    return resolveMode(getModePreference());
}

// The icon for the mode the document is in: a moon in dark mode, a sun in
// light mode.
function getModeIcon() {
    if (getStoredMode() === 'dark') {
        return Icons.moon;
    }
    return Icons.sun;
}

function syncMeta() {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
        return;
    }
    meta.setAttribute('content', THEME_COLOR[`${getStoredColorTheme()}:${getStoredMode()}`]);
}

// The topbar button shows the mode you are in, not the one you would switch to.
function syncThemeButtonIcon() {
    const themeButton = document.getElementById('theme-btn');
    if (themeButton) {
        themeButton.innerHTML = getModeIcon();
    }
}

export function applyColorTheme(themeId) {
    let theme = COLOR_THEMES.find((colorTheme) => colorTheme.id === themeId);
    if (!theme) {
        theme = COLOR_THEMES[0];
    }
    document.documentElement.setAttribute('data-color-theme', theme.id);
    localStorage.setItem(KEY_COLOR, theme.id);
    syncMeta();
    return theme;
}

export function applyMode(preference) {
    let chosen = 'light';
    if (MODE_PREFERENCES.includes(preference)) {
        chosen = preference;
    }
    const resolved = resolveMode(chosen);

    document.documentElement.setAttribute('data-mode', resolved);
    document.documentElement.setAttribute('data-mode-preference', chosen);
    // The preference, never the resolved value: storing "dark" on a winter
    // evening would silently end the time based setting the person chose.
    localStorage.setItem(KEY_MODE, chosen);

    syncMeta();
    syncThemeButtonIcon();
    scheduleModeCheck();

    return resolved;
}

/* Keeping the time based mode honest while the page stays open. */

let modeTimer = null;
let watchingVisibility = false;

// Milliseconds until the next 09:00 or 18:00, whichever comes first.
function millisecondsUntilNextBoundary(now = new Date()) {
    const next = new Date(now);
    next.setMinutes(0, 0, 0);

    const hour = now.getHours();
    if (hour < LIGHT_FROM_HOUR) {
        next.setHours(LIGHT_FROM_HOUR);
    } else if (hour < LIGHT_UNTIL_HOUR) {
        next.setHours(LIGHT_UNTIL_HOUR);
    } else {
        next.setDate(next.getDate() + 1);
        next.setHours(LIGHT_FROM_HOUR);
    }

    // A second of slack, so a timer that fires a fraction early does not land
    // back in the hour it just left and reschedule itself in a tight loop.
    return Math.max(1000, next.getTime() - now.getTime() + 1000);
}

function scheduleModeCheck() {
    if (modeTimer !== null) {
        clearTimeout(modeTimer);
        modeTimer = null;
    }

    if (getModePreference() !== 'time') {
        return;
    }

    modeTimer = setTimeout(() => {
        modeTimer = null;
        refreshTimeMode();
    }, millisecondsUntilNextBoundary());

    // A laptop that sleeps through the boundary fires its timer late, and
    // coming back to the tab is the moment to notice.
    if (!watchingVisibility && typeof document !== 'undefined') {
        watchingVisibility = true;
        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'visible') {
                refreshTimeMode();
            }
        });
    }
}

export function refreshTimeMode() {
    if (getModePreference() !== 'time') {
        return;
    }

    const resolved = resolveMode('time');
    const current = document.documentElement.getAttribute('data-mode');

    if (resolved !== current) {
        document.documentElement.setAttribute('data-mode', resolved);
        syncMeta();
        syncThemeButtonIcon();
        document.dispatchEvent(
            new CustomEvent('gftv:modechange', {
                detail: { mode: resolved, preference: 'time' },
            })
        );
    }

    scheduleModeCheck();
}

export function initTheme() {
    migrateLegacy();
    applyColorTheme(getStoredColorTheme());
    // The preference, not the resolved mode. Passing the resolved one would
    // quietly rewrite a stored "time" into "dark" the first evening.
    applyMode(getModePreference());
}

// Forces classic + light for the duration of callback, then restores both
// axes. Writes the attributes directly and never touches localStorage, so an
// export cannot overwrite the user's choice if it throws partway through.
export function withLightMode(callback) {
    const root = document.documentElement;
    const mode = getStoredMode();
    const theme = getStoredColorTheme();
    root.setAttribute('data-color-theme', 'classic');
    root.setAttribute('data-mode', 'light');
    return Promise.resolve()
        .then(callback)
        .finally(() => {
            root.setAttribute('data-color-theme', theme);
            root.setAttribute('data-mode', mode);
        });
}

// Builds the theme picker (light, dark or time-based mode, and the colour
// themes), adds it to the page closed, and wires up its buttons. Called once,
// the first time the picker opens.
export function buildThemeModal() {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.id = 'theme-modal';
    overlay.innerHTML = `
    <div class="modal" role="dialog" aria-modal="true" aria-labelledby="theme-modal-title">
      <div class="modal-header">
        <span class="modal-title" id="theme-modal-title">Choose Theme</span>
        <button class="modal-close" id="theme-modal-close" aria-label="Close">${Icons.x}</button>
      </div>
      <div class="modal-section-label">Mode</div>
      <div class="mode-toggle" id="mode-toggle">
        <button class="mode-btn" type="button" data-mode="light" aria-pressed="false">${Icons.sun} Light</button>
        <button class="mode-btn" type="button" data-mode="dark" aria-pressed="false">${Icons.moon} Dark</button>
        <button class="mode-btn mode-btn-wide" type="button" data-mode="time" aria-pressed="false">${Icons.clock} Time-based</button>
      </div>
      <p class="mode-note" id="mode-note" hidden></p>
      <div class="modal-section-label">Graphics</div>
      <div class="mode-toggle" role="group" aria-label="Graphics">
        <button class="mode-btn" type="button" data-glass-quality="high" aria-pressed="false">High</button>
        <button class="mode-btn" type="button" data-glass-quality="low" aria-pressed="false">Low</button>
      </div>
      <p class="mode-note">High is liquid glass. Low is plain frosted glass, for a slower device.</p>
      <div class="modal-section-label">Colour theme</div>
      <div class="theme-grid" id="swatch-grid">
        ${COLOR_THEMES.map((colorTheme) => `
          <button class="theme-option" type="button" data-color-theme="${colorTheme.id}">
            <div class="theme-swatch" style="background:${colorTheme.hex};"></div>
            <div class="theme-name">${colorTheme.label}</div>
          </button>
        `).join('')}
      </div>
    </div>
  `;

    document.body.appendChild(overlay);

    // Delegation on each grid container.
    overlay.querySelector('#swatch-grid').addEventListener('click', (event) => {
        const option = event.target.closest('.theme-option');
        if (!option) {
            return;
        }
        applyColorTheme(option.dataset.colorTheme);
        syncThemeModal();
    });

    overlay.querySelector('#mode-toggle').addEventListener('click', (event) => {
        const modeButton = event.target.closest('.mode-btn');
        if (!modeButton) {
            return;
        }
        applyMode(modeButton.dataset.mode);
        syncThemeModal();
    });

    // Closing is a separate action: the close button or the backdrop.
    overlay.addEventListener('click', (event) => {
        if (event.target === overlay || event.target.closest('#theme-modal-close')) {
            closeThemeModal();
        }
    });

    // A tab left open across 09:00 or 18:00 changes mode by itself; redraw
    // rather than showing the answer from before dinner.
    document.addEventListener('gftv:modechange', syncThemeModal);

    syncThemeModal();
    return overlay;
}

// Reflects the live state back into the modal, which stays open.
function syncThemeModal() {
    const overlay = document.getElementById('theme-modal');
    if (!overlay) {
        return;
    }
    const theme = getStoredColorTheme();
    // The pressed button is the preference; the note says what the clock
    // resolved it to, so the two are never confused.
    const preference = getModePreference();
    const resolved = getStoredMode();
    overlay.querySelectorAll('.theme-option').forEach((option) => {
        option.classList.toggle('active', option.dataset.colorTheme === theme);
        option.setAttribute('aria-pressed', String(option.dataset.colorTheme === theme));
    });
    overlay.querySelectorAll('.mode-btn[data-mode]').forEach((modeButton) => {
        modeButton.classList.toggle('active', modeButton.dataset.mode === preference);
        modeButton.setAttribute('aria-pressed', String(modeButton.dataset.mode === preference));
    });
    renderQuality();
    const note = overlay.querySelector('#mode-note');
    if (note) {
        if (preference === 'time') {
            const from = String(LIGHT_FROM_HOUR).padStart(2, '0');
            const until = String(LIGHT_UNTIL_HOUR).padStart(2, '0');
            note.textContent = `Following your device clock: ${resolved} mode right now. Light from ${from}:00 to ${until}:00, dark the rest of the day.`;
            note.hidden = false;
        } else {
            note.textContent = '';
            note.hidden = true;
        }
    }
}

export function openThemeModal() {
    let modal = document.getElementById('theme-modal');
    if (!modal) {
        modal = buildThemeModal();
    }
    syncThemeModal();
    modal.classList.add('open');
}

function closeThemeModal() {
    const modal = document.getElementById('theme-modal');
    if (modal) {
        modal.classList.remove('open');
    }
}

// HTML escaping (H3)
const HTML_ESCAPES = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
};

// Escapes a value for HTML text or a quoted attribute value. Every value that
// comes from data (the API, localStorage) goes through this before it's put
// into innerHTML. It converts with String() first, just as a template literal
// does, so only the escaping changes. Where text can be set with
// textContent instead, do that. sw-register.js keeps its own copy.
export function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => HTML_ESCAPES[character]);
}

// Toast
export function toast(message, type = 'info', duration = 3500) {
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const toastElement = document.createElement('div');
    toastElement.className = `toast ${type}`;
    toastElement.textContent = message;
    container.appendChild(toastElement);

    setTimeout(() => {
        toastElement.style.opacity = '0';
        toastElement.style.transition = 'opacity 0.3s';
        setTimeout(() => toastElement.remove(), 300);
    }, duration);
}

// Auth helpers
export function getToken() {
    return localStorage.getItem('hq_token');
}

// The signed-in user saved at sign-in, or null when there isn't one.
export function getUser() {
    let storedUser = localStorage.getItem('hq_user');
    if (!storedUser) {
        storedUser = 'null';
    }
    return JSON.parse(storedUser);
}

export function saveAuth(token, user) {
    localStorage.setItem('hq_token', token);
    localStorage.setItem('hq_user', JSON.stringify(user));
}

export function clearAuth() {
    localStorage.removeItem('hq_token');
    localStorage.removeItem('hq_user');
}

export function requireLogin() {
    if (!getToken()) {
        window.location.href = '/login';
        return false;
    }
    return true;
}

// API helper. Calls /api<path> with the session token, sends options.body as
// JSON, and returns the reply's JSON. Throws an Error with the API's message
// when the call fails; a 401 with a session signs the person out.
export async function api(path, options = {}) {
    const token = getToken();
    let extraHeaders = {};
    if (options.headers) {
        extraHeaders = options.headers;
    }
    const headers = {
        'Content-Type': 'application/json',
        ...extraHeaders
    };
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    // No body unless the options carry one.
    let requestBody = undefined;
    if (options.body) {
        requestBody = JSON.stringify(options.body);
    }

    const response = await fetch(`/api${path}`, {
        ...options,
        headers,
        body: requestBody,
    });

    const data = await response.json().catch(() => ({}));

    if (response.status === 401) {
        if (token) {
            clearAuth();
            window.location.href = '/login';
            throw new Error('Session expired');
        }
        let message = 'Unauthorized';
        if (data.error) {
            message = data.error;
        }
        throw new Error(message);
    }

    if (!response.ok) {
        let message;
        if (data.error) {
            message = data.error;
        } else {
            message = `HTTP ${response.status}`;
        }
        throw new Error(message);
    }
    return data;
}

// Topbar builder. Signed in, it shows the person's name and Log out;
// signed out, a Log in link.
export function buildTopbar(container) {
    const user = getUser();

    let homeLink = '/';
    let userActions = `
            <a href="/login" class="btn btn-primary btn-sm">Log in</a>
          `;
    if (user) {
        homeLink = '/dashboard';
        userActions = `
            <span class="text-sm text-muted">${escapeHtml(user.display_name)}</span>
            <button class="btn-icon" id="logout-btn" title="Log out">${Icons.logout}</button>
          `;
    }
    const themeIcon = getModeIcon();

    container.innerHTML = `
    <div class="topbar">
      <div class="app-wrapper" style="display:flex;align-items:center;justify-content:space-between;width:100%;max-width:unset;padding:0;">
        <a href="${homeLink}" class="topbar-brand">
          HelloQueue
          <span class="brand-badge">GFTV</span>
        </a>
        <div class="topbar-actions">
<button class="btn-icon" id="theme-btn" title="Change theme" aria-label="Change theme">${themeIcon}</button>
          ${userActions}
        </div>
      </div>
    </div>
  `;

    const themeButton = document.getElementById('theme-btn');
    if (themeButton) {
        themeButton.addEventListener('click', openThemeModal);
    }

    const logoutButton = document.getElementById('logout-btn');
    if (logoutButton) {
        logoutButton.addEventListener('click', async () => {
            try {
                await api('/auth/logout', {
                    method: 'POST'
                });
            } catch {
                // Sign out on this device even if the server call fails.
            }
            clearAuth();
            window.location.href = '/login';
        });
    }
}