import { fetchTutorials } from "@/lib/api";
import { useRouter } from "expo-router";
import { Search } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import {
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// ─── Screen ───────────────────────────────────────────────────────────────────
const Almanac = () => {
  const router = useRouter();
  const [search, setSearch] = useState<string>("");
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [tutorials, setTutorials] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [showSeasonBanner, setShowSeasonBanner] = useState<boolean>(true);

  useEffect(() => {
    loadTutorials();
  }, []);

  // ── Load tutorials from Supabase ──
  const loadTutorials = async () => {
    try {
      setLoading(true);
      const data = await fetchTutorials();
      setTutorials(data ?? []);
    } catch (error) {
      console.log("Error loading tutorials:", error);
    } finally {
      setLoading(false);
    }
  };

  // ── Get unique filter categories from real data ──
  const filters = [
    "All",
    ...new Set(tutorials.map((t) => t.barn?.name).filter(Boolean)),
  ];

  // ── Filter tutorials ──
  const featured = tutorials.find((t) => t.is_featured);
  const filtered = tutorials.filter((t) => {
    const matchesFilter =
      activeFilter === "All" || t.barn?.name === activeFilter;
    const matchesSearch = t.title.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch && !t.is_featured;
  });

  return (
    <SafeAreaView className="flex-1 bg-amber-50">
      <StatusBar barStyle="dark-content" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <View className="px-6 pt-6">
          {/* ── Header ── */}
          <Text
            className="text-3xl font-black text-green-950 mb-1"
            style={{ fontFamily: "Georgia" }}
          >
            📖 The Almanac
          </Text>
          <Text className="text-base text-stone-500 mb-4">
            Peer-verified farming tutorials
          </Text>

          {/* ── Search bar ── */}
          <View
            className="flex-row items-center bg-white rounded-2xl px-4 h-12 border border-stone-200 mb-4"
            style={{
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 1 },
              shadowOpacity: 0.05,
              shadowRadius: 4,
              elevation: 1,
            }}
          >
            <Search size={16} color="#A8A29E" />
            <TextInput
              className="flex-1 ml-2 text-base text-stone-800"
              placeholder="Search tutorials..."
              placeholderTextColor="#A8A29E"
              value={search}
              onChangeText={setSearch}
            />
          </View>

          {/* ── Season banner ── */}
          {showSeasonBanner && (
            <View
              className="flex-row items-center justify-between bg-yellow-400 rounded-2xl px-4 py-3 mb-4"
              style={{
                shadowColor: "#C9A63A",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.2,
                shadowRadius: 6,
                elevation: 2,
              }}
            >
              <Text className="text-sm font-bold text-green-950 flex-1">
                🌧 Major Rainy Season — Tutorials for now
              </Text>
              <TouchableOpacity onPress={() => setShowSeasonBanner(false)}>
                <Text className="text-green-950 font-bold text-base ml-2">
                  ✕
                </Text>
              </TouchableOpacity>
            </View>
          )}

          {/* ── Filter chips ── */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="mb-6"
          >
            <View className="flex-row gap-2 pr-6">
              {filters.map((filter) => (
                <TouchableOpacity
                  key={filter}
                  onPress={() => setActiveFilter(filter)}
                  className={`px-4 h-9 rounded-full items-center justify-center border ${
                    activeFilter === filter
                      ? "bg-green-800 border-green-800"
                      : "bg-white border-stone-200"
                  }`}
                  style={
                    activeFilter === filter
                      ? {
                          shadowColor: "#2D5A27",
                          shadowOffset: { width: 0, height: 2 },
                          shadowOpacity: 0.2,
                          shadowRadius: 4,
                          elevation: 2,
                        }
                      : {}
                  }
                >
                  <Text
                    className={`text-sm font-semibold ${
                      activeFilter === filter ? "text-white" : "text-stone-600"
                    }`}
                  >
                    {filter}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>

          {/* ── Featured tutorial ── */}
          {!loading && featured && (
            <View className="mb-6">
              <View className="flex-row items-center justify-between mb-3">
                <Text className="text-base font-bold text-stone-800">
                  Featured Tutorial
                </Text>
              </View>
              <TouchableOpacity
                onPress={() =>
                  router.push(`/(details)/tutorial/${featured.id}`)
                }
                activeOpacity={0.9}
                className="w-full h-48 rounded-2xl overflow-hidden bg-green-900 justify-end p-4"
                style={{
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.15,
                  shadowRadius: 12,
                  elevation: 4,
                }}
              >
                {/* Background emoji */}
                <Text
                  style={{
                    fontSize: 120,
                    position: "absolute",
                    right: -10,
                    top: -10,
                    opacity: 0.2,
                  }}
                >
                  {featured.barn?.icon ?? "🌾"}
                </Text>

                {/* Verified pill */}
                <View className="self-start bg-white/20 px-3 py-1 rounded-full mb-2">
                  <Text className="text-white text-xs font-semibold">
                    ✅ Verified by {featured.verified_count} farmers
                  </Text>
                </View>

                {/* Title */}
                <Text
                  className="text-white text-xl font-black mb-1"
                  style={{ fontFamily: "Georgia" }}
                >
                  {featured.title}
                </Text>

                {/* Meta */}
                <Text className="text-white/70 text-xs">
                  {featured.steps?.length ?? 0} steps · {featured.read_time} ·{" "}
                  {featured.barn?.name}
                </Text>
              </TouchableOpacity>
            </View>
          )}

          {/* ── Tutorial list ── */}
          <View>
            <View className="flex-row items-center justify-between mb-3">
              <Text className="text-base font-bold text-stone-800">
                All Tutorials
              </Text>
              {!loading && (
                <Text className="text-sm text-stone-400">
                  {filtered.length} tutorials
                </Text>
              )}
            </View>

            {loading ? (
              // ── Skeleton loaders ──
              [1, 2, 3].map((i) => (
                <View
                  key={i}
                  className="flex-row bg-white rounded-2xl mb-3 overflow-hidden border border-stone-100"
                  style={{
                    shadowColor: "#000",
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.05,
                    shadowRadius: 6,
                    elevation: 2,
                  }}
                >
                  <View className="w-24 h-24 bg-stone-200" />
                  <View className="flex-1 p-3 gap-2">
                    <View className="w-3/4 h-4 rounded-full bg-stone-200" />
                    <View className="w-1/2 h-3 rounded-full bg-stone-100" />
                    <View className="w-1/4 h-3 rounded-full bg-stone-100" />
                  </View>
                </View>
              ))
            ) : filtered.length > 0 ? (
              filtered.map((tutorial) => (
                <TouchableOpacity
                  key={tutorial.id}
                  onPress={() =>
                    router.push(`/(details)/tutorial/${tutorial.id}`)
                  }
                  activeOpacity={0.88}
                  className="flex-row bg-white rounded-2xl mb-3 overflow-hidden border border-stone-100"
                  style={{
                    shadowColor: "#000",
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.06,
                    shadowRadius: 8,
                    elevation: 2,
                  }}
                >
                  {/* Thumbnail */}
                  <View className="w-24 h-24 bg-green-900 items-center justify-center">
                    <Text style={{ fontSize: 40 }}>
                      {tutorial.barn?.icon ?? "🌾"}
                    </Text>
                  </View>

                  {/* Info */}
                  <View className="flex-1 p-3 justify-between">
                    <Text
                      className="text-base font-semibold text-stone-800 leading-snug"
                      numberOfLines={2}
                    >
                      {tutorial.title}
                    </Text>
                    <Text className="text-xs text-stone-400 mt-1">
                      {tutorial.barn?.name} · {tutorial.steps?.length ?? 0}{" "}
                      steps · {tutorial.read_time}
                    </Text>
                    <View className="flex-row items-center justify-between mt-2">
                      {tutorial.is_verified ? (
                        <View className="bg-green-50 px-2 py-0.5 rounded-full border border-green-200">
                          <Text className="text-xs text-green-700 font-semibold">
                            ✅ Verified
                          </Text>
                        </View>
                      ) : (
                        <View className="bg-stone-100 px-2 py-0.5 rounded-full">
                          <Text className="text-xs text-stone-400 font-semibold">
                            ⏳ Awaiting
                          </Text>
                        </View>
                      )}
                      <TouchableOpacity>
                        <Text style={{ fontSize: 16 }}>🔖</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </TouchableOpacity>
              ))
            ) : (
              // ── Empty state ──
              <View
                className="bg-white rounded-2xl p-10 items-center"
                style={{
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.05,
                  shadowRadius: 6,
                  elevation: 2,
                }}
              >
                <Text style={{ fontSize: 48 }}>📖</Text>
                <Text className="text-lg font-bold text-stone-500 mt-4 mb-1">
                  No tutorials yet
                </Text>
                <Text className="text-sm text-stone-400 text-center">
                  {search
                    ? `No results for "${search}"`
                    : "Be the first to share your farming knowledge!"}
                </Text>
              </View>
            )}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Almanac;
