import { useRouter } from "expo-router";
import { ChevronLeft } from "lucide-react-native";
import React, { useState } from "react";
import {
    ScrollView,
    StatusBar,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

// Type
type Step = {
  num: number;
  title: string;
  text: string;
};

// Sample Tutorial data
// TODO: fetch from API using the id param
const TUTORIAL = {
  id: "t1",
  title: "Managing Black Pod Disease in Cocoa Farms",
  subgroup: "Cocoa Farmers",
  author: "Dr. Ama Osei",
  readTime: "15 min",
  verified: true,
  verifiedCount: 34,
  emoji: "🍫",
  steps: [
    {
      num: 1,
      title: "Identify infected pods",
      text: "Look for dark brown to black lesions starting at the pod tip or middle. Infected pods feel soft and have a musty smell.",
    },
    {
      num: 2,
      title: "Remove infected material",
      text: "Carefully cut and remove all infected pods. Place them in a bag immediately — do not let them fall to the ground.",
    },
    {
      num: 3,
      title: "Burn away from farm",
      text: "Burn or bury infected pods at least 50m from your cocoa trees. This prevents spores from spreading.",
    },
    {
      num: 4,
      title: "Prepare fungicide mix",
      text: "Mix copper-based fungicide at 2g per liter of water. Add Metalaxyl for severe infections. Use clean water.",
    },
    {
      num: 5,
      title: "Apply fungicide",
      text: "Spray during early morning or late afternoon. Cover all pods, branches and leaves evenly. Repeat every 2–3 weeks.",
    },
    {
      num: 6,
      title: "Improve air circulation",
      text: "Prune overcrowded branches to allow sunlight and airflow. This reduces humidity that encourages the fungus.",
    },
  ] as Step[],
};

const TutorialDetailScreen = () => {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  return (
    <View className="flex-1 bg-amber-50" style={{ paddingTop: insets.top }}>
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
        <Text className="text-base font-bold text-stone-800">Tutorial</Text>
        <View className="w-16" />
      </View>

      {/* Hero */}
      <View className="w-full h-48 bg-green-900 items-center justify-end p-6 relative">
        {/* Background emoji */}
        <Text
          style={{
            fontSize: 140,
            position: "absolute",
            right: -10,
            top: -20,
            opacity: 0.15,
          }}
        >
          {TUTORIAL.emoji}
        </Text>

        {/* Subgroup tag */}
        <Text className="text-yellow-400 text-xs font-bold uppercase tracking-widest mb-2 self-start">
          {TUTORIAL.subgroup}
        </Text>

        {/* Title */}
        <Text
          className="text-white text-xl font-black self-start leading-snug"
          style={{ fontFamily: "Georgia" }}
        >
          {TUTORIAL.title}
        </Text>
      </View>

      {/* Progress bar */}
      <View className="px-6 py-3 bg-white border-b border-stone-200">
        <View className="w-full h-1.5 bg-stone-200 rounded-full overflow-hidden mb-1">
          <View
            className="h-full bg-green-700 rounded-full"
            style={{
              width: `${(completedSteps.length / TUTORIAL.steps.length) * 100}%`,
            }}
          />
        </View>
        <Text className="text-xs text-stone-400 font-semibold">
          {completedSteps.length}/{TUTORIAL.steps.length} steps completed
        </Text>
      </View>

      {/* Scrollable content */}
      <ScrollView
        contentContainerStyle={{ paddingBottom: 48 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Meta row */}
        <View className="flex-row items-center gap-4 px-6 py-4 bg-white border-b border-stone-200">
          <Text className="text-sm text-stone-500">
            📋 {TUTORIAL.steps.length}
          </Text>
          <Text className="text-sm text-stone-500">⏱ {TUTORIAL.readTime}</Text>
          <Text className="text-sm text-stone-500">👤 {TUTORIAL.author}</Text>
        </View>

        {/* Verified row */}
        {TUTORIAL.verified && (
          <View className="px-6 py-3 bg-green-50 border-b border-green-100">
            <Text className="text-sm text-green-700 font-semibold">
              ✅ Verified by {TUTORIAL.verifiedCount} farmers
            </Text>
          </View>
        )}

        {/* Steps */}
        <View className="px-6 pt-5 gap-3">
          {TUTORIAL.steps.map((step) => {
            const isDone = completedSteps.includes(step.num);
            return (
              <TouchableOpacity
                key={step.num}
                onPress={() =>
                  setCompletedSteps((prev) =>
                    prev.includes(step.num)
                      ? prev.filter((s) => s !== step.num)
                      : [...prev, step.num],
                  )
                }
                activeOpacity={0.85}
                className={`flex-row gap-3 p-4 rounded-2xl border ${
                  isDone
                    ? "bg-green-50 border-green-200"
                    : "bg-white border-stone-100"
                }`}
              >
                {/* Step number / check */}
                <View
                  className={`w-8 h-8 rounded-full items-center justify-center flex-shrink-0 ${
                    isDone ? "bg-green-700" : "bg-green-800"
                  }`}
                >
                  <Text className="text-white text-sm font-bold">
                    {isDone ? "✓" : step.num}
                  </Text>
                </View>

                {/* Step content */}
                <View className="flex-1">
                  <Text
                    className={`text-base font-bold mb-1 ${
                      isDone ? "text-stone-400 linethrough" : "text-stone-800"
                    }`}
                  >
                    {step.title}
                  </Text>
                  {/* Only show text if not done */}
                  {isDone && (
                    <Text className="text-sm text-stone-500 leading-relaxed">
                      {step.text}
                    </Text>
                  )}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Action buttons */}
        <View className="px-6 pt-6 gap-3">
          <TouchableOpacity className="w-full h-14 rounded-full border border-green-700 items-center justify-center">
            <Text className="text-green-700 text-base font-bold">
              ↗ Share Tutorial
            </Text>
          </TouchableOpacity>
          <TouchableOpacity className="w-full h-14 rounded-full border border-stone-200 items-center justify-center opacity-50">
            <Text className="text-stone-400 text-base font-medium">
              ⬇ Save Offline · Coming Soon
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default TutorialDetailScreen;
