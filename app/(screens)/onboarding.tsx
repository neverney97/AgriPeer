import { useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  FlatList,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width } = Dimensions.get("window");

// TODO: Add onboarding slides
type Slide = {
  key: string;
  emoji: string;
  headline: string;
  body: string;
  bg: string;
  accent: string;
};

const SLIDES: Slide[] = [
  {
    key: "1",
    emoji: "👨‍🌾",
    headline: "Connect the Field",
    body: "Join thousands of farmer sharing knowledge across Ghana and beyond.",
    bg: "bg-green-900",
    accent: "text-yellow-400",
  },
  {
    key: "2",
    emoji: "📸",
    headline: "Real-Time Troubleshooting",
    body: "Post a photo of your crop, pest, or equipment - get answers from farmers who've been there.",
    bg: "bg-green-800",
    accent: "text-yellow-300",
  },
  {
    key: "3",
    emoji: "📖",
    headline: "Learn to Grow",
    body: "Access peer-verified tutorial for every stage of your growing season.",
    bg: "bg-green-950",
    accent: "text-yellow-400",
  },
];

function SlideItem({ item, isActive }: { item: Slide; isActive: boolean }) {
  const emojiAnim = useRef(new Animated.Value(0)).current;
  const textAnim = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    if (isActive) {
      //Reset before animating
      emojiAnim.setValue(0);
      textAnim.setValue(0);
      translateY.setValue(30);

      Animated.sequence([
        Animated.spring(emojiAnim, {
          toValue: 1,
          tension: 60,
          friction: 8,
          useNativeDriver: true,
        }),
        Animated.parallel([
          Animated.timing(textAnim, {
            toValue: 1,
            duration: 400,
            useNativeDriver: true,
          }),
          Animated.spring(translateY, {
            toValue: 0,
            tension: 60,
            friction: 8,
            useNativeDriver: true,
          }),
        ]),
      ]).start();
    }
  }, [isActive]);

  return (
    <View
      style={{ width }}
      className={`flex-1 ${item.bg} items-center justify-center px-8`}
    >
      {/* Emoji */}
      <Animated.Text
        style={{
          fontSize: 100,
          opacity: emojiAnim,
          transform: [{ scale: emojiAnim }],
        }}
      >
        {item.emoji}
      </Animated.Text>

      {/* Text */}
      <Animated.View
        className="items-center mt-8"
        style={{ opacity: textAnim, transform: [{ translateY }] }}
      >
        <Text
          className={`${item.accent} text-3xl font-black text-center mb-4`}
          style={{ fontFamily: "Georgia" }}
        >
          {item.headline}
        </Text>
        <Text className="text-white/75 text-base text-center leading-relaxed">
          {item.body}
        </Text>
      </Animated.View>
    </View>
  );
}

const onboarding = () => {
  // State to track the active slide index
  const [activeIndex, setActiveIndex] = useState<number>(0);
  // Ref to the FlatList component for programmatic scrolling
  const flatListRef = useRef<FlatList>(null);
  // Router for navigation
  const router = useRouter();
  // Function to navigate to the signup screen
  const goToSignUp = () => router.replace("/(screens)/signup");
  // Function to handle the "Next" button press, which scrolls to the next slide or goes to signup if on the last slide
  const goNext = () => {
    if (activeIndex < SLIDES.length - 1) {
      flatListRef.current?.scrollToIndex({ index: activeIndex + 1 });
      setActiveIndex(activeIndex + 1);
    } else {
      goToSignUp();
    }
  };

  const isLastSlide = activeIndex === SLIDES.length - 1;

  return (
    <View className="flex-1">
      <StatusBar barStyle="light-content" />

      {/* Skip button */}
      <TouchableOpacity
        className="absolute top-14 right-6 z-10 px-4 py-2"
        onPress={goToSignUp}
      >
        <Text className="text-white/70 text-base font-medium">Skip</Text>
      </TouchableOpacity>

      {/* Slides */}
      <FlatList
        ref={flatListRef}
        data={SLIDES}
        keyExtractor={(item) => item.key}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(e) => {
          const index = Math.round(e.nativeEvent.contentOffset.x / width);
          setActiveIndex(index);
        }}
        renderItem={({ item, index }) => (
          <SlideItem item={item} isActive={index === activeIndex} />
        )}
      />

      {/* Bottom - dots + call to action button, that prompts the user to swipe. */}
      <View className="absolute bottom-0 left-0 right-0 pb-12 px-6 items-center gap-6">
        {/* Dots */}
        <View className="flex-row items-center gap-2">
          {SLIDES.map((_, i) => (
            <View
              key={i}
              className={`h-2 rounded-full bg-yellow-400 transition-all ${activeIndex === i ? "w-6 opacity-100" : "w-2 opacity-40"}`}
            />
          ))}
        </View>

        {/* Button */}
        <TouchableOpacity
          onPress={goNext}
          className={`w-full h-14 rounded-full items-center justify-center ${isLastSlide ? "bg-yellow-400" : "bg-white/20 border border-white/30"}`}
        >
          <Text
            className={`text-base font-bold tracking-wide ${isLastSlide ? "text-green-900" : "text-white"}`}
          >
            {isLastSlide ? "Get Started 🌱" : "Next →"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default onboarding;
