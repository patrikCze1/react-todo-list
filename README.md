# Zentask — To-Do App

A full-stack To-Do application built with React 19, TypeScript, Chakra UI v3, and an Express.js backend with NeDB.

## Quick Start

```sh
npm install
npm start
```

- App: [localhost:3000](http://localhost:3000/)
- API docs: [localhost:3001/api/docs](http://localhost:3001/api/docs)

## Scripts

| Command             | Description                                            |
| ------------------- | ------------------------------------------------------ |
| `npm start`         | Start frontend (Vite) + backend (Express) concurrently |
| `npm test`          | Run Jest unit tests                                    |
| `npm run build`     | TypeScript check + Vite production build               |
| `npm run typecheck` | Run `tsc --noEmit`                                     |
| `npm run eslint`    | Lint and auto-fix with ESLint                          |
| `npm run prettify`  | Format code with Prettier                              |

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite
- **UI**: Chakra UI v3, styled-components (global reset)
- **Routing**: React Router v7 (nested layout routes)
- **HTTP**: Axios with interceptors (JWT refresh flow)
- **Auth**: Context API (`AuthContext`) with access/refresh tokens in localStorage
- **i18n**: i18next + react-i18next
- **Testing**: Jest, React Testing Library, jest-environment-jsdom
- **Backend**: Express 5, NeDB, bcrypt, jsonwebtoken

## Project Structure

```
src/
├── api/
│   └── axiosInstance.ts        # Axios instance with auth interceptors & token refresh
├── assets/                     # SVG icons, logo, images
├── components/
│   ├── auth/
│   │   └── ProtectedRoute.tsx  # Auth guard with loading skeleton
│   ├── layout/
│   │   ├── AuthLayout.tsx      # Shared login/register form layout
│   │   └── MainLayout.tsx      # Authenticated layout (header, avatar, logout)
│   ├── the/
│   │   └── Logo.tsx
│   ├── todo/
│   │   ├── TodoCard.tsx        # Single todo item with actions dropdown
│   │   ├── TodoForm.tsx        # Create/edit todo form with validation
│   │   └── TodoHandler.tsx     # Todo list with pending/completed sections
│   └── ui/
│       └── toaster.tsx         # Centralized toast notifications
├── context/
│   └── AuthContext.tsx          # Auth state, login/register/logout
├── i18n/
│   ├── i18n.ts                 # i18next configuration
│   └── en.json                 # English translations
├── pages/
│   ├── Dashboard.tsx           # Main page with greeting + todo list
│   ├── Login.tsx
│   ├── Registration.tsx
│   └── TodoFormPage.tsx
├── types/
│   ├── auth.ts                 # User, AuthContextType
│   └── todo.ts                 # Todo
├── App.tsx                     # Routes definition
├── GlobalStyles.tsx            # CSS reset (styled-components)
├── theme.tsx                   # Chakra UI custom theme
└── index.tsx                   # Entry point with providers

backend/
├── server.ts                   # Express server (port 3001)
├── database/                   # NeDB collections (users, todos)
├── routes/                     # API route definitions
├── handlers/                   # Request handlers
├── utils/                      # JWT, bcrypt helpers
├── validators/                 # Input validation
└── swagger/                    # API documentation
```

## Features

- **Authentication** — Login and registration with JWT access/refresh token flow. Automatic token refresh on 401 responses.
- **Protected Routes** — Unauthenticated users are redirected to `/login`. Loading state shows a skeleton UI.
- **Todo CRUD** — Create, edit, delete, and toggle completion status of todos.
- **Toast Notifications** — Success/error feedback for all mutations.
- **Responsive Design** — Adapts to desktop, tablet, and mobile viewports.
- **i18n** — All user-facing strings are translatable via i18next.

## Testing

```sh
npm test
```

Tests cover:

- **AuthContext** — Login/logout flow, token storage, provider boundary
- **ProtectedRoute** — Loading skeleton, redirect when unauthenticated, render when authenticated
- **AuthLayout** — Form rendering, validation, login/register submit, error display, password toggle
- **TodoForm** — Create/edit modes, title validation, API calls, navigation
- **TodoHandler** — Empty state, pending/completed sections, toggle/delete/edit actions, error toasts

## Important Links

- [API docs](http://localhost:3001/api/docs) _(requires local server)_
- [Figma specification](https://www.figma.com/file/JoD25P1n4ALPTdt1wesM1S/Zentask---Frontend-Assignment?type=design&t=qZXHzbWa37NSYGcn-6)
- [Chakra UI](https://chakra-ui.com/)
