"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

const AuthContext = createContext({ user: null, loading: true });

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Loaded client-side only: lib/firebase.js initializes Auth at import
    // time, which must not run during server prerendering. Firebase persists
    // the session by default, so this also restores the user after refresh.
    let unsubscribe;
    let cancelled = false;
    (async () => {
      try {
        const [{ onAuthStateChanged }, { auth }] = await Promise.all([
          import("firebase/auth"),
          import("@/lib/firebase"),
        ]);
        if (cancelled) return;
        unsubscribe = onAuthStateChanged(
          auth,
          (currentUser) => { setUser(currentUser); setLoading(false); },
          () => { setUser(null); setLoading(false); }
        );
      } catch {
        if (!cancelled) { setUser(null); setLoading(false); }
      }
    })();
    return () => { cancelled = true; if (unsubscribe) unsubscribe(); };
  }, []);

  return (
    <AuthContext.Provider value={{
        user,
        loading,
        signOut: async () => {
          const [{ signOut }, { auth }] = await Promise.all([
            import("firebase/auth"),
            import("@/lib/firebase"),
          ]);
          await signOut(auth);
        },
      }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

// Only wrap pages that require authentication (Learning, Open Source, For You).
// Protected content is not rendered until Firebase confirms a signed-in user;
// signed-out visitors are sent to /login and returned here after signing in.
export function RequireAuth({ children }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && !user) {
      router.replace(`/login?next=${encodeURIComponent(pathname)}`);
    }
  }, [loading, user, pathname, router]);

  if (loading || !user) {
    return (
      <main className="content" style={{ padding: 40, textAlign: "center", color: "var(--muted)" }}>
        Checking your sign-in…
      </main>
    );
  }
  return children;
}
