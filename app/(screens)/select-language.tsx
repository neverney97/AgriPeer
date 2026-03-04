import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    FlatList,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

// -----Types------------------------------------------------------------
type Language = {
  key: string;
  label: string;
  region: string;
};

// ------ Data ----------------------------------------------------------
// All major Ghanaian languages - community translations will expand this list
const LANGUAGES: Language[] = [
  { key: "en", label: "English", region: "Official" },
  { key: "ewe", label: "Ewe", region: "Volta Region and Oti Region" },
  { key: "tw", label: "twi", region: "Ashanti, Central, Eastern" },
  { key: "dag", label: "Dagbani", region: "Northern Region" },
  { key: "ga", label: "Ga", region: "Greater-Accra Region" },
  { key: "hau", label: "Hausa", region: "Upper Regions" },
  { key: "dag2", label: "Dagaare", region: "Upper West" },
  { key: "nz", label: "Nzema", region: "Western Region" },
  { key: "kas", label: "Kasem", region: "Upper East" },
  { key: "ko", label: "Kokomba", region: "Oti and Northern Region" },
  { key: "fra", label: "FraFra", region: "Upper East" },
  { key: "guan", label: "Guan", region: "Eastern and Volta Region" },
  { key: "nkor", label: "Nkoranza", region: "Bono East" },
  { key: "more", label: "+ 70 more coming", region: "Community contributed" },
];

const SelectLanguageScreen = () => {
  // Tracks which language the user has selected - defaults to English
  const [selected, setSelected] = useState<string>("en");

  const router = useRouter();

  return (
    <View className="flex-1 bg-amber-50 relative">
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View className="items-center px-6 pt-16 pb-6">
        <Text style={{ fontSize: 56 }}>🌍</Text>
        <Text
          className="text-3xl font-black text-green-950 text-center mt-4"
          style={{ fontFamily: "Georgia" }}
        >
          Select your language
        </Text>
        <Text className="text-base text-stone-500 text-center mt-2 leading-relaxed">
          AgriPeer supports all Ghanaian languages.{"\n"}Choose your preferred
          language.
        </Text>
      </View>

      {/* -- Language list-- */}
      {/* paddingBottom: 120 leaves room for the sticky Continue button */}
      <FlatList
        data={LANGUAGES}
        keyExtractor={(item) => item.key}
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const isSelected = selected === item.key;
          return (
            // Highlight selected row in green, unselected stays white
            <TouchableOpacity
              onPress={() => setSelected(item.key)}
              activeOpacity={0.8}
              className={`flex-row items-center p-4 rounded-2xl mb-3 border ${
                isSelected
                  ? "bg-green-50 border-green-700"
                  : "bg-white border-stone-200"
              }`}
            >
              {/* Language name and region */}
              <View className="flex-1 ml-3">
                <Text
                  className={`text-base font-semibold ${isSelected ? "text-green-800" : "text-stone-800"}`}
                >
                  {item.label}
                </Text>
                <Text className="text-xs text-stone-400 mt-0.5">
                  {item.region}
                </Text>
              </View>

              {/* Checkmark = only visible when selected  */}
              {isSelected && (
                <View className="w-6 h-6 rounded-full bg-green-700 items-center justify-center">
                  <Text className="text-white text-xs font-bold">✓</Text>
                </View>
              )}
            </TouchableOpacity>
          );
        }}
      />

      {/* -- Sticky Continue button -- */}
      {/* Positioned absolute so it floats above the list regardles of scroll position */}
      <View className="absolute bottom-0 left-0 right-0 px-6 pb-10 pt-4 bg-amber-50 border-t border-stone-200">
        <TouchableOpacity
          onPress={() => router.replace("/(screens)/profile-setup")}
          disabled={!selected}
          className={`w-full h-14 rounded-full items-center justify-center ${selected ? "bg-green-800" : "bg-green-800/40"}`}
        >
          <Text className="text-white text-base font-bold tracking-widest">
            Continue
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default SelectLanguageScreen;

const styles = StyleSheet.create({});
