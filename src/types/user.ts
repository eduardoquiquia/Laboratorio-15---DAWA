export type Role = 'CUSTOMER' | 'ADMIN';

export interface SessionUser {
  id: number;
  username: string;
  role: Role;
}

export interface AuthUser extends SessionUser {
  email: string;
}
