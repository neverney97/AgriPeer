import React from "react";
import { StatusBar, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Barns = () => {
  return (
    <SafeAreaView className="flex-1 bg-amber-50">
      <StatusBar barStyle="dark-content" />
      <Text className="px-6 pt-6">Barns</Text>
    </SafeAreaView>
  );
};

export default Barns;
