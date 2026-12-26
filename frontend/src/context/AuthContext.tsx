import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { authService } from '../services/authService';
import type {
  AuthSession,
  AuthUser,
  LoginCredentials,
  SignupPayload,
} from '../types/auth';

interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isDemoMode: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  signup: (payload: SignupPayload) => Promise<void>;
  enterDemoWorkspace: () => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<AuthSession | null>(() =>
    authService.getStoredSession()
  );
  const [isLoading, setIsLoading] = useState(false);

  const login = useCallback(async (credentials: LoginCredentials) => {
    setIsLoading(true);
    try {
      const nextSession = await authService.login(credentials);
      localStorage.setItem('atlas_access_token', nextSession.accessToken);
      setSession(nextSession);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const signup = useCallback(async (payload: SignupPayload) => {
    setIsLoading(true);
    try {
      const nextSession = await authService.signup(payload);
      localStorage.setItem('atlas_access_token', nextSession.accessToken);
      setSession(nextSession);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const enterDemoWorkspace = useCallback(() => {
    const demoSession = authService.createDemoSession();
    setSession(demoSession);
  }, []);

  const logout = useCallback(() => {
    authService.clearSession();
    setSession(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user: session?.user ?? null,
      isAuthenticated: Boolean(session?.user),
      isDemoMode: Boolean(session?.isDemoMode),
      isLoading,
      login,
      signup,
      enterDemoWorkspace,
      logout,
    }),
    [session, isLoading, login, signup, enterDemoWorkspace, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
