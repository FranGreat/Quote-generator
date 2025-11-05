
import { getFavorites } from './store.js';

let quotes = [];
let tags = [];

async function fetchQuotes() {
    try {
        const response = await fetch('data/quotes.json');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (e) {
        console.error("Failed to fetch quotes:", e);
        return [];
    }
}

function getUniqueTags(quotes) {
    const allTags = quotes.flatMap(q => q.tags);
    return [...new Set(allTags)].sort();
}

export async function initQuotes() {
    const rawQuotes = await fetchQuotes();
    quotes = rawQuotes.map((q, index) => ({ ...q, id: index }));
    tags = getUniqueTags(quotes);
    return { quotes, tags };
}

export function getTags() {
    return [...tags];
}

export function getQuoteById(id) {
    return quotes.find(q => q.id === id);
}

export function getRandomQuote(excludeId = -1) {
    const availableQuotes = quotes.filter(q => q.id !== excludeId);
    if (availableQuotes.length === 0) return null;
    const randomIndex = Math.floor(Math.random() * availableQuotes.length);
    return availableQuotes[randomIndex];
}

export function getDailyQuote() {
    const today = new Date();
    const dateString = `${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`;
    
    // Simple hash function
    let hash = 0;
    for (let i = 0; i < dateString.length; i++) {
        const char = dateString.charCodeAt(i);
        hash = (hash << 5) - hash + char;
        hash |= 0; // Convert to 32bit integer
    }

    const index = Math.abs(hash) % quotes.length;
    return quotes[index];
}

export function filterQuotes({ text, tag, author, favoritesOnly = false }) {
    const favs = getFavorites();
    return quotes.filter(q => {
        if (favoritesOnly && !favs.includes(q.id)) {
            return false;
        }
        if (tag && !q.tags.includes(tag)) {
            return false;
        }
        if (author && !q.author.toLowerCase().includes(author.toLowerCase())) {
            return false;
        }
        if (text && !q.text.toLowerCase().includes(text.toLowerCase())) {
            return false;
        }
        return true;
    });
}
