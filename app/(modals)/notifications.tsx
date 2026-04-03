import { fetchNotifications, markAllNotificationsRead } from "@/lib/api";
import { useRouter } from "expo-router";
import { Bell, X } from "lucide-react-native";
import React, { useEffect, useState } from "react";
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
  type: "reply" | "mention" | "expert" | "alert";
  title: string;
  body: string;
  is_read: boolean;
  created_at: string;
  actor?: { name: string };
};

// Filter bas
const FILTER_TABS = ["All", "Replies", "Mentions", "Expert Answers"];

// Filter map
const FILTER_MAP: Record<string, string | null> = {
  All: null,
  Replies: "reply",
  Mentions: "mention",
  "Expert Answers": "expert",
};

// Notification icon map
const NOTIF_ICONS: Record<string, string> = {
  reply: "💬",
  mention: "👍",
  expert: "✅",
  alert: "🌾",
  upvote: "❤️",
};

export default function NotificationsScreen(): React.JSX.Element {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<string>("All");
  const [notifs, setNotifs] = useState<Notification[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    loadNotifications();
  }, []);

  // Load notifications from supabase
  const loadNotifications = async () => {
    try {
      setLoading(true);
      const data = await fetchNotifications();
      setNotifs(data ?? []);
    } catch (error) {
      console.log("Error loading notifications:", error);
    } finally {
      setLoading(false);
    }
  };

  // Mark all as read
  const handleMarkAllRead = async () => {
    try {
      await markAllNotificationsRead();
      setNotifs((prev) => prev.map((n) => ({ ...n, is_read: true })));
    } catch (error) {
      console.log("Error marking notifications as read:", error);
    }
  };

  // Filter notifications by active tab
  const filtered = notifs.filter((n) => {
    const type = FILTER_MAP[activeTab];
    return type === null || n.type === type;
  });

  // Unread count
  const unreadCount = notifs.filter((n) => !n.is_read).length;

  // Format time
  const formatTime = (dateStr: string): string => {
    const diff = Date.now() - new Date(dateStr).getTime();
    const mins = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    if (mins < 60) return `${mins}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  return (
    <View className="flex-1 bg-amber-50" style={{ paddingTop: insets.top }}>
      <StatusBar barStyle="dark-content" />

      {/* ── Header ── */}
      <View
        style={{
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 8,
          elevation: 4,
        }}
        className="flex-row items-center justify-between px-6 py-4 bg-white"
      >
        <TouchableOpacity
          onPress={() => router.back()}
          className="w-9 h-9 rounded-full bg-stone-100 items-center justify-center"
        >
          <X size={18} color="#57534E" />
        </TouchableOpacity>
        <View className="items-center">
          <Text className="text-base font-bold text-stone-800">
            {unreadCount > 0 && (
              <Text className="text-xs text-green-700 font-semibold mt-0.5">
                {unreadCount} unread
              </Text>
            )}
          </Text>
        </View>
        <TouchableOpacity
          onPress={handleMarkAllRead}
          disabled={unreadCount === 0}
        >
          <Text
            className={`text-sm font-semibold ${
              unreadCount > 0 ? "text-green-700" : "text-stone-300"
            }`}
          >
            Mark all read
          </Text>
        </TouchableOpacity>
      </View>

      {/* Filter tabs */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="bg-white flex-grow-0"
        style={{ borderBottomWidth: 1, borderBottomColor: "#E7E0D5" }}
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
              style={
                activeTab === tab
                  ? {
                      shadowColor: "#2D5A27",
                      shadowOffset: { width: 0, height: 2 },
                      shadowOpacity: 0.2,
                      shadowRadius: 4,
                      elevation: 2,
                    }
                  : {}
              }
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
      {loading ? (
        <View className="px-4 pt-4 gap-3">
          {[1, 2, 3, 4].map((i) => (
            <View
              key={i}
              className="bg-white rounded-2xl p-4 flex-row gap-3 items-center"
              style={{
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.05,
                shadowRadius: 6,
                elevation: 2,
              }}
            >
              <View className="w-11 h-11 rounded-full bg-stone-200 flex-shrink-0" />
              <View className="flex-1 gap-2">
                <View className="w-3/4 h-4 rounded-full bg-stone200" />
                <View className="w-1/2 h-3 rounded-full bg-stone-100" />
              </View>
            </View>
          ))}
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ padding: 16, gap: 8, paddingBottom: 40 }}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              activeOpacity={0.85}
              className={`rounded-2xl overflow-hidden ${
                !item.is_read ? "bg-green-50" : "bg-white"
              }`}
              style={{
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.05,
                shadowRadius: 6,
                elevation: 2,
              }}
            >
              {/* Unread indicator bar */}
              {!item.is_read && <View className="h-0.5 bg-green-500 w-full" />}

              <View className="flex-row items-center gap-3 px-4 py-3">
                {/* Icon */}
                <View
                  className={`w-11 h-11 rounded-full items-center justify-center flex-shrink-0 ${
                    !item.is_read ? "bg-green-100" : "bg-stone-100"
                  }`}
                >
                  <Text style={{ fontSize: 20 }}>
                    {NOTIF_ICONS[item.type] ?? "🔔"}
                  </Text>
                </View>

                {/* Content */}
                <View className="flex-1">
                  <Text
                    className={`text-sm leading-relaxed ${
                      !item.is_read
                        ? "text-stone-800 font-semibold"
                        : "text-stone-600"
                    }`}
                  >
                    {item.body}
                  </Text>
                  <Text className="text-xs text-stone-400 mt-1">
                    {formatTime(item.created_at)}
                  </Text>
                </View>

                {/* Unread dot */}
                {!item.is_read && (
                  <View className="w-2.5 h-2.5 rounded-full bg-green-700 flex-shrink-0" />
                )}
              </View>
            </TouchableOpacity>
          )}
          // Empty state
          ListEmptyComponent={() => (
            <View
              className="items-center bg-white rounded-2xl p-10 mt-4"
              style={{
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.05,
                shadowRadius: 6,
                elevation: 2,
              }}
            >
              <View className="w-16 h-16 rounded-full bg-stone-100 items-center justify-center mb-4">
                <Bell size={28} color="#A8A29E" />
              </View>
              <Text className="text-lg font-bold text-stone-500 mb-1">
                All caught up!
              </Text>
              <Text className="text-stone-400 text-center text-sm">
                Check back after your next post.
              </Text>
            </View>
          )}
        />
      )}
    </View>
  );
}
