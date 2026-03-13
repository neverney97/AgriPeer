import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Types
type Role = {
  key: string;
  label: string;
  icon: string;
};

type Crop = {
  key: string;
  label: string;
  icon: string;
};

// Data
const ROLES: Role[] = [
  { key: "farmer", label: "Farmer", icon: "👨‍🌾" },
  { key: "extension", label: "Extension Officer", icon: "📋" },
  { key: "agro", label: "Agronomist", icon: "🔬" },
  { key: "researcher", label: "Researcher", icon: "🎓" },
  { key: "enthusiast", label: "Enthusiast", icon: "🌱" },
];

const CROPS: Crop[] = [
  { key: "maize", label: "Maize", icon: "🌽" },
  { key: "cocoa", label: "Cocoa", icon: "🍫" },
  { key: "cassave", label: "Cassave", icon: "🍠" },
  { key: "yam", label: "Yam", icon: "🍠" },
  { key: "tomato", label: "Tomato", icon: "🍅" },
  { key: "plantain", label: "Plantain", icon: "🍌" },
  { key: "rice", label: "Rice", icon: "🍚" },
  { key: "poultry", label: "Poultry", icon: "🐔" },
  { key: "cattle", label: "Cattle", icon: "🐄" },
  { key: "aqua", label: "Aquaculture", icon: "🐟" },
  { key: "soybean", label: "Soybean", icon: "🫘" },
  { key: "pepper", label: "Pepper", icon: "🌶️" },
  { key: "others", label: "Others", icon: "🌾" },
];

// Screen Component
const ProfileSetupScreen = () => {
  // Step 1 = role selection, Step 2 = crop selection
  const [step, setStep] = useState<1 | 2>(1); // Current step in the profile setup process
  const [role, setRole] = useState<string | null>(null); // User's selected role
  const [selectedCrops, setSelectedCrops] = useState<string[]>([]);
  const router = useRouter();

  // Toggle crop selection on/off
  const toggleCrop = (key: string) => {
    setSelectedCrops((prev) =>
      prev.includes(key) ? prev.filter((c) => c !== key) : [...prev, key],
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-amber-50">
      <StatusBar barStyle="dark-content" />

      {/* Step Indicator */}
      <View className="px-6 pt-14 pb-4">
        {/* Progress track */}
        <View className="w-full h-1.5 bg-stone-200 rounded-full overflow-hidden">
          <View
            className="h-full bg-green-700 rounded-full"
            style={{ width: step === 1 ? "50%" : "100%" }}
          />
        </View>
        <Text className="text-xs text-stone-400 font-semibold uppercase tracking-widest mt-2">
          Step {step} of 2
        </Text>
      </View>

      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        {step === 1 ? (
          <>
            {/* Step 1: Role Selection */}
            <Text
              className="text-3xl font-black text-green-950 mt-4 mb-2"
              style={{ fontFamily: "Georgia" }}
            >
              Tell us about yourself
            </Text>
            <Text className="text-base text-stone-500 mb-6 leading-relaxed">
              This helps us connect you with the right community.
            </Text>
            <Text className="text-sm font-bold text-stone-600 uppercase tracking-widest mb-3">
              I am a...
            </Text>

            {/* Role cards */}
            <View className="gap-3">
              {ROLES.map((r) => {
                const isSelected = role === r.key;
                return (
                  <TouchableOpacity
                    key={r.key}
                    onPress={() => setRole(r.key)}
                    activeOpacity={0.8}
                    className={`flex-row items-center p-4 rounded-2xl border ${
                      isSelected
                        ? "bg-green-50 border-green-700"
                        : "bg-white border-stone-200"
                    }`}
                  >
                    {/* Role icon */}
                    <Text style={{ fontSize: 28 }}>{r.icon}</Text>

                    {/* Role label */}
                    <Text
                      className={`flex-1 ml-3 text-base font-semibold ${
                        isSelected ? "text-green-800" : "text-stone-700"
                      }`}
                    >
                      {r.label}
                    </Text>
                    {/* Checkmark */}
                    {isSelected && (
                      <View className="w-6 h-6 rounded-full bg-green-700 items-center justify-center">
                        <Text className="text-white text-xs font-bold">✓</Text>
                      </View>
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>
          </>
        ) : (
          <>
            {/* Step 2: Crop selection */}
            <Text
              className="text-3xl font-black text-green-950 mt-4 mb-2"
              style={{ fontFamily: "Georgia" }}
            >
              What do you grow?
            </Text>
            <Text className="text-base text-stone-500 mb-6 leading-relaxed">
              Select all that apply - you can change this anytime.
            </Text>

            {/* Crop grid - 3 columns */}
            <View className="flex-row flex-wrap gap-3">
              {CROPS.map((c) => {
                const isSelected = selectedCrops.includes(c.key);
                return (
                  <TouchableOpacity
                    key={c.key}
                    onPress={() => toggleCrop(c.key)}
                    activeOpacity={0.8}
                    style={{ width: "30%" }}
                    className={`aspect-square items-center justify-center rounded-2xl border ${
                      isSelected
                        ? "bg-green-50 border-green-700"
                        : "bg-white border-stone-200"
                    }`}
                  >
                    {/* Crop icon */}
                    <Text style={{ fontSize: 32 }}>{c.icon}</Text>

                    {/* Crop label */}
                    <Text
                      className={`text-xs font-semibold text-center mt-1 ${
                        isSelected ? "text-green-800" : "text-stone-600"
                      }`}
                    >
                      {c.label}
                    </Text>

                    {/* Checkmark badge */}
                    {isSelected && (
                      <View className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-green-700 items-center justify-center">
                        <Text className="text-white text-xs font-bold">✓</Text>
                      </View>
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>
          </>
        )}
      </ScrollView>

      {/* Sticky bottom button */}
      <View>
        <TouchableOpacity
          disabled={step === 1 ? !role : selectedCrops.length === 0}
          onPress={() => {
            if (step === 1) {
              // Advance to step 2
              setStep(2);
            } else {
              // Done - go to main app
              router.replace("/(tabs)/home");
            }
          }}
          className={`w-full h-14 rounded-full items-center justify-center ${
            (step === 1 ? !role : selectedCrops.length === 0)
              ? "bg-green-800/40"
              : "bg-green-800"
          }`}
        >
          <Text className="text-white text-base font-bold tracking-wide">
            {step === 1 ? "Next →" : "Finish Setup 🌱"}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default ProfileSetupScreen;
