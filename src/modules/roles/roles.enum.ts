export enum UserRole {
  ADMIN = 'admin',
  USER = 'user',
}

export const ROLE_IDS = {
  [UserRole.ADMIN]: 1,
  [UserRole.USER]: 2,
} as const;
