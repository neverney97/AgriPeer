import { signInWithGoogle } from "@/lib/google-auth";
import { supabase } from "@/lib/supabase";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const LoginScreen = () => {
  // initialize form state with empty strings for identifier and password
  const [form, setForm] = useState({ identifier: "", password: "" });
  // loading state to show activity indicator during login process
  const [loading, setLoading] = useState(false);
  // get router instance for navigation
  const router = useRouter();

  // handle login button press
  const handleLogin = async () => {
    // Basic validation
    if (!form.identifier || !form.password) {
      alert("Please enter your email and password");
      return;
    }

    setLoading(false);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: form.identifier,
        password: form.password,
      });

      if (error) {
        alert(error.message);
        return;
      }

      if (data.user) {
        // Navigate to main app
        router.replace("/(tabs)/home");
      }
    } catch (error) {
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Google Auth for signin
  const handleGoogleSignIn = async () => {
    try {
      setLoading(true);
      const data = await signInWithGoogle();
      if (data?.user) {
        router.replace("/(tabs)/home");
      }
    } catch (error) {
      alert("Google sign in failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      className="flex-1 bg-amber-50"
    >
      <StatusBar barStyle="dark-content" />
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View className="flex-1 px-6 pt-16 pb-10">
          {/* Header */}
          <View className="items-center mb-8">
            <View className="w-16 h-16 rounded-2xl bg-green-800 items-center justify-center mb-4">
              <View className="flex-row items-end">
                <Text
                  className="text-white text-2xl font-black"
                  style={{ fontFamily: "Georgia" }}
                >
                  A
                </Text>
                <Text
                  className="text-yellow-400 text-lg font-black mb-0.5"
                  style={{ fontFamily: "Georgia" }}
                >
                  P
                </Text>
              </View>
            </View>
            <Text className="text-3xl font-black text-green-950 text-center">
              Welcome back to AgriPeer
            </Text>
            <Text className="text-base text-stone-500 text-center mt-2">
              Good to see you again 🌱! Please log into your account.
            </Text>
          </View>

          {/* Form */}
          <View className="gap-4">
            {/* Phone or email */}
            <View>
              <Text className="text-sm font-semibold text-stone-600 mb-1.5 tracking-wide">
                Phone Number or Email
              </Text>
              <TextInput
                className="w-full h-14 bg-white rounded-2xl px-4 text-base text-stone-800 border border-stone-200"
                placeholder="Enter your phone number or email"
                placeholderTextColor="#A8A29E"
                autoCapitalize="none"
                value={form.identifier}
                onChangeText={(v) => setForm((p) => ({ ...p, identifier: v }))}
              />
            </View>

            {/* Password */}
            <View>
              <Text className="text-sm font-semibold text-stone-600 mb-1.5 tracking-wide">
                Password
              </Text>
              <TextInput
                className="w-full h-14 bg-white rounded-2xl px-4 text-base text-stone-800 border border-stone-200"
                placeholder="Your password"
                placeholderTextColor="#A8A29E"
                secureTextEntry
                value={form.password}
                onChangeText={(v) => setForm((p) => ({ ...p, password: v }))}
              />

              {/* Forgot password */}
              <TouchableOpacity className="self-end mt-2">
                <Text className="text-sm text-green-700 font-semibold">
                  Forgot Password?
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Login button */}
          <TouchableOpacity
            onPress={handleLogin}
            disabled={loading}
            className={`w-full h-14 rounded-full items-center justify-center mt-6 ${loading ? "bg-green-700/50" : "bg-green-800"}`}
          >
            <Text className="text-white text-base font-bold tracking-widest">
              {loading ? "Logging in..." : "Log In"}
            </Text>
          </TouchableOpacity>

          {/* Divider */}
          <View className="flex-row items-center my-5">
            <View className="flex-1 h-px bg-stone-200" />
            <Text className="text-stone-400 text-sm mx-4">
              or continue with
            </Text>
            <View className="flex-1 h-px bg-stone-200" />
          </View>

          {/* Google button */}
          <TouchableOpacity
            onPress={handleGoogleSignIn}
            disabled={loading}
            className="w-full h-14 rounded-full items-center justify-center border border-stone-200 bg-white flex-row gap-2"
          >
            <Text className="text-xl">🇬</Text>
            <Text className="text-base font-semibold text-stone-700">
              Continue with Google
            </Text>
          </TouchableOpacity>

          {/* Sign up link */}
          <TouchableOpacity
            className="items-center mt-6"
            onPress={() => router.push("/(screens)/signup")}
          >
            <Text className="text-base text-stone-500">
              New to AgriPeer?{" "}
              <Text className="text-green-700 font-bold">Sign up</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default LoginScreen;
