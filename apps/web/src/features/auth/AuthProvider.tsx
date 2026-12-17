import {
  createUserWithEmailAndPassword,
  onIdTokenChanged,
  reload,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  type User,
} from "firebase/auth";
import { type PropsWithChildren, useEffect, useState } from "react";
import { AuthContext } from "./auth-context";
import { auth, googleAuthProvider } from "./firebase";

export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<User | null>(null);
  const [initializing, setInitializing] = useState(true);

  // Force a render after refreshing Firebase user properties.
  const [, setVersion] = useState(0);

  useEffect(() => {
    return onIdTokenChanged(auth, (currentUser) => {
      setUser(currentUser);
      setInitializing(false);
      setVersion((previous) => previous + 1);
    });
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        initializing,

        signIn: async (email, password) => {
          await signInWithEmailAndPassword(auth, email, password);
        },

        register: async (email, password) => {
          const credentials = await createUserWithEmailAndPassword(
            auth,
            email,
            password,
          );

          await sendEmailVerification(credentials.user);
        },

        signInWithGoogle: async () => {
          await signInWithPopup(auth, googleAuthProvider);
        },

        signOut: async () => {
          await signOut(auth);
        },

        resetPassword: async (email) => {
          await sendPasswordResetEmail(auth, email);
        },

        resendVerificationEmail: async () => {
          if (auth.currentUser) {
            await sendEmailVerification(auth.currentUser);
          }
        },

        refreshUser: async () => {
          if (auth.currentUser) {
            await reload(auth.currentUser);
            await auth.currentUser.getIdToken(true);
            setUser(auth.currentUser);
            setVersion((previous) => previous + 1);
          }
        },
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
