# Kavya Sketch Artist

A modern portfolio website for **Kavya Sharma**, a graphite and charcoal sketch artist based in Jaipur, Rajasthan, India. The site showcases her work, commission tiers, client testimonials, and a contact flow for custom artwork requests.

## Features

- **Hero & portfolio gallery** — Full-screen landing with curated sketch highlights
- **About the artist** — Biography, materials, and process details
- **Commission tiers** — Pricing calculator for custom sketch sizes and formats
- **Testimonials** — Client reviews and feedback
- **Instagram grid** — Behind-the-scenes studio content
- **Contact form** — Sliding drawer for commission and general enquiries
- **Responsive design** — Mobile-first layout with smooth scroll navigation and motion animations

## Tech Stack

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite 6](https://vitejs.dev/) for development and production builds
- [Tailwind CSS 4](https://tailwindcss.com/) for styling
- [Motion](https://motion.dev/) for animations
- [Lucide React](https://lucide.dev/) for icons

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- npm (included with Node.js)

### Installation

```bash
git clone https://github.com/yousufali3/kavya-sketch-artist.git
cd kavya-sketch-artist
npm install
```

### Development

```bash
npm run dev
```

The app runs at [http://localhost:3000](http://localhost:3000).

### Build

```bash
npm run build
npm run preview
```

### Type check

```bash
npm run lint
```

## Environment Variables

Copy `.env.example` to `.env.local` and fill in any required values:

| Variable | Description |
|----------|-------------|
| `GEMINI_API_KEY` | Optional — for Gemini AI integrations |
| `APP_URL` | Optional — deployed app URL for callbacks and links |

## Project Structure

```
kavya-sketch-artist/
├── src/
│   ├── components/     # UI sections (Hero, Gallery, Commissions, etc.)
│   ├── assets/         # Images and static media
│   ├── App.tsx         # Main layout and modal state
│   ├── main.tsx        # App entry point
│   └── index.css       # Global styles and Tailwind imports
├── index.html
├── vite.config.ts
└── package.json
```

## License

Apache-2.0 — see component file headers for SPDX details.

## Author

Built by [yousufali3](https://github.com/yousufali3)
