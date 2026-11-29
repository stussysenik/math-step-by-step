import { Stack } from "expo-router";
import { useEffect } from "react";
import { colors } from "design-system";
import { hydrateFeatures } from "@/src/features";
import { hydrateSession, useTheme } from "@/src/session";
import { SurfaceNav } from "@/src/components/surface-nav";
import { HeaderTools } from "@/src/components/header-tools";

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
        headerTitle: () => <SurfaceNav />,
        headerRight: () => <HeaderTools />,
        headerStyle: { backgroundColor: palette.paper },
        headerTintColor: palette.ink,
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen name="settings" options={{ presentation: "modal", title: "Settings" }} />
    </Stack>
  );
}
