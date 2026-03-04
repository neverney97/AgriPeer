import { useRouter } from "expo-router";
import React, { useEffect, useRef } from "react";
import { Animated, StatusBar, Text, View } from "react-native";

const splash = () => {
  const router = useRouter(); // Initialize the router

  const logoScale = useRef(new Animated.Value(0.6)).current; // Start smaller
  const logoOpacity = useRef(new Animated.Value(0)).current; // Start invisible
  const wordmarkOpacity = useRef(new Animated.Value(0)).current; // Start invisible
  const dot1Opacity = useRef(new Animated.Value(0.3)).current; // Start dim
  const dot2Opacity = useRef(new Animated.Value(0.3)).current; // Start dim
  const dot3Opacity = useRef(new Animated.Value(0.3)).current; // Start dim

  useEffect(() => {
    // Logo entrance animation
    Animated.parallel([
      Animated.spring(logoScale, {
        toValue: 1,
        tension: 60,
        friction: 8,
        useNativeDriver: true,
      }),
      Animated.timing(logoOpacity, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();

    // Wordmark fade-in after logo animation
    Animated.timing(wordmarkOpacity, {
      toValue: 1,
      duration: 500,
      delay: 400,
      useNativeDriver: true,
    }).start();

    // Loading dots animation
    Animated.loop(
      // Animate each dot in sequence
      Animated.sequence([
        Animated.timing(dot1Opacity, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        // Fade back to dim before the next dot animates
        Animated.timing(dot1Opacity, {
          toValue: 0.3,
          duration: 400,
          useNativeDriver: true,
        }),
        // Stagger the second dot slightly
        Animated.timing(dot2Opacity, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        // Fade back to dim before the next dot animates
        Animated.timing(dot2Opacity, {
          toValue: 0.3,
          duration: 400,
          useNativeDriver: true,
        }),
        // Stagger the third dot slightly
        Animated.timing(dot3Opacity, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        // Fade back to dim to loop the animation
        Animated.timing(dot3Opacity, {
          toValue: 0.3,
          duration: 400,
          useNativeDriver: true,
        }),
      ]),
    ).start();

    // Navigate after 2.8s (after animations)
    const timer = setTimeout(() => {
      router.replace("/(screens)/onboarding");
    }, 6000);

    // Cleanup timer on unmount
    return () => clearTimeout(timer);
  }, []);

  return (
    <View className="flex-1 bg-green-800 items-center justify-center">
      <StatusBar barStyle="light-content" />

      {/* Top dark block */}
      <View className="absolute top-0 left-0 right-0 h-2/5 bg-green-900 rounded-b-[80px]" />

      {/* Bottom dark block */}
      <View className="absolute bottom-0 left-0 right-0 h-1/5 bg-green-900 opacity-40 rounded-t-[60px]" />

      {/* logo */}
      <Animated.View
        className="items-center mb-4"
        style={{ opacity: logoOpacity, transform: [{ scale: logoScale }] }}
      >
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
      </Animated.View>

      {/* Wordmark */}
      <Animated.View
        className="items-center mt-6"
        style={{ opacity: wordmarkOpacity }}
      >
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
      </Animated.View>

      {/* Loading dots */}
      <View className="absolute bottom-16 flex-row items-center gap-2">
        <Animated.View
          className="w-2 h-2 rounded-full bg-yellow-400/80"
          style={{ opacity: dot1Opacity }}
        />
        <Animated.View
          className="w-2 h-2 rounded-full bg-yellow-400/60"
          style={{ opacity: dot2Opacity }}
        />
        <Animated.View
          className="w-2 h-2 rounded-full bg-yellow-400/40"
          style={{ opacity: dot3Opacity }}
        />
      </View>
    </View>
  );
};

export default splash;
