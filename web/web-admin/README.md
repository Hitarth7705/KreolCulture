# KreolCulture — Web Admin

The administration application provides a centralized interface for reviewing cultural content and preparing administrative management operations.

## Features

- Administration dashboard
- Published story statistics
- Published story table
- Search and category filtering
- Pagination
- Refresh functionality
- Public story preview links
- Responsive administration sidebar
- Mobile-friendly tables
- Loading, error and empty states
- Production access restriction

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

Application URL: http://localhost:5175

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
VITE_ADMIN_PREVIEW=true
```

## API Integration

Published story information is retrieved through the public stories API.

Administrative statistics that require authorized APIs are displayed as unavailable rather than using fabricated data.

## Access Control

The administration preview is available only in development mode when explicitly enabled.

Production access remains restricted until official administration authentication and authorization are integrated.

## Current Limitations

- Administrative authentication
- Server-side role-based authorization
- Story creation, editing and deletion
- Category management
- User management
- Content moderation
- Administrative reporting

These features require official shared core and authorized administration APIs.