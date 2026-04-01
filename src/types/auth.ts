export type AuthResult = {
  user: {
    id: string;
    email: string;
    displayName: string;
    avatarUrl?: string;
    isOTP: boolean;
  },
  token: string;
}
