import { createAuthClient } from "better-auth/react";
import { inferAdditionalFields } from "better-auth/client/plugins";
import type { Auth } from "../../server/src/lib/auth";

// In development, the Fastify server runs on port 4000
const baseURL = import.meta.env.VITE_API_URL || "http://localhost:4000";

export const authClient = createAuthClient({
  baseURL,
  plugins: [
    inferAdditionalFields<Auth>()
  ],
  fetchOptions: {
    customFetchImpl: async (url, init) => {
      const attempts = 3;
      let delay = 500;
      for (let i = 0; i < attempts; i++) {
        try {
          return await fetch(url, init);
        } catch (err: any) {
          if (i === attempts - 1) {
            throw err;
          }
          console.warn(
            `[Network Retry] Attempt ${i + 1} failed for ${url} (${err.message || err}). Retrying in ${delay}ms...`
          );
          await new Promise((resolve) => setTimeout(resolve, delay));
          delay *= 2;
        }
      }
      return fetch(url, init);
    }
  }
});

export const { signIn, signUp, signOut, useSession } = authClient;
