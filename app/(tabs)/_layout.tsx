import { HapticTab } from "@/components/haptic-tab";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { Tabs, useRouter } from "expo-router";
import { BookOpen, House, PlusCircle, User, Wheat } from "lucide-react-native";
import React from "react";
import { TouchableOpacity, View } from "react-native";

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const router = useRouter();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarStyle: {
          backgroundColor: "#FFFFFF",
          borderTopColor: "#E0D5C5",
          borderTopWidth: 1,
          paddingBottom: 8,
          paddingTop: 8,
          height: 70,
        },
        tabBarInactiveTintColor: "#7A685A",
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "600",
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => <House color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="barns"
        options={{
          title: "Barns",
          tabBarIcon: ({ color, size }) => <Wheat color={color} size={size} />,
        }}
      />

      {/* ── Centre post button — not a real tab screen, just a button ── */}
      <Tabs.Screen
        name="create"
        options={{
          title: "",
          tabBarButton: () => (
            <TouchableOpacity
              onPress={() => router.push("/(modals)/create-post")}
              className="items-center justify-center"
              style={{ marginTop: -10 }}
            >
              <View className="w-14 h-14 rounded-full bg-green-800 items-center justify-center shadow-md">
                <PlusCircle color="#FFFFFF" size={28} strokeWidth={1.5} />
              </View>
            </TouchableOpacity>
          ),
        }}
      />

      <Tabs.Screen
        name="almanac"
        options={{
          title: "Almanac",
          tabBarIcon: ({ color, size }) => (
            <BookOpen color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, size }) => <User color={color} size={size} />,
        }}
      />
    </Tabs>
  );
}
