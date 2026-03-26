require("./global.css");
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { Stack, useRouter, useSegments } from "expo-router";
import { StatusBar } from "react-native";
import "react-native-reanimated";

import { useColorScheme } from "@/hooks/use-color-scheme";
import { AuthProvider, useAuth } from "@/lib/auth";
import { useEffect } from "react";

// Auth Gate
// Redirects users based on auth state
function AuthGate() {
  const { user, loading } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;

    const inAuthScreens = segments[0] === "(screens)";
    const inTabs = segments[0] === "(tabs)";

    if (!user && inTabs) {
      // Not logged in but trying to access main app - redirect to login
      router.replace("/(screens)/login");
    }

    if (user && inAuthScreens) {
      // Already logged in but on auth screens - redirect to main app
      router.replace("/(tabs)/home");
    }
  }, [user, loading, segments]);

  return null;
}

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <AuthProvider>
      <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
        <StatusBar barStyle="dark-content" />
        <AuthGate />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(screens)" />
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="(modals)" options={{ presentation: "modal" }} />
          <Stack.Screen name="(details)" />
        </Stack>
      </ThemeProvider>
    </AuthProvider>
  );
}
