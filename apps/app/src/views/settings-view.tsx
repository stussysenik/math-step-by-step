import { useMemo, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { router } from "expo-router";
import { Host, Switch } from "@expo/ui";
import { colors, space, typeSize, touch } from "design-system";
import {
  ALL_FEATURES,
  FEATURE_GROUPS,
  disabledIds,
  enabled,
  moveSurface,
  resetAll,
  showSurface,
  toggle,
  useFeatures,
  visibleSurfaces,
  type SurfaceId,
} from "@/src/features";
import { useTheme } from "@/src/session";

const LABELS: Record<SurfaceId, string> = {
  solve: "Solve", reader: "Read", library: "Find", study: "Review",
};

export function SettingsView() {
  const theme = useTheme();
  const palette = colors(theme);
  const features = useFeatures();
  const [filter, setFilter] = useState("");
  const disabled = disabledIds(features);
  const onCount = ALL_FEATURES.length - disabled.length;
  const shown = visibleSurfaces(features);
  const groups = useMemo(() => FEATURE_GROUPS.map((section) => ({
    ...section,
    items: section.items.filter((item) =>
      !filter || `${section.title} ${item.label}`.toLowerCase().includes(filter.toLowerCase())),
  })).filter((section) => section.items.length), [filter]);

  return (
    <Host colorScheme={theme} seedColor={palette.accent} style={[styles.page, { backgroundColor: palette.paper }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text accessibilityLabel={`${onCount} of ${ALL_FEATURES.length} features on`} style={[styles.count, { color: palette.inkSecondary }]}>
          {`${onCount} / ${ALL_FEATURES.length} on`}
        </Text>
        <TextInput
          testID="settings-filter"
          nativeID="settings-filter"
          accessibilityLabel="Filter settings"
          value={filter}
          onChangeText={setFilter}
          placeholder="Filter"
          placeholderTextColor={palette.inkTertiary}
          style={[styles.input, { borderColor: palette.controlBorder, color: palette.ink, backgroundColor: palette.surface }]}
        />

        <Text accessibilityRole="header" style={[styles.groupTitle, { color: palette.ink }]}>Workspace · surfaces</Text>
        {features.order.map((id, index) => (
          <View key={id} style={[styles.surfaceRow, { borderBottomColor: palette.hairline }]}>
            <Pressable
              testID={`surface-up-${id}`}
              accessibilityRole="button"
              accessibilityLabel={`Move ${LABELS[id]} up`}
              accessibilityState={{ disabled: index === 0 }}
              onPress={() => moveSurface(id, -1)}
              disabled={index === 0}
              style={styles.mini}
            >
              <Text style={{ color: palette.accent }}>↑</Text>
            </Pressable>
            <Pressable
              testID={`surface-down-${id}`}
              accessibilityRole="button"
              accessibilityLabel={`Move ${LABELS[id]} down`}
              accessibilityState={{ disabled: index === features.order.length - 1 }}
              onPress={() => moveSurface(id, 1)}
              disabled={index === features.order.length - 1}
              style={styles.mini}
            >
              <Text style={{ color: palette.accent }}>↓</Text>
            </Pressable>
            <Text style={[styles.surfaceName, { color: palette.ink }]}>{LABELS[id]}</Text>
            <Switch
              testID={`surface-show-${id}`}
              value={shown.includes(id)}
              disabled={shown.length === 1 && shown.includes(id)}
              label="Show"
              onValueChange={(value) => showSurface(id, value)}
            />
          </View>
        ))}

        {groups.map((section) => (
          <View key={section.title} style={styles.group}>
            <Text accessibilityRole="header" style={[styles.groupTitle, { color: palette.ink }]}>
              {`${section.title} (${section.items.length})`}
            </Text>
            {section.items.map((item) => (
              <View key={item.id} style={styles.switchRow}>
                <Switch
                  testID={`flag-${item.id}`}
                  value={enabled(item.id)}
                  disabled={item.locked}
                  label={item.label}
                  onValueChange={() => toggle(item.id)}
                />
              </View>
            ))}
          </View>
        ))}

        <View style={styles.footer}>
          <Pressable
            testID="restore-defaults"
            accessibilityRole="button"
            accessibilityLabel="Restore defaults"
            onPress={resetAll}
            style={styles.button}
          >
            <Text style={[styles.buttonText, { color: palette.accent }]}>Restore defaults</Text>
          </Pressable>
          <Pressable
            testID="settings-done"
            accessibilityRole="button"
            accessibilityLabel="Done"
            onPress={() => router.back()}
            style={[styles.button, { backgroundColor: palette.accent }]}
          >
            <Text style={[styles.buttonText, { color: palette.paper }]}>Done</Text>
          </Pressable>
        </View>
      </ScrollView>
    </Host>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1 },
  content: { padding: space[4], gap: space[2], paddingBottom: space[9] },
  count: { fontSize: typeSize.chrome },
  input: { borderWidth: 1, borderRadius: 4, paddingHorizontal: space[3], minHeight: touch, fontSize: typeSize.body },
  group: { marginTop: space[4], gap: space[1] },
  groupTitle: { fontSize: typeSize.body, fontWeight: "600" },
  switchRow: { paddingVertical: 2 },
  surfaceRow: { flexDirection: "row", alignItems: "center", gap: space[2], borderBottomWidth: 1, minHeight: touch },
  surfaceName: { flex: 1, fontSize: typeSize.body },
  mini: { minWidth: touch, minHeight: touch, justifyContent: "center", alignItems: "center" },
  footer: { flexDirection: "row", justifyContent: "space-between", marginTop: space[5] },
  button: { minHeight: touch, justifyContent: "center", paddingHorizontal: space[4], borderRadius: 4 },
  buttonText: { fontSize: typeSize.chrome, fontWeight: "600" },
});
