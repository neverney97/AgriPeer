import { useRouter } from "expo-router";
import { Search } from "lucide-react-native";
import React, { useState } from "react";
import {
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Types
type Tutorial = {
  id: string;
  title: string;
  subgroup: string;
  steps: number;
  readTime: string;
  verified: boolean;
  verifiedCount: number;
  author: string;
  isFeatured: boolean;
  emoji: string;
};

// Data
const TUTORIALS: Tutorial[] = [
  {
    id: "t1",
    title: "Managing Black Pod Disease in Cocoa Farms",
    subgroup: "Cocoa",
    steps: 12,
    readTime: "15 min",
    verified: true,
    verifiedCount: 34,
    author: "Dr. Mawuenam",
    isFeatured: true,
    emoji: "🍫",
  },
  {
    id: "t2",
    title: "Intercropping Maize and Cowpea for Higher Yield",
    subgroup: "Maize",
    steps: 8,
    readTime: "10 min",
    verified: true,
    verifiedCount: 21,
    author: "Edinam",
    isFeatured: false,
    emoji: "🌾",
  },
  {
    id: "t3",
    title: "Cassava Mosaic Virus: Prevention and Management",
    subgroup: "Cassava",
    steps: 10,
    readTime: "12 min",
    verified: false,
    verifiedCount: 5,
    author: "Senyo",
    isFeatured: false,
    emoji: "🍠",
  },
  {
    id: "t4",
    title: "Preparing Land for the Major Rainy Season",
    subgroup: "Seasonal",
    steps: 6,
    readTime: "8 min",
    verified: true,
    verifiedCount: 58,
    author: "MOFA Extension",
    isFeatured: false,
    emoji: "🌦",
  },
  {
    id: "t5",
    title: "Yam Staking Techniques for Maximum Yield",
    subgroup: "Yam",
    steps: 7,
    readTime: "9 min",
    verified: true,
    verifiedCount: 18,
    author: "Fafa",
    isFeatured: false,
    emoji: "🍆",
  },
  {
    id: "t6",
    title: "Poultry Vaccination Schedule for Broilers",
    subgroup: "Poultry",
    steps: 9,
    readTime: "11 min",
    verified: true,
    verifiedCount: 27,
    author: "Dr. Sena",
    isFeatured: false,
    emoji: "🐔",
  },
];

const Almanac = () => {
  const [search, setSearch] = useState<string>("");
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-amber-50">
      <StatusBar barStyle="dark-content" />
      <ScrollView
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <View className="px-6 pt-6">
          {/* Header */}
          <Text
            className="text-3xl font-black text-green-950 mb-1"
            style={{ fontFamily: "Georgia" }}
          >
            📖 The Almanac
          </Text>
          <Text className="text-base text-stone-500 mb-4">
            Peer-verified farming tutorials
          </Text>

          {/* Search bar */}
          <View className="flex-row items-center bg-white rounded-2xl px-4 h-12 border border-stone-200 mb-4">
            <Search size={16} color="#A8A29E" />
            <TextInput
              className="flex-1 ml-2 text-base text-stone-800"
              placeholder="Search tutorials..."
              placeholderTextColor="#A8A29E"
              value={search}
              onChangeText={setSearch}
            />
          </View>

          {/* Season banner */}
          <View className="flex-row items-center justify-between bg-yellow-400 rounded-2xl px-4 py-3 mb-4">
            <Text className="text-sm font-bold text-green-950 flex-1">
              🌧 Major Rainy Season — Tutorials for now
            </Text>
            <TouchableOpacity>
              <Text className="text-green-950 font-bold text-base">✕</Text>
            </TouchableOpacity>
          </View>

          {/* Filter chips */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="mb-6"
          >
            <View className="flex-row gap-2 pr-6">
              {[
                "All",
                "Cocoa",
                "Maize",
                "Cassava",
                "Yam",
                "Poultry",
                "Seasonal",
              ].map((filter) => (
                <TouchableOpacity
                  key={filter}
                  onPress={() => setActiveFilter(filter)}
                  className={`px-4 h-9 rounded-full items-center justify-center border ${
                    activeFilter === filter
                      ? "bg-green-600 border-green-600"
                      : "bg-white border-stone-200"
                  }`}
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

          {/* Featured Tutorial */}
          {(() => {
            const featured = TUTORIALS.find((t) => t.isFeatured);
            if (!featured) return null;
            return (
              <View className="mb-6">
                <View className="flex-row items-center justify-between mb-3">
                  <Text className="text-base font-bold text-stone-800">
                    Featured Tutorial
                  </Text>
                </View>
                <TouchableOpacity
                  activeOpacity={0.9}
                  className="w-full h-48 rounded-2xl overflow-hidden bg-green-900 justify-end p-4"
                  onPress={() => router.push("/(details)/tutorial/t1")}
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
                    {featured.emoji}
                  </Text>

                  {/* Verified pill */}
                  <View className="self-start bg-white/20 px-3 py-1 rounded-full mb-2">
                    <Text className="text-white text-xs font-semibold">
                      ✅ Verified by {featured.verifiedCount} farmers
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
                    {featured.steps} steps · {featured.readTime} ·{" "}
                    {featured.subgroup}
                  </Text>
                </TouchableOpacity>
              </View>
            );
          })()}

          {/* Tutoriaal list */}
          <View>
            <View className="flex-roww items-center justify-center mb-3">
              <Text className="text-base font-bold text-stone-800">
                All Tutorials
              </Text>
            </View>

            {/* Filter tutorials by active filter */}
            {TUTORIALS.filter((t) => {
              const matchesFilter =
                activeFilter === "All" || t.subgroup === activeFilter;
              const matchesSearch = t.title
                .toLowerCase()
                .includes(search.toLowerCase());
              return matchesFilter && matchesSearch && !t.isFeatured;
            }).map((tutorial) => (
              <TouchableOpacity
                key={tutorial.id}
                onPress={() =>
                  router.push("/(details)/tutorial/${tutorial.id}")
                }
                activeOpacity={0.88}
                className="flex-row bg-white rounded-2xl mb-3 overflow-hidden border border-stone-100"
              >
                {/* Thumbnail */}
                <View className="w-24 bg-green-900 items-center justify-center">
                  <Text style={{ fontSize: 40 }}>{tutorial.emoji}</Text>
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
                    {tutorial.subgroup} · {tutorial.steps} steps ·{" "}
                    {tutorial.readTime}
                  </Text>

                  {/* Verified / Pending badge + bookmark */}
                  <View className="flex-row items-center justify-between mt-2">
                    {tutorial.verified ? (
                      <View className="bg-green-50 px-2 py-0.5 rounded-full">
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
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Almanac;
