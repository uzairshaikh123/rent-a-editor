import type { User, UserRole } from "@/types";

export interface AuthUser extends User {}

/** Tokens are set as httpOnly cookies by the API — not exposed to JavaScript */
export interface AuthSessionResponse {
  user: AuthUser;
  expiresIn?: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
  role: Exclude<UserRole, "admin">;
}

export interface GoogleOAuthInput {
  credential: string;
  intent: "login" | "signup";
  role?: Exclude<UserRole, "admin">;
}
