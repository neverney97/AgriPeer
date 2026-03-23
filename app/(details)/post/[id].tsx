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
import React, { useState } from "react";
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
import {
    SafeAreaView,
    useSafeAreaInsets,
} from "react-native-safe-area-context";

// Types
type PostType = "troubleshoot" | "tip" | "question" | "forSale";

// Sample post data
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

// Post type config
const POST_TYPE_CONFIG = {
  troubleshoot: {
    label: "🔴 Troubleshoot",
    color: "text-red-600",
    bg: "bg-red-50",
  },
  tip: { label: "🟢 Tip", color: "text-green-600", bg: "bg-green-50" },
  question: { label: "🔵 Question", color: "text-blue-600", bg: "bg-blue-50" },
  forSale: {
    label: "🟡 For Sale",
    color: "text-yellow-600",
    bg: "bg-yellow-50",
  },
};

export default function PostDetailScreen(): React.JSX.Element {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const type = POST_TYPE_CONFIG[POST.type];
  const [reply, setReply] = useState<string>("");
  const insets = useSafeAreaInsets();

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1, paddingTop: insets.top }}
      className="bg-amber-50"
    >
      <StatusBar barStyle="dark-content" />
      <SafeAreaView className="flex-1">
        {/* Header */}
        <View className="flex-row items-center justify-between px-6 py-4 bg-white border-b border-stone-200">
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

        <ScrollView
          contentContainerStyle={{ paddingBottom: 120 }}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Post content */}
          <View className="bg-white px-6 py-5 border-b border-stone-200">
            {/* Author row */}
            <View className="flex-row items-center gap-3 mb-3">
              {/* Avatar */}
              <View className="w-11 h-11 rounded-full bg-green-800 items-center justify-center">
                <Text className="text-white text-sm font-bold">
                  {POST.author
                    .split(" ")
                    .map((w) => w[0])
                    .join("")
                    .slice(0, 2)}
                </Text>
              </View>

              {/* Author info */}
              <View className="flex-1">
                <View className="flex-row items-center gap-2 flex-wrap">
                  <Text className="text-base font-bold text-stone-800">
                    {POST.author}
                  </Text>
                  {POST.isExpert && (
                    <View className="bg-green-50 px-2 py-0.5 rounded-full">
                      <Text className="text-xs text-green-700 font-semibold">
                        ✅ Expert
                      </Text>
                    </View>
                  )}
                </View>
                <Text className="text-xs text-stone-400">
                  {POST.timeAgo} · {POST.subgroup}
                </Text>
              </View>

              {/* Post type chip */}
              <View className={`${type.bg} px-2 py-1 rounded-full`}>
                <Text className={`${type.color} text-xs font-semibold`}>
                  {type.label}
                </Text>
              </View>
            </View>

            {/* Post text */}
            <Text className="text-base text-stone-700 leading-relaxed mb-4">
              {POST.content}
            </Text>

            {/* Footer actions */}
            <View className="flex-row items-center border-t border-stone-100 pt-3 gap-1">
              <TouchableOpacity className="flex-1 items-center">
                <Heart size={18} color="#A8A29E" />
                <Text className="text-xs text-stone-400 font-medium">
                  {POST.upvotes}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity className="flex-1 items-center">
                <MessageCircle size={18} color="#A8A29E" />
                <Text className="text-xs text-stone-400 font-medium">
                  {POST.comments}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity className="flex-1 items-center">
                <Bookmark size={18} color="#A8A29E" />
                <Text className="text-xs text-stone-400 font-medium">Save</Text>
              </TouchableOpacity>
              <TouchableOpacity className="flex-1 items-center">
                <ExternalLink size={18} color="#A8A29E" />
                <Text className="text-xs text-stone-400 font-medium">
                  Share
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* AI suggestion strip */}
          <View className="bg-yellow-50 px-6 py-3 border-b border-yellow-100">
            <Text className="text-sm text-yellow-800 leading-relaxed">
              🤖 Possible issue detected:{" "}
              <Text className="font-bold">Black Pod Disease</Text>. Tap to learn
              more.
            </Text>
          </View>

          {/* Answers section */}
          <View className="px-6 pt-5">
            <Text className="text-lg font-bold text-stone-800 mb-4">
              {POST.comments} Answers
            </Text>
          </View>

          {/* Best Answer */}
          <View className="bg-green-50 rounded-2xl p-4 mb-3 border border-green-200">
            {/* Best answer content */}
            <View className="self-start bg-green-100 px-3 py-1 rounded-full mb-3">
              <Text className="text-xs text-green-700 font-bold">
                ✅ Best Answer
              </Text>
            </View>

            {/* Author */}
            <View className="flex-row items-center gap-2 mb-3">
              <View className="w-9 h-9 rounded-full bg-green-800 items-center justify-center">
                <Text className="text-white text-xs font-bold">AG</Text>
              </View>
              <View className="flex-1">
                <View className="flex-row items-center gap-2 flex-wrap">
                  <Text className="text-base font-bold text-stone-800">
                    Dr. Afi Gboma
                  </Text>
                  <View className="bg-green-100 px-2 py-0.5 rounded-full">
                    <Text className="text-xs text-green-700 font-semibold">
                      ✅ Expert
                    </Text>
                  </View>
                </View>
                <Text className="text-xs text-stone-400">45m ago</Text>
              </View>
            </View>

            {/* Answer text */}
            <Text className="text-base text-stone-700 leading-relaxed mb-3">
              This looks like Phytophthora pod rot (Black Pod Disease).Apply
              copper-based fungicide immediately. Mancozed + Metalaxyl mix works
              well in high humidity. Remove all infected pods and burn them away
              from the farm.
            </Text>

            {/* Footer */}
            <View className="flex-row items-center gap-4 border-tborder-green-200 pt-3">
              <TouchableOpacity className="flex-row items-center gap-1">
                <Heart size={16} color="#4B7A3F" />
                <Text className="text-sm text-green-700 font-semibold">31</Text>
              </TouchableOpacity>
              <TouchableOpacity>
                <Text className="text-sm text-green-700 font-semibold">
                  Reply
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Regular answer */}
          <View className="bg-white rounded-2xl p-4 mb-3 border border-stone-100">
            {/* Author */}
            <View className="flex-row items-center gap-2 mb-3">
              <View className="w-9 h-9 rounded-full bg-green-800 items-center justify-center">
                <Text className="text-white text-xs font-bold">KA</Text>
              </View>
              <View className="flex-1">
                <Text className="text-base font-bold text-stone-800">Yao</Text>
                <Text className="text-xs text-stone-400">1h ago</Text>
              </View>
            </View>

            {/* Answer text */}
            <Text className="text-base text-stone-700 leading-relaxed mb-3">
              I had the same issue two seasons ago. Ridomil Gold worked well for
              me. Also increase spacing between pods during the wet season for
              better air circulation.
            </Text>

            {/* Footer */}
            <View className="flex-row items-center gap-4 border-t border-stone-100 pt-3">
              <TouchableOpacity className="flex-row items-center gap-1">
                <Heart size={16} color="#A8A29E" />
                <Text className="text-sm text-stone-400 font-semibold">14</Text>
              </TouchableOpacity>
              <TouchableOpacity>
                <Text className="text-sm text-stone-400 font-semibold">
                  Reply
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Ask expert CTA */}
          <TouchableOpacity className="w-full h-14 rounded-2xl bg-amber-50 border border-yellow-400 items-center justify-center flex-row gap-2 mt-2">
            <Text style={{ fontSize: 20 }}>🎓</Text>
            <Text className="text-base font-bold text-yellow-700">
              Ask a verified Expert
            </Text>
          </TouchableOpacity>
        </ScrollView>

        {/* Reply bar */}
        <View className="px-4 py-3 bg-white border-t border-stone-200 flex-row items-center gap-2">
          {/* Text inout */}
          <View className="flex-1 h-11 bg-amber-50 rounded-full px-4 justify-center border border-stone-200">
            <TextInput
              placeholder="Write a reply..."
              placeholderTextColor="#A8A29E"
              value={reply}
              onChangeText={setReply}
              className="text-base text-stone-800"
            />
          </View>

          {/* Voice note button */}
          <TouchableOpacity className="w-11 h-11 rounded-full bg-amber-50 border-stone-200 items-center justify-center">
            <Mic size={18} color="#57534E" />
          </TouchableOpacity>

          {/* Send button */}
          <TouchableOpacity
            disabled={!reply.trim()}
            className={`w-11 h-11 rounded-full items-center justify-center ${
              reply.trim() ? "bg-green-800" : "bg-green-800/40"
            }`}
          >
            <ArrowUp size={18} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}
