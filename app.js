// Tailwind configuration
tailwind.config = {
    theme: {
        extend: {
            fontFamily: {
                retro: ['"VT323"', 'monospace'],
            },
            colors: {
                neon: {
                    green: '#39ff14',
                    dark: '#0a0a0a',
                    gray: '#1a1a1a',
                    dim: '#1f451f',
                },
            },
        },
    },
};

// Main featured link
const featuredLink = {
    title: 'Main Archive',
    subtitle: '/games-hub-4e3f.../index.html',
    url: 'https://adrien.renggli.dev/web-apps/',
    icon: 'fa-solid fa-folder-tree',
};

// Directory sections & links (edit here to add/remove games or categories)
const sections = [
    {
        category: 'DIR: RETRO GAMES',
        links: [
            {
                title: 'Tetris',
                subtitle: 'Classic block-stacking puzzle',
                url: 'https://adrien.renggli.dev/Tetris/',
                icon: 'fa-solid fa-cubes',
                badge: '[.BIN]',
            },
            {
                title: 'Minesweeper',
                subtitle: 'Clear the grid, avoid the mines',
                url: 'https://adrien.renggli.dev/Minesweeper/',
                icon: 'fa-solid fa-flag',
                badge: '[.BOOM]'
            },
            {
                title: 'Snake',
                subtitle: 'Eat, grow, and avoid your tail',
                url: 'https://adrien.renggli.dev/Snake/',
                icon: 'fa-solid fa-worm',
                badge: '[.SYS]'
            },
            {
                title: 'Game of Life',
                subtitle: "Conway's cellular automaton",
                url: 'https://adrien.renggli.dev/Game-Of-Life/',
                icon: 'fa-solid fa-dna',
                badge: '[.BAT]',
            },
        ],
    },
    {
        category: 'DIR: GAMES',
        links: [
            {
                title: '2048',
                subtitle: 'Slide blocks to reach 2048',
                url: 'https://adrien.renggli.dev/2048',
                icon: 'fa-solid fa-chess-board',
                badge: '[.EXE]',
            },
            {
                title: 'Sudoku',
                subtitle: "Fill the grid",
                url: 'https://adrien.renggli.dev/sudoku/',
                icon: 'fa-solid fa-table-cells',
                badge: '[.play]',
            },
            {
                title: 'Flappy Bird',
                subtitle: 'Tap to fly through endless pipes',
                url: 'https://adrien.renggli.dev/Flappy-Bird/',
                icon: 'fa-solid fa-dove',
                badge: '[.BADUI]'
            },
        ],
    },
    {
        category: 'DIR: Multi-players',
        links: [
            {
                title: 'Deck Against Humanity',
                subtitle: 'Fill-in-the-blank (Mature Content)',
                url: 'https://adrien.renggli.dev/Deck-Against-Humanity',
                icon:
                    `<svg viewBox="0 0 24 20" fill="none" aria-hidden="true">
                        <rect x="1" y="4" width="11" height="14" rx="2" transform="rotate(-10 1 4)" fill="#0a0a0a" stroke="currentColor" stroke-width="1.6"/>
                        <rect x="6" y="2" width="11" height="14" rx="2" fill="currentColor" stroke="currentColor" stroke-width="1.6"/>
                        <rect x="11" y="3" width="11" height="14" rx="2" transform="rotate(10 11 3)" fill="#0a0a0a" stroke="currentColor" stroke-width="1.6"/>
                    </svg>`,
                badge: '[.fk]',
            },
            {
                title: 'Dice games',
                subtitle: 'Yatzy & 5000 (contributed)',
                url: 'https://la-ine.github.io/Dice-games/',
                icon: 'fa-solid fa-dice',
                badge: '[.rng]',
            },
        ],
    },
];

// Templates
function renderIcon(icon, hoverScale = false) {
    const scaleClass = hoverScale
        ? 'group-hover:scale-110 transition-transform duration-300'
        : '';
    const trimmed = icon.trim();

    // Inline SVG markup (inherits neon green & hover colors if using fill/stroke="currentColor")
    if (trimmed.startsWith('<svg')) {
        return `<span class="w-6 h-6 inline-flex items-center justify-center [&>svg]:w-full [&>svg]:h-full ${scaleClass}">${trimmed}</span>`;
    }

    // External .svg file path (e.g. 'icons/tetris.svg')
    if (trimmed.endsWith('.svg') || trimmed.startsWith('/') || trimmed.startsWith('./') || trimmed.startsWith('http')) {
        return `<img src="${trimmed}" alt="" class="w-6 h-6 object-contain ${scaleClass}">`;
    }

    // FontAwesome class (default)
    return `<i class="${trimmed} text-2xl ${scaleClass}"></i>`;
}

function createFeaturedCard({ title, subtitle, url, icon }) {
    return `
        <a href="${url}" class="group relative flex items-center p-4 bg-neon-gray border-2 border-neon-green hover:bg-neon-green hover:text-black transition-all duration-300 retro-glow">
            <div class="mr-4 flex items-center justify-center w-12 h-12 border-2 border-neon-green group-hover:border-black transition-colors duration-300">
                ${renderIcon(icon)}
            </div>
            <div class="flex flex-col flex-1">
                <span class="font-bold text-2xl uppercase tracking-wide">${title}</span>
                <span class="text-lg opacity-80 mt-1">${subtitle}</span>
            </div>
            <i class="fa-solid fa-arrow-right-to-bracket text-2xl opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300"></i>
        </a>
    `;
}

function createLinkCard({ title, subtitle, url, icon, badge = '[.EXE]' }) {
    return `
        <a href="${url}" class="group relative flex items-center p-4 bg-neon-dark border border-green-900 hover:border-neon-green hover:bg-neon-dim transition-all duration-300 retro-glow">
            <div class="mr-4 flex items-center justify-center w-10 h-10 text-neon-green">
                ${renderIcon(icon, true)}
            </div>
            <div class="flex flex-col flex-1">
                <span class="text-2xl uppercase tracking-wide text-neon-green group-hover:text-white transition-colors">${title}</span>
                <span class="text-lg text-green-700 mt-0.5">${subtitle}</span>
            </div>
            <span class="text-xs text-green-900 group-hover:text-neon-green uppercase">${badge}</span>
        </a>
    `;
}

// Render
document.getElementById('featured-container').innerHTML = createFeaturedCard(featuredLink);

document.getElementById('links-container').innerHTML = sections
    .map(({ category, links }) => `
        <div class="w-full border-b-2 border-green-900 mt-4 first:mt-0 mb-2 pb-1">
            <h2 class="text-xl text-green-600 uppercase tracking-widest flex items-center">
                <i class="fa-solid fa-caret-right mr-2 text-sm"></i> ${category}
            </h2>
        </div>
        ${links.map(createLinkCard).join('')}
    `)
    .join('');
