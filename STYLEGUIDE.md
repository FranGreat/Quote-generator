
# Style Guide

This document outlines the styling conventions and design system for the Quote Generator app.

## Design Philosophy

The design is intended to be clean, minimal, and accessible. The focus is on readability and a good user experience across all devices.

## Design Tokens

All core design properties are defined as CSS variables (custom properties) in `assets/css/tokens.css`. This includes:

*   **Colors:** Brand colors, text colors, background colors, and border colors.
*   **Spacing:** A consistent spacing scale for margins, padding, and gaps.
*   **Radii:** Border-radius values for a consistent look.
*   **Shadows:** A few standardized box-shadows for depth.

Using tokens ensures consistency and makes it easy to update the visual style of the entire application from one place.

## CSS Structure

The CSS is organized into the following files:

*   `tokens.css`: CSS variables for the design system.
*   `base.css`: Global resets, base typography, and accessibility styles.
*   `layout.css`: The main layout structure, including the header, grid, and responsive rules.
*   `components.css`: Styles for individual UI components like buttons, cards, and tabs.
*   `themes.css`: Theme-specific styles, including the dark mode overrides.

## Theming

The app supports light and dark themes. The theme is controlled by a `data-theme` attribute on the `<html>` element. The `themes.css` file contains the styles for the dark theme, which override the default (light) theme variables defined in `tokens.css`.

## Accessibility

*   **Focus States:** A clear and consistent focus ring is applied to all interactive elements using `:focus-visible`.
*   **Reduced Motion:** Animations and transitions are disabled for users who prefer reduced motion.
*   **Color Contrast:** The color palette is designed to meet WCAG AA contrast requirements.

## Adding New Styles

When adding new styles, please adhere to the following guidelines:

1.  **Use Tokens:** Whenever possible, use the existing CSS variables from `tokens.css`.
2.  **Follow the Structure:** Place new styles in the appropriate CSS file (e.g., component styles in `components.css`, layout styles in `layout.css`).
3.  **Keep it Modular:** Write modular and reusable CSS.
4.  **Prioritize Accessibility:** Ensure that new components are accessible and follow the established accessibility patterns.
