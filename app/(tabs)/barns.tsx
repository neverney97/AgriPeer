import { Search, Users } from "lucide-react-native";
import React, { useState } from "react";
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

// ─── Types ────────────────────────────────────────────────────────────────────
type Barn = {
  id: string;
  name: string;
  icon: string;
  category: string;
  members: number;
  posts: number;
  joined: boolean;
  description: string;
};

// ─── Data ─────────────────────────────────────────────────────────────────────
const CATEGORIES = ["All", "Crops", "Livestock", "Equipment", "Seasonal"];

const BARNS: Barn[] = [
  {
    id: "1",
    name: "Cocoa Farmers",
    icon: "🍫",
    category: "Crops",
    members: 12840,
    posts: 3200,
    joined: true,
    description: "Everything cocoa — from planting to fermentation and export.",
  },
  {
    id: "2",
    name: "Maize Farmers",
    icon: "🌾",
    category: "Crops",
    members: 9200,
    posts: 2100,
    joined: true,
    description: "Maize cultivation tips, pest control and market prices.",
  },
  {
    id: "3",
    name: "Cassava",
    icon: "🍠",
    category: "Crops",
    members: 7400,
    posts: 1800,
    joined: true,
    description: "Cassava varieties, processing and value addition.",
  },
  {
    id: "4",
    name: "Poultry Keepers",
    icon: "🐔",
    category: "Livestock",
    members: 5600,
    posts: 1400,
    joined: false,
    description:
      "Broilers, layers and local breeds — feeding, health and housing.",
  },
  {
    id: "5",
    name: "Yam Farmers",
    icon: "🍆",
    category: "Crops",
    members: 4300,
    posts: 980,
    joined: true,
    description: "Yam cultivation across all Ghanaian regions.",
  },
  {
    id: "6",
    name: "Tomato Growers",
    icon: "🍅",
    category: "Crops",
    members: 3800,
    posts: 860,
    joined: false,
    description: "Tomato farming, irrigation and post-harvest handling.",
  },
  {
    id: "7",
    name: "Rice Farmers",
    icon: "🍚",
    category: "Crops",
    members: 3100,
    posts: 720,
    joined: false,
    description: "Lowland and upland rice cultivation across Ghana.",
  },
  {
    id: "8",
    name: "Cattle Rearers",
    icon: "🐄",
    category: "Livestock",
    members: 2900,
    posts: 640,
    joined: false,
    description: "Cattle breeding, grazing and veterinary support.",
  },
  {
    id: "9",
    name: "Aquaculture",
    icon: "🐟",
    category: "Livestock",
    members: 2100,
    posts: 480,
    joined: false,
    description: "Fish farming, pond management and tilapia production.",
  },
  {
    id: "10",
    name: "Farm Equipment",
    icon: "🚜",
    category: "Equipment",
    members: 1800,
    posts: 390,
    joined: false,
    description: "Tractors, irrigation, mechanization and repairs.",
  },
  {
    id: "11",
    name: "Seasonal Tips",
    icon: "🌦",
    category: "Seasonal",
    members: 6700,
    posts: 1500,
    joined: false,
    description: "Rainy and dry season farming guides and alerts.",
  },
  {
    id: "12",
    name: "Plantain",
    icon: "🍌",
    category: "Crops",
    members: 2600,
    posts: 560,
    joined: false,
    description: "Plantain and banana cultivation across forest zones.",
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
// Format large member counts e.g. 12840 → 12.8k
const formatCount = (n: number): string =>
  n >= 1000 ? `${(n / 1000).toFixed(1)}k` : `${n}`;

// ─── Screen ───────────────────────────────────────────────────────────────────
export default function BarnsScreen(): React.JSX.Element {
  const [search, setSearch] = useState<string>("");
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [barns, setBarns] = useState<Barn[]>(BARNS);

  // Filter barns by search text and active category
  const filtered = barns.filter((b) => {
    const matchesSearch = b.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      activeCategory === "All" || b.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  // Toggle join/leave a barn
  const toggleJoin = (id: string) => {
    setBarns((prev) =>
      prev.map((b) => (b.id === id ? { ...b, joined: !b.joined } : b)),
    );
  };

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
            {CATEGORIES.map((cat) => (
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
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View className="bg-white rounded-2xl p-4 mb-3 border border-stone-100">
            {/* Barn header */}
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
                      {formatCount(item.members)} members ·{" "}
                      {formatCount(item.posts)} posts
                    </Text>
                  </View>
                </View>
              </View>

              {/* Join / Joined button */}
              <TouchableOpacity
                onPress={() => toggleJoin(item.id)}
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

            {/* Description */}
            <Text
              className="text-sm text-stone-500 leading-relaxed"
              numberOfLines={2}
            >
              {item.description}
            </Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}
