import { useRouter } from "expo-router";
import {
  Bell,
  Bookmark,
  ExternalLink,
  Heart,
  MessageCircle,
  Search,
} from "lucide-react-native";
import React from "react";
import {
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Types
type Post = {
  id: string;
  author: string;
  isExpert: boolean;
  timeAgo: string;
  subgroup: string;
  type: "troubleshoot" | "tip" | "question" | "forSale";
  content: string;
  upvotes: number;
  comments: number;
};

// Sample data
// TODO: replace will real API data later
const SAMPLE_POSTS: Post[] = [
  {
    id: "1",
    author: "Kodzo Mensah",
    isExpert: true,
    timeAgo: "2h ago",
    subgroup: "Cocoa Farmers",
    type: "troubleshoot",
    content:
      "My cocoa pods are showing yellow streaks and early dropping. This started 3 weeks after the first rains. Has anyone seen this before?",
    upvotes: 24,
    comments: 11,
  },
  {
    id: "2",
    author: "Kwami Agbozo",
    isExpert: false,
    timeAgo: "5h ago",
    subgroup: "Maize Growers",
    type: "tip",
    content:
      "Pro tip for the major rainy season: Apply NPK fertilizer in split doses - first at planting, second at 6 weeks. Significantly improved my yield last season at Brong-Ahafo",
    upvotes: 47,
    comments: 8,
  },
  {
    id: "3",
    author: "Dr. Kwaku",
    isExpert: true,
    timeAgo: "1d ago",
    subgroup: "Cassava",
    type: "question",
    content:
      "Research question: What traditional methods do you use for cassava mosaic virus prevention? Documenting indigenous knowledge acress regions.",
    upvotes: 63,
    comments: 29,
  },
  {
    id: "4",
    author: "Ami",
    isExpert: false,
    timeAgo: "2d ago",
    subgroup: "Poultry",
    type: "forSale",
    content:
      "50 bags of quality maize available for sale at Akosombo. Good for poultry feed. Contact me directly. Price negotiable for bulk buyers.",
    upvotes: 12,
    comments: 5,
  },
];

// Post type config
// Maps post type to labell, text color and background color
const POST_TYPE_CONFIG = {
  troubleshoot: {
    label: "🔴 Troubleshoot",
    color: "text-red-600",
    bg: "bg-red-50",
  },
  tip: {
    label: "🟢 Tip",
    color: "text-green-600",
    bg: "bg-green-50",
  },
  question: {
    label: "🔵 Question",
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  forSale: {
    label: "🟡 For Sale",
    color: "text-yellow-600",
    bg: "bg-yellow-50",
  },
};

// Post Card
const PostCard = ({ post }: { post: Post }) => {
  const type = POST_TYPE_CONFIG[post.type];
  const router = useRouter();

  return (
    <TouchableOpacity
      onPress={() => router.push("/(details)/post/${post.id")}
      activeOpacity={0.92}
      className="bg-white rounded-2xl p-4 mb-3 border border-stone-100"
    >
      {/* Header */}
      <View className="flex-row items-start justify-between mb-3">
        <View className="flex-row items-center gap-2 flex-1">
          {/* Avatar */}
          <View className="w-10 h-10 rounded-full bg-green-800 items-center justify-center">
            <Text className="text-white text-sm font-bold">
              {post.author
                .split(" ")
                .map((w) => w[0])
                .join("")
                .slice(0, 2)}
            </Text>
          </View>

          {/* Author info */}
          <View className="flex-1">
            <View className="flex-row items-center gap-1 flex-wrap">
              <Text className="text-base font-semibold text-stone-800">
                {post.author}
              </Text>
              {/* Verified expert badge */}
              {post.isExpert && (
                <View className="bg-green-50 px-1.5 py-0.5 rounded-full">
                  <Text className="text-xs text-green-700 font-semibold">
                    ✅ Expert
                  </Text>
                </View>
              )}
            </View>
            <Text className="text-xs text-stone-400">
              {post.timeAgo} · {post.subgroup}
            </Text>
          </View>
        </View>

        {/* Post type chip */}
        <View className={`${type.bg} px-2 py-1 rounded-full`}>
          <Text className={`${type.color} text-xs font-semibold`}>
            {type.label}
          </Text>
        </View>
      </View>
      {/* Content */}
      <Text
        className="text-base text-stone-600 leading-relaxed mb-3"
        numberOfLines={3}
      >
        {post.content}
      </Text>

      {/* Footer */}
      <View className="flex-row items-center border-t border-stone-100 pt-3 gap-1">
        <TouchableOpacity className="flex-1 items-center">
          <Heart size={18} color="#A8A29E" />
          <Text className="text-xs text-stone-400 font-medium">
            {post.upvotes}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity className="flex-1 items-center">
          <MessageCircle size={18} color="#A8A29E" />
          <Text className="text-xs text-stone-400 font-medium">
            {post.comments}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity className="flex-1 items-center">
          <Bookmark size={18} color="#A8A29E" />
          <Text className="text-xs text-stone-400 font-medium">Save</Text>
        </TouchableOpacity>
        <TouchableOpacity className="flex-1 items-center">
          <ExternalLink size={18} color="#A8A29E" />
          <Text className="text-xs text-stone-400 font-medium">Share</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

const Home = () => {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-amber-50">
      <StatusBar barStyle="dark-content" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <View className="px-6 pt-6">
          {/* ── Top bar ── */}
          <View className="flex-row items-center justify-between mb-6">
            {/* Logo */}
            <View className="flex-row items-center gap-1">
              <View className="w-8 h-8 rounded-lg bg-green-800 items-center justify-center">
                <View className="flex-row items-end">
                  <Text
                    className="text-white text-sm font-black"
                    style={{ fontFamily: "Georgia" }}
                  >
                    A
                  </Text>
                  <Text
                    className="text-yellow-400 text-xs font-black"
                    style={{ fontFamily: "Georgia" }}
                  >
                    P
                  </Text>
                </View>
              </View>
              <Text
                className="text-xl font-black text-green-950"
                style={{ fontFamily: "Georgia" }}
              >
                AgriPeer
              </Text>
            </View>

            {/* Action icons */}
            <View className="flex-row items-center gap-3">
              <TouchableOpacity className="w-10 h-10 rounded-full bg-white border border-stone-200 items-center justify-center">
                <Search size={18} color="#57534E" />
              </TouchableOpacity>
              <TouchableOpacity
                className="w-10 h-10 rounded-full bg-white border border-stone-200 items-center justify-center"
                onPress={() => router.push("/(modals)/notifications")}
              >
                <Bell size={18} color="#57534E" />
                <View className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-red-500 border-2 border-white" />
              </TouchableOpacity>
            </View>
          </View>

          {/* ── Greeting ── */}
          <View className="mb-6">
            <Text
              className="text-2xl font-black text-green-950"
              style={{ fontFamily: "Georgia" }}
            >
              Good morning, Yao 🌱
            </Text>
            <View className="self-start mt-2 px-3 py-1 rounded-full bg-blue-100">
              <Text className="text-xs font-semibold text-blue-600">
                🌧 Major Rainy Season
              </Text>
            </View>
          </View>

          {/* ── My Barns ── */}
          <View className="mb-6">
            <View className="flex-row items-center justify-between mb-3">
              <Text className="text-base font-bold text-stone-800">
                Your Barns
              </Text>
              <TouchableOpacity>
                <Text className="text-sm font-semibold text-green-700">
                  See all
                </Text>
              </TouchableOpacity>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View className="flex-row gap-3 pr-6">
                {[
                  { label: "Cocoa", icon: "🍫", unread: 3 },
                  { label: "Maize", icon: "🌾", unread: 0 },
                  { label: "Cassava", icon: "🍠", unread: 1 },
                  { label: "Poultry", icon: "🐔", unread: 0 },
                  { label: "Yam", icon: "🍆", unread: 2 },
                  { label: "More", icon: "➕", unread: 0 },
                ].map((barn) => (
                  <TouchableOpacity
                    key={barn.label}
                    activeOpacity={0.8}
                    className="items-center gap-1"
                  >
                    <View className="w-14 h-14 rounded-full bg-white border border-stone-200 items-center justify-center">
                      <Text style={{ fontSize: 24 }}>{barn.icon}</Text>
                      {barn.unread > 0 && (
                        <View className="absolute top-0 right-0 w-5 h-5 rounded-full bg-red-500 border-2 border-amber-50 items-center justify-center">
                          <Text className="text-white text-xs font-bold">
                            {barn.unread}
                          </Text>
                        </View>
                      )}
                    </View>
                    <Text className="text-xs text-stone-600 font-medium">
                      {barn.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>
          </View>

          {/* ── Seasonal banner ── */}
          <View className="mb-6 bg-blue-50 rounded-2xl p-4 border-l-4 border-blue-400">
            <Text className="text-base font-bold text-blue-700 mb-1">
              🌧 Rainy Season is here!
            </Text>
            <Text className="text-sm text-stone-500 leading-relaxed mb-2">
              Check the Almanac for planting guides and pest alerts for this
              season.
            </Text>
            <TouchableOpacity>
              <Text className="text-sm font-semibold text-green-700">
                View seasonal tutorials →
              </Text>
            </TouchableOpacity>
          </View>

          {/* Feed */}
          <View>
            {/* Section header */}
            <View className="flex-row items-center justify-between mb-3">
              <Text className="text-base font-bold text-stone-800">
                What's happening
              </Text>
            </View>

            {/* Post cards */}
            {SAMPLE_POSTS.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Home;
