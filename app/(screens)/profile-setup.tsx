import React from "react";
import { StatusBar, Text, View } from "react-native";

const ProfileSetupScreen = () => {
  return (
    <View className="flex-1 bg-amber">
      <StatusBar barStyle="dark-content" />
      <Text>Profile Setup</Text>
    </View>
  );
};

export default ProfileSetupScreen;
