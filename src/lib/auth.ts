import { createAuthClient } from "better-auth/react";

const SESSION_KEY = "plokitch_auth_session";
const resolvedBaseURL =
  import.meta.env.VITE_API_URL ||
  (typeof window !== "undefined" ? window.location.origin : "http://localhost:3000");

export const authClient = createAuthClient({
  baseURL: resolvedBaseURL,
});

function readStoredSession() {
  if (typeof window === "undefined") return null;

  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function persistSession(sessionData: unknown) {
  if (typeof window === "undefined") return;

  if (!sessionData) {
    window.localStorage.removeItem(SESSION_KEY);
    return;
  }

  window.localStorage.setItem(SESSION_KEY, JSON.stringify(sessionData));
}

const baseSignIn = authClient.signIn;
const baseSignUp = authClient.signUp;
const baseSignOut = authClient.signOut;

export const signIn = {
  ...baseSignIn,
  email: async (payload: Parameters<typeof baseSignIn.email>[0]) => {
    const result = await baseSignIn.email(payload);
    if (!result.error && result.data) {
      persistSession(result.data);
    }
    return result;
  },
};

export const signUp = {
  ...baseSignUp,
  email: async (payload: Parameters<typeof baseSignUp.email>[0]) => {
    const result = await baseSignUp.email(payload);
    if (!result.error && result.data) {
      persistSession(result.data);
    }
    return result;
  },
};

export async function signOut() {
  try {
    await baseSignOut();
  } finally {
    persistSession(null);
  }
}

export function useSession() {
  const sessionResult = authClient.useSession();

  const session = sessionResult.data ?? readStoredSession();
  if (session) {
    persistSession(session);
  }

  return {
    ...sessionResult,
    data: session,
  };
}
