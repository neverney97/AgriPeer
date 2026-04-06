import { createPost, fetchBarns, suggestPostType } from "@/lib/api";
import { useRouter } from "expo-router";
import { Camera, Images, MapPin, Mic, X } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

// ─── Post types ───────────────────────────────────────────────────────────────
const POST_TYPES = [
  {
    key: "question",
    label: "Question",
    emoji: "🔵",
    bg: "bg-blue-50",
    text: "text-blue-600",
    border: "border-blue-200",
  },
  {
    key: "troubleshoot",
    label: "Troubleshoot",
    emoji: "🔴",
    bg: "bg-red-50",
    text: "text-red-600",
    border: "border-red-200",
  },
  {
    key: "tip",
    label: "Tip",
    emoji: "🟢",
    bg: "bg-green-50",
    text: "text-green-600",
    border: "border-green-200",
  },
  {
    key: "forSale",
    label: "For Sale",
    emoji: "🟡",
    bg: "bg-yellow-50",
    text: "text-yellow-600",
    border: "border-yellow-200",
  },
];

export default function CreatePostScreen(): React.JSX.Element {
  const router = useRouter();
  const [postType, setPostType] = useState<string>("question");
  const [content, setContent] = useState<string>("");
  const [recording, setRecording] = useState<boolean>(false);
  const [addLocation, setAddLocation] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [success, setSuccess] = useState<boolean>(false);
  const [barns, setBarns] = useState<any[]>([]);
  const [selectedBarn, setSelectedBarn] = useState<any>(null);
  const [showBarnPicker, setShowBarnPicker] = useState<boolean>(false);
  const [suggesting, setSuggesting] = useState<boolean>(false);

  const selectedType =
    POST_TYPES.find((t) => t.key === postType) ?? POST_TYPES[0];
  const canPost = content.trim().length > 0 && selectedBarn && !loading;

  useEffect(() => {
    if (content.trim().length < 20) return;

    const timer = setTimeout(async () => {
      try {
        setSuggesting(true);
        const suggested = await suggestPostType(content);
        setPostType(suggested);
      } catch (error) {
        console.log("Error suggesting post type:", error);
      } finally {
        setSuggesting(false);
      }
    }, 1500); // Wait 1.5s after user stops typing

    return () => clearTimeout(timer);
  }, [content]);

  useEffect(() => {
    loadBarns();
  }, []);

  const loadBarns = async () => {
    try {
      const data = await fetchBarns();
      setBarns(data ?? []);
      if (data && data.length > 0) setSelectedBarn(data[0]);
    } catch (error) {
      console.log("Error loading barns:", error);
    }
  };

  const handlePost = async () => {
    if (!canPost) return;
    setLoading(true);
    try {
      await createPost({
        barn_id: selectedBarn.id,
        type: postType,
        content: content.trim(),
        region: addLocation ? "Ghana" : undefined,
      });
      setLoading(false);
      setSuccess(true);
      setTimeout(() => router.back(), 1500);
    } catch (error) {
      setLoading(false);
      alert("Failed to create post. Please try again.");
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      className="flex-1 bg-amber-50"
    >
      <StatusBar barStyle="dark-content" />

      {/* ── Header ── */}
      <View
        className="flex-row items-center justify-between px-5 pt-14 pb-4 bg-white"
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
          className="w-9 h-9 rounded-full bg-stone-100 items-center justify-center"
        >
          <X size={18} color="#57534E" />
        </TouchableOpacity>

        <View className="items-center">
          <Text className="text-base font-bold text-stone-800">New Post</Text>
          {selectedBarn && (
            <Text className="text-xs text-stone-400 mt-0.5">
              in {selectedBarn.name}
            </Text>
          )}
        </View>

        <TouchableOpacity
          onPress={handlePost}
          disabled={!canPost}
          className={`px-5 h-9 rounded-full items-center justify-center ${
            canPost ? "bg-green-800" : "bg-stone-200"
          }`}
          style={
            canPost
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
          <Text
            className={`text-sm font-bold ${canPost ? "text-white" : "text-stone-400"}`}
          >
            {loading ? "Posting..." : "Post"}
          </Text>
        </TouchableOpacity>
      </View>

      {/* ── Success toast ── */}
      {success && (
        <View
          className="absolute top-28 left-4 right-4 bg-green-700 rounded-2xl px-5 py-3 flex-row items-center gap-3 z-50"
          style={{
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 8 },
            shadowOpacity: 0.2,
            shadowRadius: 16,
            elevation: 8,
          }}
        >
          <Text style={{ fontSize: 20 }}>✅</Text>
          <Text className="text-white text-sm font-semibold flex-1">
            Posted successfully!
          </Text>
        </View>
      )}

      <ScrollView
        contentContainerStyle={{ padding: 16, paddingBottom: 48, gap: 12 }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Barn selector card */}
        {/* ── Barn selector ── */}
        <TouchableOpacity
          onPress={() => setShowBarnPicker(true)}
          className="self-start mb-4 px-4 h-9 rounded-full bg-green-50 border border-green-700 items-center justify-center flex-row gap-2"
        >
          <Text style={{ fontSize: 16 }}>{selectedBarn?.icon ?? "🌾"}</Text>
          <Text className="text-sm font-semibold text-green-700">
            {selectedBarn ? `${selectedBarn.name} ▾` : "Select a Barn ▾"}
          </Text>
        </TouchableOpacity>

        {/* ── Barn picker modal ── */}
        <Modal
          visible={showBarnPicker}
          transparent
          animationType="slide"
          onRequestClose={() => setShowBarnPicker(false)}
        >
          <TouchableOpacity
            className="flex-1 bg-black/40 justify-end"
            activeOpacity={1}
            onPress={() => setShowBarnPicker(false)}
          >
            <View className="bg-white rounded-t-3xl overflow-hidden">
              {/* Modal header */}
              <View className="flex-row items-center justify-between px-6 py-4 border-b border-stone-100">
                <Text className="text-base font-bold text-stone-800">
                  Select a Barn
                </Text>
                <TouchableOpacity onPress={() => setShowBarnPicker(false)}>
                  <X size={20} color="#57534E" />
                </TouchableOpacity>
              </View>

              {/* Barn list */}
              <ScrollView
                style={{ maxHeight: 400 }}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 32 }}
              >
                {barns.map((barn) => (
                  <TouchableOpacity
                    key={barn.id}
                    onPress={() => {
                      setSelectedBarn(barn);
                      setShowBarnPicker(false);
                    }}
                    className={`flex-row items-center gap-3 px-6 py-4 border-b border-stone-50 ${
                      selectedBarn?.id === barn.id ? "bg-green-50" : "bg-white"
                    }`}
                  >
                    <View className="w-10 h-10 rounded-xl bg-amber-50 border border-stone-200 items-center justify-center">
                      <Text style={{ fontSize: 20 }}>{barn.icon}</Text>
                    </View>
                    <View className="flex-1">
                      <Text
                        className={`text-base font-semibold ${
                          selectedBarn?.id === barn.id
                            ? "text-green-700"
                            : "text-stone-800"
                        }`}
                      >
                        {barn.name}
                      </Text>
                      <Text className="text-xs text-stone-400 mt-0.5">
                        {barn.category}
                      </Text>
                    </View>
                    {selectedBarn?.id === barn.id && (
                      <View className="w-6 h-6 rounded-full bg-green-700 items-center justify-center">
                        <Text className="text-white text-xs font-bold">✓</Text>
                      </View>
                    )}
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </TouchableOpacity>
        </Modal>

        {/* ── Post type selector card ── */}
        <View
          className="bg-white rounded-2xl p-4"
          style={{
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.06,
            shadowRadius: 8,
            elevation: 2,
          }}
        >
          <Text className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-3">
            Post Type
          </Text>
          <View className="flex-row flex-wrap gap-2">
            {POST_TYPES.map((type) => (
              <TouchableOpacity
                key={type.key}
                onPress={() => setPostType(type.key)}
                className={`flex-row items-center gap-1.5 px-3 h-8 rounded-full border ${
                  postType === type.key
                    ? `${type.bg} ${type.border}`
                    : "bg-stone-50 border-stone-200"
                }`}
                style={
                  postType === type.key
                    ? {
                        shadowColor: "#000",
                        shadowOffset: { width: 0, height: 2 },
                        shadowOpacity: 0.08,
                        shadowRadius: 4,
                        elevation: 2,
                      }
                    : {}
                }
              >
                <Text style={{ fontSize: 12 }}>{type.emoji}</Text>
                <Text
                  className={`text-sm font-semibold ${
                    postType === type.key ? type.text : "text-stone-500"
                  }`}
                >
                  {type.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* ── AI suggestion indicator ── */}
          {suggesting ? (
            <View className="flex-row items-center gap-2 mt-3 pt-3 border-t border-stone-100">
              <Text style={{ fontSize: 14 }}>🤖</Text>
              <Text className="text-xs text-stone-400 font-medium">
                AI is analysing your post...
              </Text>
            </View>
          ) : content.trim().length >= 20 ? (
            <View className="flex-row items-center gap-2 mt-3 pt-3 border-t border-stone-100">
              <Text style={{ fontSize: 14 }}>✨</Text>
              <Text className="text-xs text-green-700 font-medium">
                Post type auto-suggested by AI
              </Text>
            </View>
          ) : (
            <View className="flex-row items-center gap-2 mt-3 pt-3 border-t border-stone-100">
              <Text style={{ fontSize: 14 }}>💡</Text>
              <Text className="text-xs text-stone-300 font-medium">
                AI will suggest a post type as you type
              </Text>
            </View>
          )}
        </View>

        {/* ── Content card ── */}
        <View
          className="bg-white rounded-2xl p-4"
          style={{
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.06,
            shadowRadius: 8,
            elevation: 2,
          }}
        >
          {/* Active type indicator */}
          <View
            className={`self-start flex-row items-center gap-1 px-2 py-1 rounded-lg mb-3 ${selectedType.bg}`}
          >
            <Text style={{ fontSize: 12 }}>{selectedType.emoji}</Text>
            <Text className={`text-xs font-semibold ${selectedType.text}`}>
              {selectedType.label}
            </Text>
          </View>

          <TextInput
            className="text-base text-stone-800 min-h-32"
            placeholder="What's happening on your farm?"
            placeholderTextColor="#C1B9B0"
            multiline
            textAlignVertical="top"
            value={content}
            onChangeText={setContent}
          />

          {/* Character count */}
          <Text
            className={`text-xs text-right mt-2 ${
              content.length > 450 ? "text-red-400" : "text-stone-300"
            }`}
          >
            {content.length}/500
          </Text>
        </View>

        {/* ── Media card ── */}
        <View
          className="bg-white rounded-2xl p-4"
          style={{
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.06,
            shadowRadius: 8,
            elevation: 2,
          }}
        >
          <Text className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-3">
            Add Media
          </Text>
          <View className="flex-row gap-3">
            {/* Camera */}
            <TouchableOpacity className="flex-1 h-16 rounded-xl bg-amber-50 border border-dashed border-stone-300 items-center justify-center gap-1">
              <Camera size={20} color="#78716C" />
              <Text className="text-xs text-stone-400 font-medium">Camera</Text>
            </TouchableOpacity>

            {/* Gallery */}
            <TouchableOpacity className="flex-1 h-16 rounded-xl bg-stone-50 border border-dashed border-stone-300 items-center justify-center gap-1">
              <Images size={20} color="#78716C" />
              <Text className="text-xs text-stone-400 font-medium">
                Gallery
              </Text>
            </TouchableOpacity>

            {/* Voice note */}
            <TouchableOpacity
              onPress={() => setRecording((r) => !r)}
              className={`flex-1 h-16 rounded-xl border border-dashed items-center justify-center gap-1 ${
                recording
                  ? "bg-red-50 border-red-300"
                  : "bg-amber-50 border-stone-300"
              }`}
            >
              <Mic size={20} color={recording ? "#EF4444" : "#78716C"} />
              <Text
                className={`text-xs font-medium ${
                  recording ? "text-red-500" : "text-stone-400"
                }`}
              >
                {recording ? "Stop" : "Voice"}
              </Text>
              {recording && (
                <View className="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-500" />
              )}
            </TouchableOpacity>
          </View>
        </View>

        {/* ── Tags + Location card ── */}
        <View
          className="bg-white rounded-2xl overflow-hidden"
          style={{
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.06,
            shadowRadius: 8,
            elevation: 2,
          }}
        >
          {/* Tags */}
          <View className="px-4 py-3 border-b border-amber-100">
            <Text className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-2">
              Tags
            </Text>
            <TextInput
              className="text-sm text-stone-800"
              placeholder="e.g. leaf blight, dry season, cocoa"
              placeholderTextColor="#C1B9B0"
            />
          </View>

          {/* Location toggle */}
          <TouchableOpacity
            onPress={() => setAddLocation((l) => !l)}
            className="flex-row items-center gap-3 px-4 py-3"
          >
            <View
              className={`w-8 h-8 rounded-full items-center justify-center ${
                addLocation ? "bg-green-100" : "bg-stone-100"
              }`}
            >
              <MapPin size={16} color={addLocation ? "#2D5A27" : "#78716C"} />
            </View>
            <Text className="flex-1 text-sm font-medium text-stone-700">
              Add my region
            </Text>
            <View
              className={`w-11 h-6 rounded-full p-0.5 ${
                addLocation ? "bg-green-700" : "bg-stone-300"
              }`}
            >
              <View
                className={`w-5 h-5 rounded-full bg-white ${
                  addLocation ? "ml-auto" : ""
                }`}
                style={{
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 1 },
                  shadowOpacity: 0.15,
                  shadowRadius: 2,
                  elevation: 2,
                }}
              />
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
