export type UserRole =
  | 'admin'
  | 'supply_chain_manager'
  | 'warehouse_operator'
  | 'procurement_analyst'
  | 'viewer';

export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
  companyName: string;
  role: UserRole;
  avatarInitials: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface SignupPayload {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  companyName: string;
  role: UserRole;
  acceptTerms: boolean;
}

export interface AuthSession {
  user: AuthUser;
  accessToken: string;
  isDemoMode: boolean;
}
