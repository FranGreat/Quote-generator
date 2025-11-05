
const SETTINGS_KEY = 'qg_settings_v1';
const FAVORITES_KEY = 'qg_favs_v1';

const defaults = {
    theme: 'auto',
    dailyQuoteEnabled: false,
};

let settings = { ...defaults };
let favorites = [];

function loadSettings() {
    try {
        const storedSettings = localStorage.getItem(SETTINGS_KEY);
        if (storedSettings) {
            settings = { ...settings, ...JSON.parse(storedSettings) };
        }
    } catch (e) {
        console.error('Failed to load settings from localStorage', e);
    }
}

function loadFavorites() {
    try {
        const storedFavorites = localStorage.getItem(FAVORITES_KEY);
        if (storedFavorites) {
            favorites = JSON.parse(storedFavorites);
        }
    } catch (e) {
        console.error('Failed to load favorites from localStorage', e);
    }
}

function saveSettings() {
    try {
        localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch (e) {
        console.error('Failed to save settings to localStorage', e);
    }
}

function saveFavorites() {
    try {
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    } catch (e) {
        console.error('Failed to save favorites to localStorage', e);
    }
}

export function getSettings() {
    return { ...settings };
}

export function updateSetting(key, value) {
    settings[key] = value;
    saveSettings();
}

export function getFavorites() {
    return [...favorites];
}

export function isFavorite(quoteId) {
    return favorites.includes(quoteId);
}

export function toggleFavorite(quoteId) {
    if (isFavorite(quoteId)) {
        favorites = favorites.filter(id => id !== quoteId);
    } else {
        favorites.push(quoteId);
    }
    saveFavorites();
}

export function initStore() {
    loadSettings();
    loadFavorites();
}
