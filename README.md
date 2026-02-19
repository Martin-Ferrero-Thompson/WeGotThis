# WeGotThis

A timeline-based web application for documenting and displaying daily inspirations, prompts, and reflections throughout the year.

## Features

- **Interactive Timeline**: Horizontally scrollable timeline showing each day with content
- **Date Navigation**: Jump to specific dates using week/month controls or scroll arrows
- **Daily Content**: Each day can display:
  - Inspirational quotes
  - Writing prompts
  - Personal reflections
- **Responsive Design**: Works on desktop and mobile devices

## Project Structure

```
/
├── public/
│   └── images/           # Image assets (e.g., winter photos)
├── src/
│   ├── assets/           # SVG and other static assets
│   ├── components/
│   │   └── TimelineCard.astro    # Timeline day card component
│   ├── data/
│   │   └── inspiration.json      # Daily inspiration data
│   ├── layouts/
│   │   └── Layout.astro           # Base page layout
│   ├── pages/
│   │   └── index.astro            # Main timeline page
│   ├── styles/
│   │   └── global.css             # Global styles
│   ├── types/
│   │   └── inspiration.ts         # TypeScript type definitions
│   └── utils/
│       └── dateUtils.ts            # Date utility functions
├── astro.config.mjs       # Astro configuration
├── package.json           # Project dependencies
└── tsconfig.json          # TypeScript configuration
```

## Tech Stack

- **Astro** - Static site generator and web framework
- **Tailwind CSS** - Utility-first CSS framework
- **TypeScript** - Type-safe JavaScript

## Getting Started

```bash
# Install dependencies
bun install

# Start development server
bun dev

# Build for production
bun build

# Preview production build
bun preview
```

## Adding Content

Edit `src/data/inspiration.json` to add or modify daily content. Each entry should follow this format:

```json
{
  "02-18": {
    "quote": "Your inspirational quote here",
    "prompt": "Writing prompt for the day",
    "reflection": "Your reflection"
  }
}
```

## License

MIT
