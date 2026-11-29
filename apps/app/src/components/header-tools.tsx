import { Pressable, StyleSheet, Text, View } from "react-native";
import { router } from "expo-router";
import { colors, typeSize, touch } from "design-system";
import { setTheme, useTheme } from "@/src/session";

export function HeaderTools() {
  const theme = useTheme();
  const palette = colors(theme);
  const next = theme === "light" ? "dark" : "light";

  return (
    <View style={styles.row}>
      <Pressable
        testID="theme-toggle"
        accessibilityRole="button"
        accessibilityLabel={`Theme: ${theme}`}
        onPress={() => void setTheme(next)}
        style={styles.button}
      >
        <Text style={[styles.label, { color: palette.inkSecondary }]}>
          {theme === "light" ? "Light" : "Dark"}
        </Text>
      </Pressable>
      <Pressable
        testID="settings"
        accessibilityRole="button"
        accessibilityLabel="Settings"
        onPress={() => router.push("/settings")}
        style={styles.button}
      >
        <Text style={[styles.label, { color: palette.inkSecondary }]}>⚙ Settings</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center" },
  button: { minHeight: touch, justifyContent: "center", paddingHorizontal: 8 },
  label: { fontSize: typeSize.chrome },
});
