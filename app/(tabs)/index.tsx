import { styles } from "@/styles/auth.styles";
import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text>Hello World</Text>
      <Pressable onPress={() => router.push("/notifications")}>
        <Text>Press me</Text>
      </Pressable>
    </View>
  );
}
