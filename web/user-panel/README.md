# KreolCulture — User Panel

The member-facing application of KreolCulture provides the foundation for authenticated community participation and personal story management.

## Features

- Login interface
- Registration interface
- Form validation
- Password visibility controls
- Authentication context foundation
- Protected route foundation
- Member dashboard
- Profile page foundation
- My Stories page foundation
- Write Story page foundation
- Saved Stories page foundation
- Settings page foundation
- Responsive sidebar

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

Application URL: http://localhost:5174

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
VITE_AUTH_ENABLED=false
VITE_AUTH_LOGIN_PATH=
VITE_AUTH_REGISTER_PATH=
VITE_AUTH_SESSION_PATH=
VITE_AUTH_LOGOUT_PATH=
```

## Authentication

Authentication integration is pending the official mentor-provided shared core.

Development preview allows local interface testing without creating fake authenticated sessions.

Protected production routes remain restricted until authentication is configured.

## Current Status

The member interface and authentication integration foundation are prepared. Backend member operations are pending.