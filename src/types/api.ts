/**
 * API Data Interfaces - Mirrors backend DTOs
 */

// Auth
export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  role?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  type: string;
  id: number;
  name: string;
  email: string;
  role: string;
}

export interface ValidateTokenResponse {
  valid: boolean;
  email?: string;
  role?: string;
}

// User Profile
export interface UserProfile {
  id: number;
  name: string;
  email: string;
  role: string;
  username?: string;
  phone?: string;
  profilePhoto?: string;
  interest?: string[];
}

// User Preferences
export interface UserPreferences {
  id: number;
  userId: number;
  language: string;
  darkMode: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface UserPreferencesDto {
  userId?: number;
  language?: string;
  darkMode?: boolean;
}

// Interests
export interface InterestRequest {
  email: string;
  interests: string[];
}

// Update Profile
export interface UpdateProfileRequest {
  email: string;
  name: string;
  username: string;
  phone: string;
  profilePhoto?: string;
}

// News
export interface NewsArticle {
  id: number;
  title: string;
  description?: string;
  content?: string;
  source?: string;
  publishedAt?: string;
  imageUrl?: string;
  language?: string;
  category?: string;
}

// Activity
export type ActivityType = 'LIKE' | 'BOOKMARK' | 'COMMENT' | 'VIEW';

export interface ActivityRequestDto {
  userId: number;
  newsId: number;
  activityType: ActivityType;
  comment?: string;
}

export interface ActivityResponseDto {
  id: number;
  userId: number;
  newsId: number;
  activityType: ActivityType;
  comment?: string;
  timestamp: string;
}

// Analytics
export interface AnalyticsRequestDto {
  pageVisited?: string;
  userId?: number;
  ipAddress?: string;
  userAgent?: string;
  sessionId?: string;
  visitDate?: string;
  visitTime?: string;
}
