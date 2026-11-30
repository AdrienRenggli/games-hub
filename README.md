# Games Hub

A lightweight, CRT terminal-themed static hub for accessing web app archives and classic games.

## Features

- **Retro CRT aesthetic:** Neon green terminal styling, grid background, scanline overlay, and glowing hover effects.
- **Data-driven links:** Add, edit, or organize games and directories from a single config in `app.js`.
- **Zero build step:** Uses Tailwind CSS via CDN, FontAwesome icons, Google Fonts (`VT323`), and vanilla JavaScript.

## Project Structure

```text
.
├── index.html   # Page layout and structure
├── style.css    # CRT scanlines, grid background, and glow animations
└── app.js       # Tailwind config, link data, and card rendering

```

## Managing Links

Open `app.js` to customize the page:

* **Featured archive:** Edit the `featuredLink` object.
* **Games & directories:** Edit the `sections` array to add or update entries:

```javascript
{
    title: 'Snake',
    subtitle: 'Eat, grow, and avoid your tail',
    url: './snake/index.html',
    icon: 'fa-solid fa-worm', // FontAwesome class
    badge: '[.COM]',
}

```

## Local Development

Open `index.html` directly in a browser or serve the folder with any static server (e.g., VS Code Live Server or `npx serve`).