/**
 * API Configuration
 * - Empty base URL: Vite proxy routes /api/auth -> Auth Service (8083), /api/user & /api/users -> User Service (8082)
 * - Or set VITE_API_BASE_URL to API Gateway (e.g. http://localhost:8080) to route through gateway
 */
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '';

export const API_ENDPOINTS = {
  // Auth Service
  AUTH: {
    BASE: '/api/auth',
    REGISTER: '/api/auth/register',
    LOGIN: '/api/auth/login',
    VERIFY_EMAIL: '/api/auth/verify-email',
    VALIDATE_TOKEN: '/api/auth/validate-token',
  },
  // User Service
  USER: {
    BASE: '/api/user',
    CREATE: '/api/user/create',
    BY_EMAIL: (email: string) => `/api/user/${encodeURIComponent(email)}`,
    INTERESTS: '/api/user/interests',
    ALL_USERS: '/api/user/all-users',
    UPDATE_PROFILE: '/api/user/update-profile',
  },
  // User Profiles
  USER_PROFILES: {
    CREATE: '/api/user-profiles/create',
  },
  // User Preferences
  PREFERENCES: {
    BASE: (userId: number) => `/api/users/preferences/${userId}`,
    LANGUAGE: (userId: number) => `/api/users/preferences/${userId}/language`,
    DARK_MODE: (userId: number) => `/api/users/preferences/${userId}/dark-mode`,
  },
  // News Service
  NEWS: {
    ARTICLES: '/api/news/articles',
    POST: '/api/news/post',
    BY_LANGUAGE: (lang: string) => `/api/news/language/${lang}`,
    SEARCH: '/api/news/search',
  },
  // Activity Service
  ACTIVITIES: {
    BASE: '/api/activities',
    BY_USER: (userId: number) => `/api/activities/user/${userId}`,
    BY_NEWS: (newsId: number) => `/api/activities/news/${newsId}`,
    UNLIKE: '/api/activities/unlike',
  },
  // Analytics Service
  ANALYTICS: {
    RECORD: '/api/analytics/record',
    ALL: '/api/analytics/all',
  },
} as const;
