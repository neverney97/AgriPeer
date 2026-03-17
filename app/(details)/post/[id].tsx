import { useRouter } from "expo-router";
import { ChevronLeft } from "lucide-react-native";
import React from "react";
import { StatusBar, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const PostDetailScreen = () => {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-amber-50">
      <StatusBar barStyle="dark-content" />
      {/* header */}
      <View className="px-6 pt-6">
        {/* Back button */}
        <TouchableOpacity
          onPress={() => router.back()}
          className="flex-row items-center gap-1"
        >
          <ChevronLeft size={20} color="#2D5A27" />
          <Text className="text-base font-semibold text-green-700">Back</Text>
        </TouchableOpacity>

        {/* Title */}
        <Text className="text-base font-bold text-stone-800">Post</Text>

        {/* Spacer */}
        <View className="w-16" />
      </View>
    </SafeAreaView>
  );
};

export default PostDetailScreen;
