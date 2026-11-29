import { Link, usePathname } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors, typeSize, touch } from "design-system";
import { useFeatures, visibleSurfaces, type SurfaceId } from "@/src/features";
import { useTheme } from "@/src/session";

const ROUTES: Record<SurfaceId, string> = {
  solve: "/",
  reader: "/reader",
  library: "/library",
  study: "/study",
};
const LABELS: Record<SurfaceId, string> = {
  solve: "Solve",
  reader: "Read",
  library: "Find",
  study: "Review",
};

export function SurfaceNav() {
  const features = useFeatures();
  const theme = useTheme();
  const palette = colors(theme);
  const path = usePathname();

  return (
    <View style={styles.row}>
      {visibleSurfaces(features).map((id) => (
        <Link key={id} href={ROUTES[id]} asChild>
          <Pressable
            testID={`nav-${id}`}
            accessibilityLabel={LABELS[id]}
            accessibilityState={{ selected: path === ROUTES[id] }}
            style={StyleSheet.flatten([styles.tab, path === ROUTES[id] && { borderBottomColor: palette.accent }])}
          >
            <Text style={[styles.label, { color: path === ROUTES[id] ? palette.accent : palette.inkSecondary }]}>
              {LABELS[id]}
            </Text>
          </Pressable>
        </Link>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center" },
  tab: { minHeight: touch, justifyContent: "center", paddingHorizontal: 8, borderBottomWidth: 2, borderBottomColor: "transparent" },
  label: { fontSize: typeSize.chrome },
});
