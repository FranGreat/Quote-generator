
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());

let quotes = [];
let tags = [];

// Load quotes from the JSON file
fs.readFile(path.join(__dirname, '..', 'data', 'quotes.json'), 'utf8', (err, data) => {
    if (err) {
        console.error("Failed to read quotes.json", err);
        return;
    }
    quotes = JSON.parse(data).map((q, index) => ({ ...q, id: index }));
    const allTags = quotes.flatMap(q => q.tags);
    tags = [...new Set(allTags)].sort();
});

// API Endpoints
app.get('/api/quotes', (req, res) => {
    const { q, tag, author } = req.query;
    let filteredQuotes = quotes;

    if (tag) {
        filteredQuotes = filteredQuotes.filter(quote => quote.tags.includes(tag));
    }

    if (author) {
        filteredQuotes = filteredQuotes.filter(quote => quote.author.toLowerCase().includes(author.toLowerCase()));
    }

    if (q) {
        filteredQuotes = filteredQuotes.filter(quote => 
            quote.text.toLowerCase().includes(q.toLowerCase()) || 
            quote.author.toLowerCase().includes(q.toLowerCase())
        );
    }

    res.json(filteredQuotes);
});

app.get('/api/quotes/random', (req, res) => {
    if (quotes.length === 0) {
        return res.status(500).json({ error: 'Quotes not loaded yet.' });
    }
    const randomIndex = Math.floor(Math.random() * quotes.length);
    res.json(quotes[randomIndex]);
});

app.get('/api/tags', (req, res) => {
    res.json(tags);
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
