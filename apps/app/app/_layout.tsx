import { Stack } from "expo-router";
import { colors } from "@/theme/colors";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        title: "math-step-by-step",
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: colors.label,
        headerShadowVisible: false,
      }}
    />
  );
}
