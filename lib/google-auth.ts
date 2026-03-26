import * as AuthSession from "expo-auth-session";
import * as WebBrowser from "expo-web-browser";
import { supabase } from "./supabase";

// ─── Required for OAuth to work on Android ────────────────────────────────────
WebBrowser.maybeCompleteAuthSession();

// ─── Google OAuth ─────────────────────────────────────────────────────────────
export async function signInWithGoogle() {
  try {
    // This tells Supabase where to redirect after Google auth
    const redirectUrl = AuthSession.makeRedirectUri({
      scheme: "first",
      path: "auth/callback",
    });

    console.log("Redirect URL:", redirectUrl);

    // Get OAuth URL from Supabase
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: "https://auth.expo.io/@neverney/first",
        skipBrowserRedirect: true,
      },
    });

    if (error) throw error;
    if (!data?.url) throw new Error("No OAuth URL returned");

    // Open Google sign in in a browser
    const result = await WebBrowser.openAuthSessionAsync(data.url, redirectUrl);

    console.log("Result type:", result.type);
    if (result.type === "success") {
      console.log("Result URL:", result.url);

      // Extract session from URL
      const url = result.url;
      const hashParams = new URLSearchParams(
        url.includes("#") ? url.split("#")[1] : url.split("?")[1],
      );

      const accessToken = hashParams.get("access_token");
      const refreshToken = hashParams.get("refresh_token");

      if (accessToken && refreshToken) {
        const { data: sessionData, error: sessionError } =
          await supabase.auth.setSession({
            access_token: accessToken,
            refresh_token: refreshToken,
          });

        if (sessionError) throw sessionError;
        return sessionData;
      }
    }

    return null;
  } catch (error) {
    console.log("Google OAuth error:", error);
    throw error;
  }
}
