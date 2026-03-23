import { useRouter } from "expo-router";
import { X } from "lucide-react-native";
import React, { useState } from "react";
import {
    FlatList,
    ScrollView,
    StatusBar,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

// Types
type Notification = {
  id: string;
  icon: string;
  text: string;
  time: string;
  read: boolean;
  type: "reply" | "mention" | "expert" | "alert";
};

// Data
const NOTIFS: Notification[] = [
  {
    id: "n1",
    icon: "💬",
    text: "Dr. Abena replied to your post in Cocoa Farmers",
    time: "5m ago",
    read: false,
    type: "reply",
  },
  {
    id: "n2",
    icon: "👍",
    text: "Your tip received 50 upvotes! 🎉",
    time: "1h ago",
    read: false,
    type: "mention",
  },
  {
    id: "n3",
    icon: "✅",
    text: "Kofi Mensah (Expert) answered your question about maize blight",
    time: "3h ago",
    read: false,
    type: "expert",
  },
  {
    id: "n4",
    icon: "📖",
    text: 'New tutorial in Cassava: "Preventing Mosaic Virus"',
    time: "1d ago",
    read: true,
    type: "alert",
  },
  {
    id: "n5",
    icon: "🌧",
    text: "Seasonal alert: Rain expected this week in Volta Region. Protect your crops.",
    time: "2d ago",
    read: true,
    type: "alert",
  },
  {
    id: "n6",
    icon: "💬",
    text: "Yaw commented on your post in Maize Farmers",
    time: "2d ago",
    read: true,
    type: "reply",
  },
  {
    id: "n7",
    icon: "🎓",
    text: "Your Expert application is under review",
    time: "3d ago",
    read: true,
    type: "expert",
  },
  {
    id: "n8",
    icon: "🌾",
    text: "New members joined your Cocoa Farmers barn",
    time: "4d ago",
    read: true,
    type: "alert",
  },
];

const FILTER_TABS = ["All", "Replies", "Mentions", "Expert Answers"];

// Filter map
const FILTER_MAP: Record<string, Notification["type"] | null> = {
  All: null,
  Replies: "reply",
  Mentions: "mention",
  "Expert Answers": "expert",
};

export default function NotificationsScreen(): React.JSX.Element {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<string>("All");
  const [notifs, setNotifs] = useState<Notification[]>(NOTIFS);

  // Filter notifications by active tab
  const filtered = notifs.filter((n) => {
    const type = FILTER_MAP[activeTab];
    return type === null || n.type === type;
  });

  // Mark all as read
  const markAllRead = () => {
    setNotifs((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return (
    <View className="flex-1 bg-amber-50" style={{ paddingTop: insets.top }}>
      <StatusBar barStyle="dark-content" />

      {/* ── Header ── */}
      <View className="flex-row items-center justify-between px-6 py-4 bg-white border-b border-stone-200">
        <TouchableOpacity
          onPress={() => router.back()}
          className="w-9 h-9 rounded-full bg-stone-100 items-center justify-center"
        >
          <X size={18} color="#57534E" />
        </TouchableOpacity>
        <Text className="text-base font-bold text-stone-800">
          Notifications
        </Text>
        <TouchableOpacity onPress={markAllRead}>
          <Text className="text-sm font-semibold text-green-700">
            Mark all read
          </Text>
        </TouchableOpacity>
      </View>

      {/* Filter tabs */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="bg-white border-b border-stone-200 flex-grow-0"
      >
        <View className="flex-row px-4 gap-2 py-3">
          {FILTER_TABS.map((tab) => (
            <TouchableOpacity
              key={tab}
              onPress={() => setActiveTab(tab)}
              className={`px-4 h-8 rounded-full items-center justify-center border ${
                activeTab === tab
                  ? "bg-green-800 border-green-800"
                  : "bg-white border-stone-200"
              }`}
            >
              <Text
                className={`text-xs font-semibold ${
                  activeTab === tab ? "text-white" : "text-stone-600"
                }`}
              >
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Notification list */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            activeOpacity={0.85}
            className={`flex-row items-center gap-3 px-6 py-4 border-b border-stone-100 ${
              !item.read ? "bg-green-50" : "bg-white"
            }`}
          >
            {/* Icon */}
            <View
              className={`w-11 h-11 rounded-full items-center justify-center flex-shrink-0 ${
                !item.read ? "bg-green-100" : "bg-stone-100"
              }`}
            >
              <Text style={{ fontSize: 20 }}>{item.icon}</Text>
            </View>

            {/* Content */}
            <View className="flex-1">
              <Text
                className={`text-sm leading-relaxed ${
                  !item.read ? "text-stone-800 font-semibold" : "text-stone-600"
                }`}
              >
                {item.text}
              </Text>
              <Text className="text-xs text-stone-400 mt-1">{item.time}</Text>
            </View>

            {/* Unread dot */}
            {!item.read && (
              <View className="w-2.5 h-2.5 rounded-full bg-green-700 flex-shrink-0" />
            )}
          </TouchableOpacity>
        )}
        // Empty state
        ListEmptyComponent={() => (
          <View className="items-center pt-20 px-8">
            <Text style={{ fontSize: 52 }}>🔔</Text>
            <Text className="text-lg font-bold text-stone-500 mt-4 mb-2">
              All caught up!
            </Text>
            <Text className="text-base text-stone-400 text-center">
              Check back after your next post.
            </Text>
          </View>
        )}
      />
    </View>
  );
}
