import { useAuth } from "@/lib/auth";
import { useRouter } from "expo-router";
import { Settings } from "lucide-react-native";
import React, { useState } from "react";
import {
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Sample user data
// TODO: replace with real user data from API
const USER = {
  name: "Yao Mensah",
  role: "Farmer",
  region: "Volta Region",
  verified: false,
  stats: { posts: 23, tutorials: 5, votes: 142 },
  crops: ["🌾 Maize", "🍫 Cocoa", "🍠 Cassava"],
};

const ProfileScreen = () => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<string>("Posts");
  const { signOut } = useAuth();

  return (
    <SafeAreaView className="flex-1 bg-amber-50">
      <StatusBar barStyle="dark-content" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* Top section */}
        <View className="bg-white px-6 pt-6 border-b border-stone-200">
          <TouchableOpacity
            className="self-end mb-4"
            onPress={async () => {
              await signOut();
              router.replace("/(screens)/login");
            }}
          >
            <Settings size={22} color="#57534E" />
          </TouchableOpacity>

          {/* Avatar + name */}
          <View className="items-center mb-4">
            {/* Avatar */}
            <View className="w-24 h-24 rounded-full bg-green-800 items-center justify-center mb-3 border-4 border-green-100">
              <Text className="text-white text-3xl font-black">
                {USER.name
                  .split(" ")
                  .map((w) => w[0])
                  .join("")
                  .slice(0, 2)}
              </Text>
            </View>

            {/* Name */}
            <Text
              className="text-2xl font-black text-green-950 mb-1"
              style={{ fontFamily: "Georgia" }}
            >
              {USER.name}
            </Text>

            {/* Role + region */}
            <View className="flex-row items-center gap-2">
              <View className="bg-green-50 px-3 py-1 rounded-full ">
                <Text className="text-sm text-green-700 font-semibold">
                  🌱 {USER.role}
                </Text>
              </View>
              <Text className="text-sm text-stone-400">📍 {USER.region}</Text>
            </View>
          </View>

          {/* Stats row */}
          <View className="flex-row border-t border-b border-stone-100 py-4 mb-4">
            {Object.entries(USER.stats).map(([key, val]) => (
              <View key={key} className="flex-1 items-center">
                <Text className="text-2xl font-black text-green-700">
                  {val}
                </Text>
                <Text className="text-xs text-stone-400 font-medium capitalize">
                  {key}
                </Text>
              </View>
            ))}
          </View>

          {/* Crops chips */}
          <View className="flex-row flex-wrap justify-center gap-2 mb-4">
            {USER.crops.map((crop) => (
              <View
                key={crop}
                className="px-3 py-1 rounded-full bg-amber-50 border border-stone-200"
              >
                <Text className="text-sm text-stone-600 font-medium">
                  {crop}
                </Text>
              </View>
            ))}
          </View>

          {/* Edit profile button */}
          <TouchableOpacity className="w-full h-12 rounded-full border border-green-700 items-center justify-center">
            <Text className="text-green-700 text-base font-bold">
              ✏ Edit Profile
            </Text>
          </TouchableOpacity>
        </View>

        {/* Become Expert CTA */}
        {!USER.verified && (
          <TouchableOpacity
            onPress={() => router.push("/(details)/expert-verification")}
            className="mx-6 mt-4 p-4 rounded-2xl bg-amber-50 border border-yellow-400 flex-row items-center gap-3"
          >
            <Text style={{ fontSize: 28 }}>🎓</Text>
            <View className="flex-1">
              <Text className="text-base font-bold text-yellow-700">
                Become a Verified Expert
              </Text>
              <Text className="text-sm text-stone-400">
                Share your credentials and help more farmers
              </Text>
            </View>
            <Text className="text-yellow-700 text-lg font-bold">→</Text>
          </TouchableOpacity>
        )}

        {/* Tab bar */}
        <View className="flex-row border-b border-stone-200 mt-4 bg-white">
          {["Posts", "Tutorials", "Saved"].map((tab) => (
            <TouchableOpacity
              key={tab}
              onPress={() => setActiveTab(tab)}
              className={`flex-1 py-3 items-center border-b-2 ${
                activeTab === tab ? "border-green-700" : "border-transparent"
              }`}
            >
              <Text
                className={`text-sm font-semibold ${
                  activeTab === tab ? "text-green-700" : "text-stone-400"
                }`}
              >
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Empty state */}
        <View className="items-center pt-16 px-8">
          <Text style={{ fontSize: 52 }}>🌾</Text>
          <Text className="text-lg font-bold text-stone-500 mt-4 mb-2">
            No {activeTab.toLowerCase()} yet
          </Text>
          <Text className="text-base text-stone-400 text-center">
            Your {activeTab.toLowerCase()} will appear here
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProfileScreen;
