import { Stack } from "expo-router";
import React from "react";
import { StyleSheet } from "react-native";

const ScreenLayOut = () => {
  return (
    <Stack screenOptions={{ headerShown: false, animation: "fade" }}>
      <Stack.Screen name="splash" />
      <Stack.Screen name="onboarding" />
      <Stack.Screen name="login" />
      <Stack.Screen name="signup" />
      <Stack.Screen name="select-language" />
      <Stack.Screen name="profile-setup" />
    </Stack>
  );
};

export default ScreenLayOut;

const styles = StyleSheet.create({});
