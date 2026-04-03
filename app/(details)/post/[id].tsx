import { createComment, fetchComments } from "@/lib/api";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  ArrowUp,
  Bookmark,
  ChevronLeft,
  ExternalLink,
  Heart,
  MessageCircle,
  Mic,
} from "lucide-react-native";
import React, { useEffect, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

// ─── Types ────────────────────────────────────────────────────────────────────
type PostType = "troubleshoot" | "tip" | "question" | "forSale";

// ─── Post type config ─────────────────────────────────────────────────────────
const POST_TYPE_CONFIG = {
  troubleshoot: {
    label: "Troubleshoot",
    emoji: "🔴",
    color: "text-red-600",
    bg: "bg-red-50",
    border: "border-red-200",
  },
  tip: {
    label: "Tip",
    emoji: "🟢",
    color: "text-green-600",
    bg: "bg-green-50",
    border: "border-green-200",
  },
  question: {
    label: "Question",
    emoji: "🔵",
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-200",
  },
  forSale: {
    label: "For Sale",
    emoji: "🟡",
    color: "text-yellow-600",
    bg: "bg-yellow-50",
    border: "border-yellow-200",
  },
};

// ─── Sample post data ─────────────────────────────────────────────────────────
// TODO: fetch from API using the id param
const POST = {
  id: "1",
  author: "Kodzo Mensah",
  isExpert: true,
  timeAgo: "2h ago",
  subgroup: "Cocoa Farmers",
  type: "troubleshoot" as PostType,
  content:
    "My cocoa pods are showing yellow streaks and early dropping. This started 3 weeks after the first rains. Has anyone seen this before? I have tried copper fungicide but no improvement yet. The affected trees are in the lower part of my farm near the stream.",
  upvotes: 24,
  comments: 11,
};

// ─── Screen ───────────────────────────────────────────────────────────────────
export default function PostDetailScreen(): React.JSX.Element {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const insets = useSafeAreaInsets();
  const type = POST_TYPE_CONFIG[POST.type];

  const [reply, setReply] = useState<string>("");
  const [comments, setComments] = useState<any[]>([]);
  const [loadingComments, setLoadingComments] = useState<boolean>(true);
  const [liked, setLiked] = useState<boolean>(false);
  const [saved, setSaved] = useState<boolean>(false);

  useEffect(() => {
    if (id) loadComments();
  }, [id]);

  // ── Load comments from Supabase ──
  const loadComments = async () => {
    try {
      setLoadingComments(true);
      const data = await fetchComments(id as string);
      setComments(data ?? []);
    } catch (error) {
      console.log("Error loading comments:", error);
    } finally {
      setLoadingComments(false);
    }
  };

  // ── Submit reply to Supabase ──
  const handleReply = async () => {
    if (!reply.trim()) return;
    try {
      await createComment({
        post_id: id as string,
        content: reply.trim(),
      });
      setReply("");
      await loadComments();
    } catch (error) {
      console.log("Error posting reply:", error);
      alert("Failed to post reply. Please try again.");
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1, paddingTop: insets.top }}
      className="bg-amber-50"
    >
      <StatusBar barStyle="dark-content" />

      {/* ── Header ── */}
      <View
        className="flex-row items-center justify-between px-5 py-3 bg-white"
        style={{
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.06,
          shadowRadius: 8,
          elevation: 4,
        }}
      >
        <TouchableOpacity
          onPress={() => router.back()}
          className="flex-row items-center gap-1"
        >
          <ChevronLeft size={20} color="#2D5A27" />
          <Text className="text-base font-semibold text-green-700">Back</Text>
        </TouchableOpacity>
        <Text className="text-base font-bold text-stone-800">Post</Text>
        <View className="w-16" />
      </View>

      {/* ── Scrollable content ── */}
      <ScrollView
        contentContainerStyle={{ paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* ── Post card ── */}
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
          {/* Post type banner */}
          <View className={`${type.bg} px-4 py-2 flex-row items-center gap-2`}>
            <Text style={{ fontSize: 14 }}>{type.emoji}</Text>
            <Text
              className={`text-xs font-bold uppercase tracking-widest ${type.color}`}
            >
              {type.label}
            </Text>
          </View>

          <View className="p-4">
            {/* Author row */}
            <View className="flex-row items-center gap-3 mb-4">
              <View className="w-11 h-11 rounded-full bg-green-800 items-center justify-center">
                <Text className="text-white text-sm font-bold">
                  {POST.author
                    .split(" ")
                    .map((w) => w[0])
                    .join("")
                    .slice(0, 2)}
                </Text>
              </View>
              <View className="flex-1">
                <View className="flex-row items-center gap-2 flex-wrap">
                  <Text className="text-base font-bold text-stone-800">
                    {POST.author}
                  </Text>
                  {POST.isExpert && (
                    <View className="bg-green-50 px-2 py-0.5 rounded-full border border-green-200">
                      <Text className="text-xs text-green-700 font-semibold">
                        ✅ Expert
                      </Text>
                    </View>
                  )}
                </View>
                <Text className="text-xs text-stone-400 mt-0.5">
                  {POST.timeAgo} · {POST.subgroup}
                </Text>
              </View>
            </View>

            {/* Post content */}
            <Text className="text-base text-stone-700 leading-relaxed mb-4">
              {POST.content}
            </Text>

            {/* Footer actions */}
            <View className="flex-row items-center border-t border-stone-100 pt-3 gap-1">
              <TouchableOpacity
                onPress={() => setLiked((l) => !l)}
                className="flex-1 items-center flex-row justify-center gap-1"
              >
                <Heart
                  size={18}
                  color={liked ? "#E11D48" : "#A8A29E"}
                  fill={liked ? "#E11D48" : "none"}
                />
                <Text
                  className={`text-xs font-medium ${liked ? "text-red-500" : "text-stone-400"}`}
                >
                  {POST.upvotes + (liked ? 1 : 0)}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity className="flex-1 items-center flex-row justify-center gap-1">
                <MessageCircle size={18} color="#A8A29E" />
                <Text className="text-xs text-stone-400 font-medium">
                  {POST.comments}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setSaved((s) => !s)}
                className="flex-1 items-center flex-row justify-center gap-1"
              >
                <Bookmark
                  size={18}
                  color={saved ? "#2D5A27" : "#A8A29E"}
                  fill={saved ? "#2D5A27" : "none"}
                />
                <Text
                  className={`text-xs font-medium ${saved ? "text-green-700" : "text-stone-400"}`}
                >
                  {saved ? "Saved" : "Save"}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity className="flex-1 items-center flex-row justify-center gap-1">
                <ExternalLink size={18} color="#A8A29E" />
                <Text className="text-xs text-stone-400 font-medium">
                  Share
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* ── AI suggestion strip ── */}
        <View
          className="mx-4 mt-3 bg-yellow-50 rounded-2xl px-4 py-3 border border-yellow-200 flex-row items-center gap-3"
          style={{
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.04,
            shadowRadius: 4,
            elevation: 1,
          }}
        >
          <Text style={{ fontSize: 20 }}>🤖</Text>
          <Text className="flex-1 text-sm text-yellow-800 leading-relaxed">
            Possible issue detected:{" "}
            <Text className="font-bold">Black Pod Disease</Text>. Tap to learn
            more.
          </Text>
        </View>

        {/* ── Answers section ── */}
        <View className="px-4 pt-5">
          <View className="flex-row items-center justify-between mb-4">
            <Text className="text-lg font-bold text-stone-800">
              {comments.length} {comments.length === 1 ? "Answer" : "Answers"}
            </Text>
            <View className="flex-row items-center gap-1 bg-green-50 px-3 py-1 rounded-full border border-green-200">
              <Text className="text-xs font-semibold text-green-700">
                Best first
              </Text>
            </View>
          </View>

          {loadingComments ? (
            // ── Skeleton loaders ──
            [1, 2].map((i) => (
              <View
                key={i}
                className="bg-white rounded-2xl p-4 mb-3"
                style={{
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.05,
                  shadowRadius: 6,
                  elevation: 2,
                }}
              >
                <View className="flex-row gap-3 mb-3">
                  <View className="w-9 h-9 rounded-full bg-stone-200" />
                  <View className="flex-1 gap-2">
                    <View className="w-28 h-4 rounded-full bg-stone-200" />
                    <View className="w-20 h-3 rounded-full bg-stone-100" />
                  </View>
                </View>
                <View className="gap-2">
                  <View className="w-full h-4 rounded-full bg-stone-100" />
                  <View className="w-4/5 h-4 rounded-full bg-stone-100" />
                </View>
              </View>
            ))
          ) : comments.length > 0 ? (
            comments.map((comment: any, index: number) => (
              <View
                key={comment.id}
                className={`rounded-2xl overflow-hidden mb-3 ${
                  index === 0 ? "bg-green-50" : "bg-white"
                }`}
                style={{
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.06,
                  shadowRadius: 8,
                  elevation: 3,
                }}
              >
                {/* Best answer ribbon */}
                {index === 0 && (
                  <View className="bg-green-700 px-4 py-1.5 flex-row items-center gap-2">
                    <Text style={{ fontSize: 12 }}>✅</Text>
                    <Text className="text-white text-xs font-bold uppercase tracking-widest">
                      Best Answer
                    </Text>
                  </View>
                )}

                <View className="p-4">
                  {/* Author */}
                  <View className="flex-row items-center gap-2 mb-3">
                    <View
                      className={`w-9 h-9 rounded-full items-center justify-center ${
                        index === 0 ? "bg-green-700" : "bg-green-800"
                      }`}
                    >
                      <Text className="text-white text-xs font-bold">
                        {comment.author?.name
                          ?.split(" ")
                          .map((w: string) => w[0])
                          .join("")
                          .slice(0, 2) ?? "??"}
                      </Text>
                    </View>
                    <View className="flex-1">
                      <View className="flex-row items-center gap-2 flex-wrap">
                        <Text className="text-base font-bold text-stone-800">
                          {comment.author?.name ?? "Unknown"}
                        </Text>
                        {comment.author?.is_verified && (
                          <View className="bg-green-100 px-2 py-0.5 rounded-full border border-green-200">
                            <Text className="text-xs text-green-700 font-semibold">
                              ✅ Expert
                            </Text>
                          </View>
                        )}
                      </View>
                      <Text className="text-xs text-stone-400 mt-0.5">
                        {new Date(comment.created_at).toLocaleDateString()}
                      </Text>
                    </View>
                  </View>

                  {/* Comment text */}
                  <Text className="text-base text-stone-700 leading-relaxed mb-3">
                    {comment.content}
                  </Text>

                  {/* Footer */}
                  <View
                    className={`flex-row items-center gap-4 border-t pt-3 ${
                      index === 0 ? "border-green-200" : "border-stone-100"
                    }`}
                  >
                    <TouchableOpacity className="flex-row items-center gap-1.5">
                      <Heart
                        size={16}
                        color={index === 0 ? "#2D5A27" : "#A8A29E"}
                      />
                      <Text
                        className={`text-sm font-semibold ${
                          index === 0 ? "text-green-700" : "text-stone-400"
                        }`}
                      >
                        {comment.upvote_count ?? 0}
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity>
                      <Text
                        className={`text-sm font-semibold ${
                          index === 0 ? "text-green-700" : "text-stone-400"
                        }`}
                      >
                        Reply
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            ))
          ) : (
            // ── Empty state ──
            <View
              className="bg-white rounded-2xl p-8 items-center mb-3"
              style={{
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.05,
                shadowRadius: 6,
                elevation: 2,
              }}
            >
              <Text style={{ fontSize: 40 }}>💬</Text>
              <Text className="text-base font-bold text-stone-400 mt-3">
                No answers yet
              </Text>
              <Text className="text-sm text-stone-300 text-center mt-1">
                Be the first to help!
              </Text>
            </View>
          )}

          {/* ── Ask expert CTA ── */}
          <TouchableOpacity
            className="w-full h-14 rounded-2xl bg-amber-50 border border-yellow-400 items-center justify-center flex-row gap-2 mt-1 mb-4"
            style={{
              shadowColor: "#C9A63A",
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.15,
              shadowRadius: 6,
              elevation: 2,
            }}
          >
            <Text style={{ fontSize: 20 }}>🎓</Text>
            <Text className="text-base font-bold text-yellow-700">
              Ask a Verified Expert
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* ── Reply bar ── */}
      <View
        className="px-4 pt-3 bg-white border-t border-stone-100"
        style={{
          paddingBottom: insets.bottom || 12,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: -3 },
          shadowOpacity: 0.06,
          shadowRadius: 8,
          elevation: 8,
        }}
      >
        <View className="flex-row items-center gap-2">
          {/* Text input */}
          <View className="flex-1 min-h-11 bg-amber-50 rounded-full px-4 justify-center border border-stone-200">
            <TextInput
              placeholder="Write a reply..."
              placeholderTextColor="#A8A29E"
              value={reply}
              onChangeText={setReply}
              className="text-base text-stone-800"
              multiline
            />
          </View>

          {/* Voice note button */}
          <TouchableOpacity className="w-11 h-11 rounded-full bg-amber-50 border border-stone-200 items-center justify-center">
            <Mic size={18} color="#57534E" />
          </TouchableOpacity>

          {/* Send button */}
          <TouchableOpacity
            onPress={handleReply}
            disabled={!reply.trim()}
            className={`w-11 h-11 rounded-full items-center justify-center ${
              reply.trim() ? "bg-green-800" : "bg-stone-200"
            }`}
            style={
              reply.trim()
                ? {
                    shadowColor: "#2D5A27",
                    shadowOffset: { width: 0, height: 4 },
                    shadowOpacity: 0.3,
                    shadowRadius: 8,
                    elevation: 4,
                  }
                : {}
            }
          >
            <ArrowUp size={18} color={reply.trim() ? "#FFFFFF" : "#A8A29E"} />
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
