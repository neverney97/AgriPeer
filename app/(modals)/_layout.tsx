import { Stack } from "expo-router";
import React from "react";

const ModalsLayout = () => {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: "slide_from_bottom",
        presentation: "modal",
      }}
    >
      <Stack.Screen name="create-post" />
      <Stack.Screen name="notifications" />
    </Stack>
  );
};

export default ModalsLayout;
