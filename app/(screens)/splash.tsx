import React from "react";
import { StatusBar, Text, View } from "react-native";

const splash = () => {
  return (
    <View className="flex-1 bg-green-800 items-center justify-center">
      <StatusBar barStyle="light-content" />

      {/* Top dark block */}
      <View className="absolute top-0 left-0 right-0 h-2/5 bg-green-900 rounded-b-[80px]" />

      {/* Bottom dark block */}
      <View className="absolute bottom-0 left-0 right-0 h-1/5 bg-green-900 opacity-40 rounded-t-[60px]" />

      {/* logo */}
      <View className="items-center mb-4">
        {/* Outer glow ring */}
        <View className="absolute w-44 h-44 rounded-full border border-yellow-400/20" />
        <View className="absolute w-54 h-52 rounded-full border border-yellow-400/10" />

        {/* Main circle */}
        <View className="w-36 h-36 rounded-full bg-green-900/80 items-center justify-center border border-yellow-400/40">
          {/* Inner accent line */}
          <View className="absolute bottom-9 w-16 h-px bg-yellow-400/50" />
          {/* Letters */}
          <View className="flex-row items-end pb-1">
            <Text
              className="text-white text-6xl font-black tracking-tighter"
              style={{ fontFamily: "Georgia", letterSpacing: -2 }}
            >
              A
            </Text>
            <Text
              className="text-yellow-400 text-4xl font-black mb-1"
              style={{ fontFamily: "Georgia" }}
            >
              P
            </Text>
          </View>
        </View>
      </View>

      {/* Wordmark */}
      <View className="items-center mt-6">
        <View className="flex-row items-center">
          <Text
            className="text-white text-4xl font-black"
            style={{ fontFamily: "Georgia" }}
          >
            Agri
          </Text>
          <Text
            className="text-yellow-400 text-4xl font-black"
            style={{ fontFamily: "Georgia" }}
          >
            Peer
          </Text>
        </View>
        <Text className="text-white/60 text-sm font-light tracking-widest uppercase mt-1">
          The Global Barn for local Wisdom
        </Text>
      </View>

      {/* Loading dots */}
      <View className="absolute bottom-16 flex-row items-center gap-2">
        <View className="w-2 h-2 rounded-full bg-yellow-400/80" />
        <View className="w-2 h-2 rounded-full bg-yellow-400/60" />
        <View className="w-2 h-2 rounded-full bg-yellow-400/40" />
      </View>
    </View>
  );
};

export default splash;
