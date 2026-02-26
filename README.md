# NewsAggregator Frontend

Modern React + Vite + Material UI frontend for the NewsAggregator application.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** - Build tool
- **Material UI (MUI)** - Component library
- **Lucide React** - Icons
- **React Router** - Routing
- **Axios** - API client
- **Context API** - State management (Auth, Theme/Dark mode)

## Project Structure (Feature-based)

```
src/
├── config/           # API configuration
├── contexts/         # Theme, Auth contexts
├── features/         # Feature modules
│   ├── auth/         # Login, Register
│   ├── landing/      # Landing page
│   └── dashboard/    # Dashboard (authenticated)
├── components/       # Shared components
├── routes/           # Router setup
├── services/api/     # API client & services
└── types/            # TypeScript interfaces (mirrors backend DTOs)
```

## Getting Started

### Prerequisites

- Node.js 18+
- Backend services running (API Gateway on port 8080, or individual services)

### Install & Run

```bash
npm install
npm run dev
```

Runs at [http://localhost:5173](http://localhost:5173).

### Environment

Create `.env` (optional):

- `VITE_API_BASE_URL` - Leave empty to use Vite proxy (proxies `/api` → `http://localhost:8080`)

### Backend Setup

1. Start MySQL and run `database/init.sql`
2. Start Eureka (port 8761)
3. Start Auth Service (8083), User Service (8082), API Gateway (8080)
4. Frontend proxies `/api` to gateway when `VITE_API_BASE_URL` is unset

## API Endpoints (Backend)

| Service | Endpoints |
|---------|-----------|
| **Auth** | POST `/api/auth/register`, `/api/auth/login`, `/api/auth/validate-token` |
| **User** | GET `/api/user/{email}`, POST `/api/user/create`, PUT `/api/user/update-profile` |
| **Preferences** | GET/PUT `/api/users/preferences/{userId}` |
| **News** | GET `/api/news/articles`, POST `/api/news/post` |
| **Activities** | POST `/api/activities`, GET `/api/activities/user/{userId}` |

## JWT Authentication

- Token stored in `localStorage` after login/register
- All API requests include `Authorization: Bearer <token>` via axios interceptor
- Token validated on app load; 401 redirects to login

## Routes

| Path | Description | Auth |
|------|-------------|------|
| `/` | Landing page with Login/Register | Public only |
| `/dashboard` | Dashboard (placeholder) | Protected |
