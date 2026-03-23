import { useRouter } from "expo-router";
import { ChevronLeft } from "lucide-react-native";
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
import { useSafeAreaInsets } from "react-native-safe-area-context";

const ExpertVerificationScreen = () => {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [loading, setLoading] = useState<boolean>(false);
  const [success, SetSuccess] = useState<boolean>(false);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1, paddingTop: insets.top }}
      className="bg-amber-50"
    >
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View className="flex-row items-center justify-between px-6 py-4 bg-white border-b border-stone-200">
        <TouchableOpacity
          onPress={() => router.back()}
          className="flex-row items-center gap-1"
        >
          <ChevronLeft size={20} color="#2D5A27" />
          <Text className="text-base font-semibold text-green-700">Back</Text>
        </TouchableOpacity>
        <Text className="text-base font-bold text-stone-800">
          Become an Expert
        </Text>
        <View className="w-16" />
      </View>

      <ScrollView
        contentContainerStyle={{ padding: 24, paddingBottom: 48 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero */}
        <View className="items-center mb-8">
          <Text style={{ fontSize: 64 }}>🎓</Text>
          <Text
            className="text-3xl font-black text-green-950 text-center mt-4 mb-2"
            style={{ fontFamily: "Georgia" }}
          >
            Trusted by your community
          </Text>
          <Text className="text-base text-stone-500 text-center leading-relaxed">
            Verified experts help farmer across Ghana make better decisions.
            Your knowledge matters.
          </Text>
        </View>

        {/* Benefits */}
        <View className="bg-white rounded-2xl p-5 mb-6 border border-stone-100">
          <Text className="text-base font-bold text-stone-800 mb-4">
            What you get
          </Text>
          {[
            {
              icon: "✅",
              text: "Verified Expert badge on your profile and posts",
            },
            { icon: "📢", text: "Your answers prioritized in Q&A threads" },
            {
              icon: "🏆",
              text: "Featured in Expert directory by crop specialty",
            },
            { icon: "🤝", text: "Direct connection requests from farmers" },
          ].map((b, i) => (
            <View key={i} className="flex-row items-start gap-3 mb-4">
              <Text style={{ fontSize: 20 }}>{b.icon}</Text>
              <Text className="flex-1 text-base text-stone-600 leading-relaxed">
                {b.text}
              </Text>
            </View>
          ))}
        </View>

        {/* Form */}
        <Text
          className="text-xl font-black text-stone-800 mb-4"
          style={{ fontFamily: "Georgia" }}
        >
          Your Professional Details
        </Text>

        {/* Specialization */}
        <View className="mb-4">
          <Text className="text-sm font-semibold text-stone-600 mb-1.5">
            Specialization
          </Text>
          <TextInput
            className="w-full h-14 bg-white rounded-2xl px-4 text-base text-stone-800 border border-stone-200"
            placeholder="e.g. Cocoa agronomy, Soil Science"
            placeholderTextColor="#A8A29E"
          />
        </View>

        {/* Institution */}
        <View className="mb-4">
          <Text className="text-sm font-semibold text-stone-600 mb-1.5">
            Institution / Organization
          </Text>
          <TextInput
            className="w-full h-14 bg-white rounded-2xl px-4 text-base text-stone-800 border border-stone-200"
            placeholder="e.g. CRIG, University of Ghana, MOFA"
            placeholderTextColor="#A8A29E"
          />
        </View>
        {/* Years of experience */}
        <View className="mb-4">
          <Text className="text-sm font-semibold text-stone-600 mb-1.5">
            Years of Experience
          </Text>
          <TextInput
            className="w-full h-14 bg-white rounded-2xl px-4 text-base text-stone-800 border border-stone-200"
            placeholder="e.g. 5 years"
            placeholderTextColor="#A8A29E"
            keyboardType="numeric"
          />
        </View>

        {/* Upload credentials */}
        <View className="mb-6">
          <Text className="text-sm font-semibold text-stone-600 mb-1.5">
            Upload Credentials{" "}
            <Text className="text-stone-400 font-normal">(optional)</Text>
          </Text>
          <TouchableOpacity className="w-full h-20 bg-white rounded-2xl border border-dashed border-stone-300 items-center justify-center flex-row gap-2">
            <Text style={{ fontSize: 20 }}>📎</Text>
            <Text className="text-sm text-stone-400">
              Tap to attach certificate or ID
            </Text>
          </TouchableOpacity>
        </View>

        {/* Submit button */}
        <TouchableOpacity
          onPress={() => {
            setLoading(true);
            setTimeout(() => {
              setLoading(false);
              SetSuccess(true);
              setTimeout(() => router.back(), 2000);
            }, 2000);
          }}
          disabled={loading}
          className={`w-full h-14 rounded-full items-center justify-center mb-4 ${
            loading ? "bg-green-800/50" : "bg-green-800"
          }`}
        >
          <Text className="text-white text-base font-bold">
            {loading ? "Submitting..." : "Submit Application →"}
          </Text>
        </TouchableOpacity>

        {/* Success toast */}
        {success && (
          <View className="bg-green-700 rounded-2xl px-5 py-3 flex-row items-center gap-3">
            <Text style={{ fontSize: 20 }}>✅</Text>
            <Text className="text-white text-sm font-semibold flex-1">
              Application submitted! We'll review within 3-5 days.
            </Text>
          </View>
        )}

        {/* Review note */}
        <Text className="text-xs text-stone-400 text-center mt-4">
          ⏱ Applications are reviewed within 3-5 business days.
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default ExpertVerificationScreen;
