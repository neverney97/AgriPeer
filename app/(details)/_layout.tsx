import { Stack } from "expo-router";
import React from "react";

export default function DetailsLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: "slide_from_right",
      }}
    >
      <Stack.Screen name="barn/[id]" />
      <Stack.Screen name="post/[id]" />
      <Stack.Screen name="tutorial/[id]" />
      <Stack.Screen name="expert-verification" />
    </Stack>
  );
}
