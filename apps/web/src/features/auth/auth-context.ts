import type { User } from "firebase/auth";
import { createContext } from "react";

export interface AuthContextValue {
  readonly user: User | null;
  readonly initializing: boolean;

  readonly signIn: (email: string, password: string) => Promise<void>;
  readonly register: (email: string, password: string) => Promise<void>;
  readonly signInWithGoogle: () => Promise<void>;
  readonly signOut: () => Promise<void>;
  readonly resetPassword: (email: string) => Promise<void>;
  readonly resendVerificationEmail: () => Promise<void>;
  readonly refreshUser: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | null>(null);
