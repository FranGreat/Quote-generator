
# Quote Generator

A simple, fast, and accessible Quote Generator web app built with vanilla HTML, CSS, and JavaScript.

## Quick Start

### Static Version (No Server)

1.  Clone this repository.
2.  Open the `index.html` file in your web browser.

Alternatively, you can use a simple local server for development:

```bash
npx serve
```

### Server Version

The optional Node.js server provides a REST API for the quotes.

1.  Navigate to the `server` directory:
    ```bash
    cd server
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```

This will start the server on `http://localhost:3000`.

## Features

*   **Random Quote:** Get a new random quote with the click of a button.
*   **Categories & Filters:** Filter quotes by tags or search by author/text.
*   **Favorites:** Mark your favorite quotes and view them in a separate tab.
*   **Share:** Copy quotes to the clipboard or share them via the Web Share API (or Twitter).
*   **Daily Quote:** Enable a special mode to see a single, deterministic quote for the day.
*   **Light/Dark Theme:** Switch between light and dark modes, with respect for system preferences.
*   **Offline First:** Works completely offline with the bundled quotes.

## Project Structure

The project is organized into the following directories:

*   `assets/`: CSS, JavaScript, and icon files.
*   `data/`: The `quotes.json` data file.
*   `server/`: The optional Node.js Express server.
*   `tests/`: Browser-based tests.

## Accessibility & Design Notes

*   **Reduced Motion:** All animations and transitions are disabled if the user has `prefers-reduced-motion` enabled.
*   **Color Contrast:** The color palette is designed to meet WCAG AA contrast ratios for readability.
*   **Keyboard Navigation:** All interactive elements are focusable and can be operated with a keyboard.
*   **ARIA Roles:** Appropriate ARIA attributes are used to enhance screen reader compatibility.

## Contributing

Contributions are welcome! If you'd like to add new quotes, please edit the `data/quotes.json` file and submit a pull request. For new features or bug fixes, please open an issue first to discuss the changes.
