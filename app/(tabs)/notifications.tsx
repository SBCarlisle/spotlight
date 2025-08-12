import { router } from "expo-router";
import React from "react";
import { Pressable, Text, View } from "react-native";

export default function Notifications() {
  return (
    <View>
      <Text>Notifications Screen</Text>
      <Pressable onPress={() => router.push("/profile")}>
        <Text>Go to Profile</Text>
      </Pressable>
    </View>
  );
}
