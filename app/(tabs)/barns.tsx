import { fetchBarns, fetchMyBarns, joinBarn, leaveBarn } from "@/lib/api";
import { useRouter } from "expo-router";
import { Search, Users } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import {
  FlatList,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// ─── Helpers ──────────────────────────────────────────────────────────────────
// Format large numbers e.g. 12840 → 12.8k
const formatCount = (n: number): string =>
  n >= 1000 ? `${(n / 1000).toFixed(1)}k` : `${n}`;

// ─── Screen ───────────────────────────────────────────────────────────────────
export default function BarnsScreen(): React.JSX.Element {
  const router = useRouter();
  const [search, setSearch] = useState<string>("");
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [barns, setBarns] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    loadBarns();
  }, []);

  // ── Load all barns and mark which ones the user has joined ──
  const loadBarns = async () => {
    try {
      setLoading(true);
      const [allBarns, myBarns] = await Promise.all([
        fetchBarns(),
        fetchMyBarns(),
      ]);

      // Mark barns the user has already joined
      const myBarnIds = new Set(myBarns.map((b: any) => b.id));
      const barnsWithJoined = allBarns.map((b: any) => ({
        ...b,
        joined: myBarnIds.has(b.id),
      }));
      setBarns(barnsWithJoined ?? []);
    } catch (error) {
      console.log("Error loading barns:", error);
    } finally {
      setLoading(false);
    }
  };

  // ── Toggle join / leave a barn ──
  const toggleJoin = async (id: string, joined: boolean) => {
    try {
      // Optimistically update UI before API call
      setBarns((prev) =>
        prev.map((b) => (b.id === id ? { ...b, joined: !joined } : b)),
      );
      if (joined) {
        await leaveBarn(id);
      } else {
        await joinBarn(id);
      }
    } catch (error) {
      // Revert on error
      setBarns((prev) =>
        prev.map((b) => (b.id === id ? { ...b, joined: joined } : b)),
      );
      console.log("Error toggling barn:", error);
    }
  };

  // ── Get unique categories from real barn data ──
  const categories = ["All", ...new Set(barns.map((b) => b.category))];

  // ── Filter barns by search and category ──
  const filtered = barns.filter((b) => {
    const matchesSearch = b.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      activeCategory === "All" || b.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <SafeAreaView className="flex-1 bg-amber-50">
      <StatusBar barStyle="dark-content" />

      <View className="px-6 pt-6">
        {/* ── Header ── */}
        <Text
          className="text-3xl font-black text-green-950 mb-1"
          style={{ fontFamily: "Georgia" }}
        >
          🌾 Barns
        </Text>
        <Text className="text-base text-stone-500 mb-4">
          Find and join your farming community
        </Text>

        {/* ── Search bar ── */}
        <View className="flex-row items-center bg-white rounded-2xl px-4 h-12 border border-stone-200 mb-4">
          <Search size={16} color="#A8A29E" />
          <TextInput
            className="flex-1 ml-2 text-base text-stone-800"
            placeholder="Search barns..."
            placeholderTextColor="#A8A29E"
            value={search}
            onChangeText={setSearch}
          />
        </View>

        {/* ── Category filter chips ── */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="mb-4"
        >
          <View className="flex-row gap-2 pr-6">
            {categories.map((cat) => (
              <TouchableOpacity
                key={cat}
                onPress={() => setActiveCategory(cat)}
                className={`px-4 h-9 rounded-full items-center justify-center border ${
                  activeCategory === cat
                    ? "bg-green-800 border-green-800"
                    : "bg-white border-stone-200"
                }`}
              >
                <Text
                  className={`text-sm font-semibold ${
                    activeCategory === cat ? "text-white" : "text-stone-600"
                  }`}
                >
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>

      {/* ── Barn list ── */}
      {loading ? (
        // ── Skeleton loaders ──
        <View className="px-6">
          {[1, 2, 3, 4].map((i) => (
            <View
              key={i}
              className="bg-white rounded-2xl p-4 mb-3 border border-stone-100"
            >
              <View className="flex-row gap-3 items-center">
                <View className="w-12 h-12 rounded-xl bg-stone-200" />
                <View className="flex-1 gap-2">
                  <View className="w-32 h-4 rounded-full bg-stone-200" />
                  <View className="w-24 h-3 rounded-full bg-stone-100" />
                </View>
              </View>
            </View>
          ))}
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 100 }}
          showsVerticalScrollIndicator={false}
          // ── Empty state ──
          ListEmptyComponent={() => (
            <View className="items-center py-16">
              <Text style={{ fontSize: 52 }}>🌾</Text>
              <Text className="text-lg font-bold text-stone-500 mt-4 mb-2">
                No barns found
              </Text>
              <Text className="text-base text-stone-400 text-center">
                Try a different search or category.
              </Text>
            </View>
          )}
          renderItem={({ item }) => (
            <TouchableOpacity
              activeOpacity={0.88}
              onPress={() => router.push(`/(details)/barn/${item.id}`)}
              className="bg-white rounded-2xl p-4 mb-3 border border-stone-100"
            >
              {/* ── Barn header ── */}
              <View className="flex-row items-start justify-between mb-2">
                <View className="flex-row items-center gap-3 flex-1">
                  {/* Icon */}
                  <View className="w-12 h-12 rounded-xl bg-amber-50 border border-stone-200 items-center justify-center">
                    <Text style={{ fontSize: 24 }}>{item.icon}</Text>
                  </View>

                  {/* Name + members */}
                  <View className="flex-1">
                    <Text className="text-base font-bold text-stone-800">
                      {item.name}
                    </Text>
                    <View className="flex-row items-center gap-1 mt-0.5">
                      <Users size={11} color="#A8A29E" />
                      <Text className="text-xs text-stone-400">
                        {formatCount(item.member_count)} members ·{" "}
                        {formatCount(item.post_count)} posts
                      </Text>
                    </View>
                  </View>
                </View>

                {/* Join / Leave button */}
                <TouchableOpacity
                  onPress={(e) => {
                    e.stopPropagation();
                    toggleJoin(item.id, item.joined);
                  }}
                  className={`px-4 h-8 rounded-full items-center justify-center border ${
                    item.joined
                      ? "bg-white border-green-700"
                      : "bg-green-800 border-green-800"
                  }`}
                >
                  <Text
                    className={`text-xs font-bold ${
                      item.joined ? "text-green-700" : "text-white"
                    }`}
                  >
                    {item.joined ? "✓ Joined" : "+ Join"}
                  </Text>
                </TouchableOpacity>
              </View>

              {/* ── Description ── */}
              <Text
                className="text-sm text-stone-500 leading-relaxed"
                numberOfLines={2}
              >
                {item.description}
              </Text>
            </TouchableOpacity>
          )}
        />
      )}
    </SafeAreaView>
  );
}
