import { FirebaseError } from "firebase/app";

export function getAuthErrorMessage(error: unknown): string {
  if (!(error instanceof FirebaseError)) {
    return "An unexpected error occurred. Please try again.";
  }
  
  switch (error.code) {
    case "auth/invalid-email":
      return "Please enter a valid email address.";

    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "The email address or password is incorrect.";

    case "auth/email-already-in-use":
      return "An account already exists for this email address.";

    case "auth/password-does-not-meet-requirements":
    case "auth/weak-password":
      return "Please choose a stronger password.";

    case "auth/too-many-requests":
      return "Too many attempts. Please try again later.";

    case "auth/network-request-failed":
      return "Unable to connect. Check your internet connection.";

    case "auth/popup-closed-by-user":
      return "Google sign-in was cancelled.";

    case "auth/popup-blocked":
      return "Please allow popups to sign in with Google.";

    case "auth/account-exists-with-different-credential":
      return "Please sign in using your existing account method.";



    default:
      return "Authentication failed. Please try again.";
  }
}
