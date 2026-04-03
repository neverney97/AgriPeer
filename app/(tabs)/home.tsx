import {
  checkVote,
  fetchMyBarns,
  fetchPosts,
  removeUpvote,
  upvotePost,
} from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { useRouter } from "expo-router";
import {
  Bell,
  Bookmark,
  ExternalLink,
  Heart,
  MessageCircle,
  Search,
} from "lucide-react-native";
import React, { useEffect, useState } from "react";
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

// Post Card
const PostCard = ({ post, onPress }: { post: Post; onPress: () => void }) => {
  const router = useRouter();
  const [voted, setVoted] = useState<boolean>(false);
  const [voteCount, setVoteCount] = useState<number>(post.upvotes);

  useEffect(() => {
    checkVote(post.id).then(setVoted);
  }, [post.id]);

  const handleVote = async () => {
    try {
      if (voted) {
        await removeUpvote(post.id);
        setVoted(false);
        setVoteCount((c) => c - 1);
      } else {
        await upvotePost(post.id);
        setVoted(true);
        setVoteCount((c) => c + 1);
      }
    } catch (error) {
      console.log("Error toggling vote:", error);
    }
  };
  // Post type config
  const POST_TYPE_CONFIG = {
    troubleshoot: {
      label: "🔴 Troubleshoot",
      color: "text-red-600",
      bg: "bg-red-50",
    },
    tip: { label: "🟢 Tip", color: "text-green-600", bg: "bg-green-50" },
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

  const type = POST_TYPE_CONFIG[post.type] ?? POST_TYPE_CONFIG.question;

  return (
    <TouchableOpacity
      onPress={onPress}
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
        <TouchableOpacity
          onPress={handleVote}
          className="flex-1 items-center flex-row justify-center gap-1"
        >
          <Heart
            size={18}
            color={voted ? "#E11D48" : "#A8A29E"}
            fill={voted ? "#E11D48" : "none"}
          />
          <Text
            className={`text-xs font-medium ${
              voted ? "text-red-500" : "text-stone-400"
            }`}
          >
            {voteCount}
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

  const { user } = useAuth();
  const [posts, setPosts] = useState<any[]>([]);
  const [myBarns, setMyBarns] = useState<any[]>([]);
  const [loadingPosts, setLoadingPosts] = useState<boolean>(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoadingPosts(true);
      const [postsData, barnsData] = await Promise.all([
        fetchPosts(),
        fetchMyBarns(),
      ]);
      setPosts(postsData ?? []);
      setMyBarns(barnsData ?? []);
    } catch (error) {
      console.log("Error loading home data:", error);
    } finally {
      setLoadingPosts(false);
    }
  };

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
                {myBarns.length > 0 ? (
                  myBarns.map((barn: any) => (
                    <TouchableOpacity
                      key={barn.id}
                      activeOpacity={0.8}
                      className="items-center gap-1"
                      onPress={() => router.push(`/(details)/barn/${barn.id}`)}
                    >
                      <View className="w-14 h-14 rounded-full bg-white border border-stone-200 items-center justify-center">
                        <Text style={{ fontSize: 24 }}>{barn.icon}</Text>
                      </View>
                      <Text className="text-xs text-stone-600 font-medium">
                        {barn.name}
                      </Text>
                    </TouchableOpacity>
                  ))
                ) : (
                  <TouchableOpacity
                    className="items-center gap-1"
                    onPress={() => router.push("/(tabs)/barns")}
                  >
                    <View className="w-14 h-14 rounded-full bg-white border border-dashed border-stone-300 items-center justify-center">
                      <Text style={{ fontSize: 24 }}>➕</Text>
                    </View>
                    <Text className="text-xs text-stone-600 font-medium">
                      Join Barns
                    </Text>
                  </TouchableOpacity>
                )}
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
            {loadingPosts ? (
              // ── Skeleton loaders ──
              [1, 2, 3].map((i) => (
                <View
                  key={i}
                  className="bg-white rounded-2xl p-4 mb-3 border border-stone-100"
                >
                  <View className="flex-row gap-3 mb-3">
                    <View className="w-10 h-10 rounded-full bg-stone-200" />
                    <View className="flex-1 gap-2">
                      <View className="w-32 h-4 rounded-full bg-stone-200" />
                      <View className="w-24 h-3 rounded-full bg-stone-100" />
                    </View>
                  </View>
                  <View className="gap-2">
                    <View className="w-full h-4 rounded-full bg-stone-100" />
                    <View className="w-4/5 h-4 rounded-full bg-stone-100" />
                    <View className="w-3/5 h-4 rounded-full bg-stone-100" />
                  </View>
                </View>
              ))
            ) : posts.length > 0 ? (
              posts.map((post: any) => (
                <PostCard
                  key={post.id}
                  post={{
                    id: post.id,
                    author: post.author?.name ?? "Unknown",
                    isExpert: post.author?.is_verified ?? false,
                    timeAgo: new Date(post.created_at).toLocaleDateString(),
                    subgroup: post.barn?.name ?? "",
                    type: post.type,
                    content: post.content,
                    upvotes: post.upvote_count,
                    comments: post.comment_count,
                  }}
                  onPress={() => router.push(`/(details)/post/${post.id}`)}
                />
              ))
            ) : (
              // ── Empty state ──
              <View className="items-center py-16">
                <Text style={{ fontSize: 52 }}>🌾</Text>
                <Text className="text-lg font-bold text-stone-500 mt-4 mb-2">
                  No posts yet
                </Text>
                <Text className="text-base text-stone-400 text-center">
                  Join some barns and be the first to post!
                </Text>
              </View>
            )}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Home;
