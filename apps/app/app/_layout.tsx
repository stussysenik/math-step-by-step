import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from "expo-router";
import { useEffect } from "react";
import { Platform } from "react-native";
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

  // @expo/ui has no [data-theme='light'] rule; its dark CSS variables leak in
  // when the OS prefers dark. Pin the document theme so its controls match.
  useEffect(() => {
    if (Platform.OS !== "web") return;
    const root = document.documentElement;
    const previous = root.getAttribute("data-theme");
    root.setAttribute("data-theme", theme);
    return () => {
      if (previous === null) root.removeAttribute("data-theme");
      else root.setAttribute("data-theme", previous);
    };
  }, [theme]);

  const palette = colors(theme);
  const base = theme === "dark" ? DarkTheme : DefaultTheme;
  const navigationTheme = {
    ...base,
    dark: theme === "dark",
    colors: {
      ...base.colors,
      primary: palette.accent,
      background: palette.paper,
      card: palette.surface,
      text: palette.ink,
      border: palette.controlBorder,
      notification: palette.refused,
    },
  };

  return (
    <ThemeProvider value={navigationTheme}>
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
    </ThemeProvider>
  );
}
