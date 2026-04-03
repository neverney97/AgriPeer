import { fetchProfile } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { useRouter } from "expo-router";
import { ChevronRight, Settings } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import {
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// ─── Screen ───────────────────────────────────────────────────────────────────
const ProfileScreen = () => {
  const router = useRouter();
  const { signOut } = useAuth();
  const [activeTab, setActiveTab] = useState<string>("Posts");
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    loadProfile();
  }, []);

  // ── Load profile from Supabase ──
  const loadProfile = async () => {
    try {
      setLoading(true);
      const data = await fetchProfile();
      setProfile(data);
    } catch (error) {
      console.log("Error loading profile:", error);
    } finally {
      setLoading(false);
    }
  };

  // ── Loading state ──
  if (loading) {
    return (
      <SafeAreaView className="flex-1 bg-amber-50 items-center justify-center">
        <StatusBar barStyle="dark-content" />
        <Text style={{ fontSize: 48 }}>🌾</Text>
        <Text className="text-base text-stone-400 mt-4 font-medium">
          Loading profile...
        </Text>
      </SafeAreaView>
    );
  }

  // ── Stats data ──
  const stats = [
    { label: "Posts", value: profile?.post_count ?? 0 },
    { label: "Tutorials", value: profile?.tutorial_count ?? 0 },
    { label: "Votes", value: profile?.vote_count ?? 0 },
  ];

  // ── Crops ──
  const crops = profile?.crops?.map((c: any) => c.crop) ?? [];

  // ── Initials ──
  const initials =
    profile?.name
      ?.split(" ")
      .map((w: string) => w[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() ?? "??";

  return (
    <SafeAreaView className="flex-1 bg-amber-50">
      <StatusBar barStyle="dark-content" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* ── Hero card ── */}
        <View
          className="bg-white mx-4 mt-4 rounded-2xl overflow-hidden"
          style={{
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.06,
            shadowRadius: 8,
            elevation: 3,
          }}
        >
          {/* Green header banner */}
          <View className="bg-green-800 h-20 items-end px-4 pt-4">
            <TouchableOpacity
              onPress={async () => {
                await signOut();
                router.replace("/(screens)/login");
              }}
              className="w-9 h-9 rounded-full bg-white/20 items-center justify-center"
            >
              <Settings size={18} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          {/* Avatar — overlaps banner */}
          <View className="items-center" style={{ marginTop: -40 }}>
            <View
              className="w-20 h-20 rounded-full bg-green-700 items-center justify-center border-4 border-white"
              style={{
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.15,
                shadowRadius: 8,
                elevation: 4,
              }}
            >
              <Text className="text-white text-2xl font-black">{initials}</Text>
            </View>
          </View>

          {/* Name + role + region */}
          <View className="items-center px-6 pt-3 pb-4">
            <Text
              className="text-2xl font-black text-green-950 mb-1"
              style={{ fontFamily: "Georgia" }}
            >
              {profile?.name ?? "AgriPeer User"}
            </Text>
            <View className="flex-row items-center gap-2 flex-wrap justify-center">
              <View className="bg-green-50 px-3 py-1 rounded-full border border-green-200">
                <Text className="text-sm text-green-700 font-semibold">
                  🌱 {profile?.role ?? "Farmer"}
                </Text>
              </View>
              <View className="bg-stone-50 px-3 py-1 rounded-full border border-stone-200">
                <Text className="text-sm text-stone-500 font-medium">
                  📍 {profile?.region ?? "Ghana"}
                </Text>
              </View>
            </View>
          </View>

          {/* ── Stats row ── */}
          <View className="flex-row border-t border-stone-100">
            {stats.map((stat, i) => (
              <View
                key={stat.label}
                className={`flex-1 items-center py-4 ${
                  i < stats.length - 1 ? "border-r border-stone-100" : ""
                }`}
              >
                <Text className="text-2xl font-black text-green-700">
                  {stat.value}
                </Text>
                <Text className="text-xs text-stone-400 font-medium mt-0.5">
                  {stat.label}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* ── Crops card ── */}
        {crops.length > 0 && (
          <View
            className="bg-white mx-4 mt-3 rounded-2xl p-4"
            style={{
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.06,
              shadowRadius: 8,
              elevation: 2,
            }}
          >
            <Text className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-3">
              My Crops
            </Text>
            <View className="flex-row flex-wrap gap-2">
              {crops.map((crop: string) => (
                <View
                  key={crop}
                  className="px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200"
                >
                  <Text className="text-sm text-stone-600 font-medium">
                    {crop}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* ── Edit profile button ── */}
        <View className="mx-4 mt-3">
          <TouchableOpacity
            className="w-full h-12 rounded-2xl border border-green-700 items-center justify-center flex-row gap-2 bg-white"
            style={{
              shadowColor: "#2D5A27",
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 6,
              elevation: 2,
            }}
          >
            <Text className="text-green-700 text-base font-bold">
              ✏ Edit Profile
            </Text>
          </TouchableOpacity>
        </View>

        {/* ── Become Expert CTA ── */}
        {!profile?.is_verified && (
          <TouchableOpacity
            onPress={() => router.push("/(details)/expert-verification")}
            className="mx-4 mt-3 p-4 rounded-2xl bg-amber-50 border border-yellow-400 flex-row items-center gap-3"
            style={{
              shadowColor: "#C9A63A",
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.15,
              shadowRadius: 6,
              elevation: 2,
            }}
          >
            <View className="w-12 h-12 rounded-2xl bg-yellow-100 items-center justify-center">
              <Text style={{ fontSize: 24 }}>🎓</Text>
            </View>
            <View className="flex-1">
              <Text className="text-base font-bold text-yellow-700">
                Become a Verified Expert
              </Text>
              <Text className="text-sm text-stone-400 mt-0.5">
                Share your credentials and help more farmers
              </Text>
            </View>
            <ChevronRight size={18} color="#C9A63A" />
          </TouchableOpacity>
        )}

        {/* ── Tab bar ── */}
        <View
          className="flex-row mt-4 mx-4 bg-white rounded-2xl overflow-hidden"
          style={{
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.06,
            shadowRadius: 8,
            elevation: 2,
          }}
        >
          {["Posts", "Tutorials", "Saved"].map((tab, i) => (
            <TouchableOpacity
              key={tab}
              onPress={() => setActiveTab(tab)}
              className={`flex-1 py-3 items-center ${
                i < 2 ? "border-r border-stone-100" : ""
              } ${activeTab === tab ? "bg-green-50" : "bg-white"}`}
            >
              <Text
                className={`text-sm font-semibold ${
                  activeTab === tab ? "text-green-700" : "text-stone-400"
                }`}
              >
                {tab}
              </Text>
              {activeTab === tab && (
                <View className="w-4 h-0.5 bg-green-700 rounded-full mt-1" />
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* ── Empty state ── */}
        <View
          className="bg-white mx-4 mt-3 rounded-2xl p-10 items-center"
          style={{
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.05,
            shadowRadius: 6,
            elevation: 2,
          }}
        >
          <Text style={{ fontSize: 48 }}>🌾</Text>
          <Text className="text-lg font-bold text-stone-500 mt-4 mb-1">
            No {activeTab.toLowerCase()} yet
          </Text>
          <Text className="text-sm text-stone-400 text-center">
            Your {activeTab.toLowerCase()} will appear here.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProfileScreen;
