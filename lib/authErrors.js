// Central Firebase Auth error mapping: never show raw codes/messages to users.
export function authErrorMessage(error, provider) {
  switch (error?.code) {
    case "auth/invalid-email": return "Please enter a valid email address.";
    case "auth/missing-password": return "Please enter your password.";
    case "auth/weak-password": return "Password is too weak — use at least 6 characters.";
    case "auth/email-already-in-use": return "An account with this email already exists. Try signing in instead.";
    case "auth/invalid-credential":
    case "auth/user-not-found":
    case "auth/wrong-password": return "Email or password is incorrect. Please try again.";
    case "auth/user-disabled": return "This account has been disabled.";
    case "auth/too-many-requests": return "Too many attempts. Please wait a moment and try again.";
    case "auth/popup-closed-by-user":
    case "auth/cancelled-popup-request": return "Sign-in was cancelled before it finished.";
    case "auth/popup-blocked": return "Your browser blocked the sign-in popup. Allow popups and try again.";
    case "auth/account-exists-with-different-credential":
      return "An account already exists with this email using a different sign-in method.";
    case "auth/operation-not-allowed":
      return provider === "GitHub"
        ? "GitHub sign-in is not enabled yet. Enable the GitHub provider in Firebase Console → Authentication → Sign-in method (it needs a GitHub OAuth app's client ID and secret), then try again."
        : "This sign-in method is not enabled in Firebase Console → Authentication → Sign-in method.";
    case "auth/invalid-api-key":
    case "auth/api-key-not-valid.-please-pass-a-valid-api-key.":
      return "Firebase is not configured in this environment. Set the NEXT_PUBLIC_FIREBASE_* variables (see .env.local.example) and restart.";
    case "auth/requires-recent-login": return "Please sign in again, then retry saving your settings.";
    case "auth/invalid-photo-url": return "That profile picture URL is not valid. Use a direct https:// image link.";
    case "auth/invalid-display-name": return "That display name is not valid.";
    case "auth/network-request-failed": return "Network error. Check your connection and try again.";
    default:
      if (error?.message?.startsWith("Firebase is not configured")) return error.message;
      return "Something went wrong. Please try again.";
  }
}
