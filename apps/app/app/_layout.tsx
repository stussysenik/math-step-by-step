import { Stack } from "expo-router";
import { useEffect } from "react";
import { colors } from "design-system";
import { hydrateFeatures } from "@/src/features";
import { hydrateSession, useTheme } from "@/src/session";

export default function RootLayout() {
  const theme = useTheme();

  useEffect(() => {
    void hydrateFeatures().then(() => hydrateSession());
  }, []);

  const palette = colors(theme);
  return (
    <Stack
      screenOptions={{
        title: "math-step-by-step",
        headerStyle: { backgroundColor: palette.paper },
        headerTintColor: palette.ink,
        headerShadowVisible: false,
      }}
    />
  );
}
