
import { isFavorite, toggleFavorite } from './store.js';

const quoteContainer = document.getElementById('quote-container');
const favoritesList = document.getElementById('favorites-list');
const tagFilter = document.getElementById('tag-filter');
const toastContainer = document.getElementById('toast-container');

export function renderQuote(quote) {
    if (!quote) {
        quoteContainer.innerHTML = '<p>No quote found.</p>';
        return;
    }

    const favorite = isFavorite(quote.id);

    quoteContainer.innerHTML = `
        <div class="quote-card" data-quote-id="${quote.id}">
            <p class="quote-text">"${quote.text}"</p>
            <p class="quote-author">- ${quote.author}</p>
            <div class="quote-tags">
                ${quote.tags.map(tag => `<span class="tag-badge">${tag}</span>`).join('')}
            </div>
            <div class="quote-actions">
                <button class="favorite-btn" aria-pressed="${favorite}" title="Toggle favorite">
                    <span class="icon">${favorite ? '❤️' : '🤍'}</span>
                </button>
                <button class="copy-btn" title="Copy to clipboard">
                    <span class="icon">📋</span>
                </button>
                <button class="share-btn" title="Share quote">
                    <span class="icon">🔗</span>
                </button>
            </div>
        </div>
    `;
}

export function renderFavorites(quotes) {
    if (quotes.length === 0) {
        favoritesList.innerHTML = '<p>You have no favorite quotes yet.</p>';
        return;
    }
    favoritesList.innerHTML = quotes.map(quote => `
        <div class="quote-card" data-quote-id="${quote.id}">
             <p class="quote-text">"${quote.text}"</p>
            <p class="quote-author">- ${quote.author}</p>
            <button class="favorite-btn" aria-pressed="true" title="Remove from favorites">❤️</button>
        </div>
    `).join('');
}

export function populateTagFilter(tags) {
    tags.forEach(tag => {
        const option = document.createElement('option');
        option.value = tag;
        option.textContent = tag.charAt(0).toUpperCase() + tag.slice(1);
        tagFilter.appendChild(option);
    });
}

export function showToast(message, duration = 3000) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, duration);
}

export function updateTheme(theme) {
    document.documentElement.dataset.theme = theme;
}

export function handleQuoteCardClick(event, onNewQuote) {
    const target = event.target.closest('button');
    if (!target) return;

    const quoteCard = target.closest('.quote-card');
    const quoteId = parseInt(quoteCard.dataset.quoteId, 10);

    if (target.classList.contains('favorite-btn')) {
        toggleFavorite(quoteId);
        const isFav = isFavorite(quoteId);
        target.setAttribute('aria-pressed', isFav);
        target.querySelector('.icon').textContent = isFav ? '❤️' : '🤍';
        showToast(isFav ? 'Added to favorites' : 'Removed from favorites');
    } else if (target.classList.contains('copy-btn')) {
        copyQuote(quoteId);
    } else if (target.classList.contains('share-btn')) {
        shareQuote(quoteId);
    }
}

async function copyQuote(quoteId) {
    const quote = document.querySelector(`[data-quote-id="${quoteId}"]`);
    const text = quote.querySelector('.quote-text').textContent;
    const author = quote.querySelector('.quote-author').textContent;
    try {
        await navigator.clipboard.writeText(`${text} ${author}`);
        showToast('Quote copied to clipboard!');
    } catch (err) {
        showToast('Failed to copy.', 3000);
        console.error('Clipboard error:', err);
    }
}

async function shareQuote(quoteId) {
    const quote = document.querySelector(`[data-quote-id="${quoteId}"]`);
    const text = quote.querySelector('.quote-text').textContent;
    const author = quote.querySelector('.quote-author').textContent;
    const shareData = {
        title: 'A great quote',
        text: `${text} ${author}`,
        url: window.location.href
    };

    if (navigator.share) {
        try {
            await navigator.share(shareData);
        } catch (err) {
            console.error('Web Share API error:', err);
        }
    } else {
        // Fallback for tweet
        const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(`${text} ${author}`)}`;
        window.open(tweetUrl, '_blank');
    }
}
