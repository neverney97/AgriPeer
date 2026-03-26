import { signInWithGoogle } from "@/lib/google-auth";
import { supabase } from "@/lib/supabase";
import { useRouter } from "expo-router";
import React, { useCallback, useState } from "react";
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
import { useSafeAreaInsets } from "react-native-safe-area-context";

const SignUpScreen = () => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    confirm: "",
  });

  const handleNameChange = useCallback(
    (v: string) => setForm((p) => ({ ...p, name: v })),
    [],
  );
  const handlePhoneChange = useCallback(
    (v: string) => setForm((p) => ({ ...p, phone: v })),
    [],
  );
  const handleEmailChange = useCallback(
    (v: string) => setForm((p) => ({ ...p, email: v })),
    [],
  );
  const handlePasswordChange = useCallback(
    (v: string) => setForm((p) => ({ ...p, password: v })),
    [],
  );
  const handleConfirmChange = useCallback(
    (v: string) => setForm((p) => ({ ...p, confirm: v })),
    [],
  );

  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const handleSignUp = async () => {
    // Basic validation
    if (!form.name || !form.phone) {
      alert("Please enter your name and phone number");
      return;
    }
    if (form.password !== form.confirm) {
      alert("Passwords do not match");
      return;
    }
    if (form.password.length < 8) {
      alert("Password must be at least 8 characters");
      return;
    }

    setLoading(true);

    try {
      // Sign up with email or phone
      const identifier = form.email || `${form.phone}@agripeer.app`;

      const { data, error } = await supabase.auth.signUp({
        email: identifier,
        password: form.password,
        options: {
          data: {
            name: form.name,
            phone: form.phone,
          },
        },
      });

      if (error) {
        alert(error.message);
        return;
      }

      if (data.user) {
        // Navigate to language selection
        router.replace("/(screens)/select-language");
      }
    } catch (error) {
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Google Auth
  const handleGoogleSignIn = async () => {
    try {
      setLoading(true);
      const data = await signInWithGoogle();
      if (data?.user) {
        router.replace("/(screens)/select-language");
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
      style={{ flex: 1, paddingTop: insets.top }}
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
            {/* Mini logo */}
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
            <Text
              className="text-3xl font-black text-green-950 text-center"
              style={{ fontFamily: "Georgia" }}
            >
              Create your account
            </Text>
            <Text className="text-base text-stone-500 text-center mt-2">
              Join Ghana's farming community
            </Text>
          </View>

          {/* Form */}
          <View className="gap-4">
            {/* Full name */}
            <View>
              <Text className="text-sm font-semibold text-stone-600 mb-1.5 tracking-wide">
                Full Name
              </Text>
              <TextInput
                className="w-full h-14 bg-white rounded-2xl px-4 text-base text-stone-800 border border-stone-200"
                placeholder="e.g. John Doe"
                placeholderTextColor="#A8A29E"
                value={form.name}
                onChangeText={handleNameChange}
              />
            </View>

            {/* Phone number */}
            <View>
              <Text className="text-sm font-semibold text-stone-600 mb-1.5 tracking-wide">
                Phone Number
              </Text>
              <View className="flex-row items-center w-full h-14 bg-white rounded-2xl px-4 border border-stone-200">
                <Text className="text-base text-stone-500 mr-2">🇬🇭 +233</Text>
                <View className="w-px h-6 bg-stone-200 mr-2" />
                <TextInput
                  className="flex-1 text-base text-stone-800"
                  placeholder="024 000 0000"
                  placeholderTextColor="#A8A29E"
                  keyboardType="phone-pad"
                  value={form.phone}
                  onChangeText={handlePhoneChange}
                />
              </View>
            </View>

            {/* Email */}
            <View>
              <Text className="text-sm font-semibold text-stone-600 mb-1.5 tracking-wide">
                Email{" "}
              </Text>
              <TextInput
                className="w-full h-14 bg-white rounded-2xl px-4 text-base text-stone-800 border border-stone-200"
                placeholder="youremail@email.com"
                placeholderTextColor="#A8A29E"
                keyboardType="email-address"
                autoCapitalize="none"
                value={form.email}
                onChangeText={handleEmailChange}
              />
            </View>

            {/* Password */}
            <View>
              <Text className="text-sm font-semibold text-stone-600 mb-1.5 tracking-wide">
                Password
              </Text>
              <TextInput
                className="w-full h-14 bg-white rounded-2xl px-4 text-base text-stone-800 border border-stone-200"
                placeholder="Create a strong password"
                placeholderTextColor="#A8A29E"
                secureTextEntry
                value={form.password}
                onChangeText={handlePasswordChange}
              />
            </View>

            {/* Confirm password */}
            <View>
              <Text className="text-sm font-semibold text-stone-600 mb-1.5 tracking-wide">
                Confirm Password
              </Text>
              <TextInput
                className="w-full h-14 bg-white rounded-2xl px-4 text-base text-stone-800 border border-stone-200"
                placeholder="Repeat your password"
                placeholderTextColor="#A8A29E"
                secureTextEntry
                value={form.confirm}
                onChangeText={handleConfirmChange}
              />
            </View>

            {/* Sign up button */}
            <TouchableOpacity
              onPress={handleSignUp}
              disabled={loading}
              className={`w-full h-14 rounded-full items-center justify-center mt-6 ${loading ? "bg-green-700/50" : "bg-green-800"}`}
            >
              <Text className="text-white text-base font-bold tracking-widest">
                {loading ? "Creating account..." : "Create Account"}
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

            {/* Login link */}
            <TouchableOpacity
              className="items-center mt-6"
              onPress={() => router.push("/(screens)/login")}
            >
              <Text className="text-base text-stone-500">
                Already have an account?{" "}
                <Text className="text-green-700 font-bold">Log in</Text>
              </Text>
            </TouchableOpacity>

            {/* Language note */}
            <Text className="text-sm text-stone-400 text-center mt-6 loading-5">
              🌍 Available in Ewe, Twi, Dagbani, Ga and all Ghanaian Languages
            </Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default SignUpScreen;
