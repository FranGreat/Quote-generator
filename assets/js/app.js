
import { initStore, getSettings, updateSetting, getFavorites } from './store.js';
import { initQuotes, getRandomQuote, getDailyQuote, filterQuotes, getQuoteById } from './quotes.js';
import { renderQuote, renderFavorites, populateTagFilter, updateTheme, handleQuoteCardClick, showToast } from './ui.js';
import { initRouter } from './router.js';

document.addEventListener('DOMContentLoaded', main);

async function main() {
    initStore();
    initRouter();

    const { tags } = await initQuotes();
    populateTagFilter(tags);

    const settings = getSettings();
    applyTheme(settings.theme);

    setupEventListeners();

    // Initial quote display
    displayInitialQuote();

    // Listen for route changes to update views
    document.addEventListener('routeChanged', (e) => {
        const { route } = e.detail;
        if (route === 'favorites') {
            displayFavorites();
        }
    });
}

function displayInitialQuote() {
    const settings = getSettings();
    const quote = settings.dailyQuoteEnabled ? getDailyQuote() : getRandomQuote();
    renderQuote(quote);
}

function displayNewRandomQuote() {
    const currentQuoteCard = document.querySelector('#quote-container .quote-card');
    const currentQuoteId = currentQuoteCard ? parseInt(currentQuoteCard.dataset.quoteId, 10) : -1;
    const quote = getRandomQuote(currentQuoteId);
    renderQuote(quote);
}

function displayFavorites() {
    const favoriteIds = getFavorites();
    const favoriteQuotes = favoriteIds.map(id => getQuoteById(id)).filter(Boolean);
    renderFavorites(favoriteQuotes);
}

function setupEventListeners() {
    const newQuoteBtn = document.getElementById('new-quote-btn');
    const themeToggle = document.getElementById('theme-toggle');
    const dailyQuoteToggle = document.getElementById('daily-quote-toggle');
    const searchInput = document.getElementById('search-input');
    const tagFilter = document.getElementById('tag-filter');
    const quoteContainer = document.getElementById('quote-container');
    const favoritesList = document.getElementById('favorites-list');

    newQuoteBtn.addEventListener('click', displayNewRandomQuote);

    themeToggle.addEventListener('click', () => {
        const currentTheme = getSettings().theme === 'dark' ? 'light' : 'dark';
        updateSetting('theme', currentTheme);
        applyTheme(currentTheme);
    });

    dailyQuoteToggle.checked = getSettings().dailyQuoteEnabled;
    dailyQuoteToggle.addEventListener('change', (e) => {
        updateSetting('dailyQuoteEnabled', e.target.checked);
        showToast(`Daily Quote mode ${e.target.checked ? 'enabled' : 'disabled'}.`);
    });

    searchInput.addEventListener('input', handleFilterChange);
    tagFilter.addEventListener('change', handleFilterChange);

    quoteContainer.addEventListener('click', (e) => handleQuoteCardClick(e, displayNewRandomQuote));
    favoritesList.addEventListener('click', (e) => {
        handleQuoteCardClick(e);
        // Re-render favorites after an action
        displayFavorites();
    });
}

function handleFilterChange() {
    const searchInput = document.getElementById('search-input');
    const tagFilter = document.getElementById('tag-filter');
    const results = filterQuotes({
        text: searchInput.value,
        tag: tagFilter.value
    });
    // For simplicity, we'll just show the first result of the filter
    if (results.length > 0) {
        renderQuote(results[0]);
    } else {
        renderQuote(null); // Or show a "no results" message
    }
}

function applyTheme(theme) {
    if (theme === 'auto') {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        updateTheme(prefersDark ? 'dark' : 'light');
    } else {
        updateTheme(theme);
    }
}
