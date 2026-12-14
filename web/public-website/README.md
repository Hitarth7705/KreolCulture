# KreolCulture — Public Website

The public-facing application of KreolCulture provides an interactive experience for discovering Creole culture, heritage, traditions and community stories.

## Features

- Animated homepage
- Published story feed
- Individual story detail pages
- Search and category filtering
- Featured stories
- Pagination
- Related stories
- Social sharing
- Reading progress indicator
- Login prompts
- Responsive navigation
- Loading, error and empty states

## Technologies

React.js, Vite, React Router DOM, Framer Motion, Lucide React, Axios and CSS3.

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Application URL: http://localhost:5173

## Production Build

```bash
npm run build
```

## Code Quality

```bash
npm run lint
```

## Environment Configuration

```env
VITE_APP_NAME=KreolCulture
VITE_API_URL=http://127.0.0.1:5000/api
VITE_PUBLIC_WEBSITE_URL=http://localhost:5173
VITE_USER_PANEL_URL=http://localhost:5174
VITE_ADMIN_PANEL_URL=http://localhost:5175
```

## API Integration

- GET /api/stories
- GET /api/stories/:slug

## Current Status

Public story browsing is implemented. Protected member actions require official authentication integration.