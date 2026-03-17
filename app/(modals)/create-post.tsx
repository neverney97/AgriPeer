import { useRouter } from "expo-router";
import { Camera, Images, MapPin, X } from "lucide-react-native";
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

export default function CreatePostScreen(): React.JSX.Element {
  const router = useRouter();
  const [postType, setPostType] = useState<string>("question");
  const [content, setContent] = useState<string>("");
  const [recording, setRecording] = useState<boolean>(false);
  const [addLocation, setAddLocation] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [success, setSuccess] = useState<boolean>(false);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      className="flex-1 bg-amber-50"
    >
      <StatusBar barStyle="dark-content" />

      {/* ── Header ── */}
      <View className="flex-row items-center justify-between px-6 pt-14 pb-4 bg-white border-b border-stone-200">
        {/* Close button */}
        <TouchableOpacity
          onPress={() => router.back()}
          className="w-9 h-9 rounded-full bg-stone-100 items-center justify-center"
        >
          <X size={18} color="#57534E" />
        </TouchableOpacity>

        {/* Title */}
        <Text className="text-base font-bold text-stone-800">New Post</Text>

        {/* Post button — disabled for now */}
        <TouchableOpacity
          onPress={() => {
            setLoading(true);
            // TODO: submit post to API
            setTimeout(() => {
              setLoading(false);
              setSuccess(true);
              // Navigate back after showing success
              setTimeout(() => {
                router.back();
              }, 1500);
            }, 2000);
          }}
          disabled={!content.trim()}
          className={`px-5 h-9 items-center justify-center ${
            content.trim() ? "bg-green-800" : "bg-green-800/40"
          }`}
        >
          <Text className="text-white text-sm font-bold">
            {loading ? "Posting..." : "Post"}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Success banner */}
      {success && (
        <View className="absolute top-28 mx-4 bg-green-700 rounded-2xl px-5 flex-row items-center gap-3 z-50 shadow-lg">
          <Text style={{ fontSize: 20 }}>✅</Text>
          <Text className="text-white text-sm font-semibold flex-1">
            Posted successfully!
          </Text>
        </View>
      )}

      <ScrollView
        contentContainerStyle={{ padding: 24, paddingBottom: 48 }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Barn Selector */}
        <TouchableOpacity className="self-start mb-4 px-4 h-9 rounded-full bg-greeen-50 border border-green-700 items-center justify-center flex-row gap-2">
          <Text className="text-sm font-semibold text-green-700">
            Posting in: Cocoa Farmers ▾
          </Text>
        </TouchableOpacity>

        {/* Post type chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="mb-4"
        >
          <View className="flex-row gap-2 pr-6">
            {[
              { key: "troubleshoot", label: "🔴 Troubleshoot" },
              { key: "tip", label: "🟢 Tip" },
              { key: "question", label: "🔵 Question" },
              { key: "forSale", label: "🟡 For Sale" },
            ].map((type) => (
              <TouchableOpacity
                key={type.key}
                onPress={() => setPostType(type.key)}
                className={`px-4 h-9 rounded-full items-center justify-center border ${
                  postType === type.key
                    ? "bg-green-600 border-green-600"
                    : "bg-white border-stone-200"
                }`}
              >
                <Text
                  className={`text-sm font-semibold ${
                    postType === type.key ? "text-white" : "text-stone-600"
                  }`}
                >
                  {type.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        {/* text input */}
        <TextInput
          className="w-full min-h-36 bg-white rounded-2xl p-4 text-base text-stone-800 border border-stone-200 mb-4"
          placeholder="What's happening on your farm?"
          placeholderTextColor="#A8A29E"
          multiline
          textAlignVertical="top"
          value={content}
          onChangeText={setContent}
        />

        {/* Photo buttons */}
        <View className="flex-row gap-3 mb-4">
          <TouchableOpacity className="flex-1 h-12 rounded-2xl bg-white border border-dashed border-stone-300 items-center justify-center flex-row gap-2">
            <Text>
              <Camera size={18} color="#57534E" />
            </Text>
            <Text className="text-sm text-stone-500 font-medium">Camera</Text>
          </TouchableOpacity>
          <TouchableOpacity className="flex-1 h-12 rounded-2xl bg-white border border-dashed border-stone-300 items-center justify-center flex-row gap-2">
            <Text>
              <Images />
            </Text>
            <Text className="text-sm text-stone-500 font-medium">Gallery</Text>
          </TouchableOpacity>
        </View>

        {/* Voice note */}
        <TouchableOpacity
          onPress={() => setRecording((r) => !r)}
          className={`w-full h-12 rounded-2xl border items-center justify-center flex-row gap-2 mb-4 ${
            recording ? "bg-red-50 border-red-400" : "bg-white border-stone-200"
          }`}
        >
          <Text style={{ fontSize: 18 }}>{recording ? "⏹" : "🎙"}</Text>
          <Text
            className={`text-sm font-medium ${
              recording ? "text-red-500" : "text-stone-500"
            }`}
          >
            {recording ? "Recording... tap to stop" : "Record in your language"}
          </Text>
          {/* Pulsing red dot when recording */}
          {recording && (
            <View className="w-2.5 h-2.5 rounded-full bg-red-500" />
          )}
        </TouchableOpacity>

        {/* Tags input */}
        <TextInput
          className="w-full h-12 bg-white rounded-2xl px-4 text-base text-stone-800 border border-stone-200 mb-4"
          placeholder="Add tags (e.g. leaf blight, dry season"
          placeholderTextColor="#A8A29E"
        />

        {/* Location toggle */}
        <TouchableOpacity
          onPress={() => setAddLocation((l) => !l)}
          className="flex-row items-center gap-3 py-3 border-t border-stone-200"
        >
          <Text>
            <MapPin size={18} />
          </Text>
          <Text className="flex-1 text-base text-stone-600">Add my region</Text>

          {/* Toggle */}
          <View
            className={`w-11 h-6 rounded-full p-0.5 ${
              addLocation ? "bg-green-700" : "bg-stone-300"
            }`}
          >
            <View
              className={`w-5 h-5 rounded-full bg-white ${
                addLocation ? "ml-auto" : ""
              }`}
            />
          </View>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
