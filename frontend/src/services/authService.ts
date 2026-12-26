import { apiClient, extractApiError } from './apiClient';
import type {
  AuthSession,
  AuthUser,
  LoginCredentials,
  SignupPayload,
} from '../types/auth';

const SESSION_KEY = 'atlas_demo_session';

/**
 * Auth service prepared for future FastAPI integration.
 * Real HTTP calls use apiClient (VITE_API_BASE_URL).
 * Because no backend is connected yet, a clearly labeled demo session
 * helper lets users explore the private ERP UI during development.
 */
export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthSession> {
    try {
      const response = await apiClient.post<AuthSession>('/auth/login', {
        email: credentials.email,
        password: credentials.password,
      });
      return response.data;
    } catch (error) {
      throw extractApiError(error);
    }
  },

  async signup(payload: SignupPayload): Promise<AuthSession> {
    try {
      const response = await apiClient.post<AuthSession>('/auth/register', {
        full_name: payload.fullName,
        email: payload.email,
        password: payload.password,
        company_name: payload.companyName,
        role: payload.role,
      });
      return response.data;
    } catch (error) {
      throw extractApiError(error);
    }
  },

  async requestPasswordReset(email: string): Promise<{ message: string }> {
    try {
      const response = await apiClient.post<{ message: string }>(
        '/auth/forgot-password',
        { email }
      );
      return response.data;
    } catch (error) {
      throw extractApiError(error);
    }
  },

  createDemoSession(): AuthSession {
    const user: AuthUser = {
      id: 'demo-user-01',
      fullName: 'Amine Benali',
      email: 'ops.manager@atlas-demo.local',
      companyName: 'ATLAS Industrial Distribution (Demo)',
      role: 'supply_chain_manager',
      avatarInitials: 'AB',
    };
    const session: AuthSession = {
      user,
      accessToken: 'demo-mode-no-token',
      isDemoMode: true,
    };
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return session;
  },

  getStoredSession(): AuthSession | null {
    try {
      const raw = sessionStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      return JSON.parse(raw) as AuthSession;
    } catch {
      return null;
    }
  },

  clearSession(): void {
    sessionStorage.removeItem(SESSION_KEY);
    localStorage.removeItem('atlas_access_token');
  },
};
