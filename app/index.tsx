import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useHistory } from "../hooks/useHistory";
import Calculator from "../components/Calculator";
import {
  COLORS,
  FONT_SIZE,
  FONTS,
  RADIUS,
  SPACING,
} from "../constants/theme";

export default function CalculatorScreen() {
  const router = useRouter();
  const historyHook = useHistory();

  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={[styles.title, { fontFamily: FONTS.bold }]}>
            CALC
          </Text>
          <Pressable
            onPress={() => router.push("/history")}
            style={styles.historyButton}
          >
            <Text
              style={[styles.historyButtonText, { fontFamily: FONTS.medium }]}
            >
              History
            </Text>
            {historyHook.history.length > 0 && (
              <View style={styles.badge}>
                <Text
                  style={[styles.badgeText, { fontFamily: FONTS.bold }]}
                >
                  {historyHook.history.length}
                </Text>
              </View>
            )}
          </Pressable>
        </View>
        <Calculator
          onOpenHistory={() => router.push("/history")}
          historyHook={historyHook}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: SPACING.sm,
    paddingBottom: SPACING.md,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.sm,
  },
  title: {
    color: COLORS.text.muted,
    fontSize: FONT_SIZE.xs,
    letterSpacing: 6,
  },
  historyButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    backgroundColor: COLORS.glass.light,
    borderRadius: RADIUS.full,
    borderWidth: 1,
    borderColor: COLORS.glass.border,
  },
  historyButtonText: {
    color: COLORS.text.secondary,
    fontSize: FONT_SIZE.xs,
  },
  badge: {
    backgroundColor: "rgba(179, 136, 255, 0.3)",
    borderRadius: RADIUS.full,
    minWidth: 18,
    height: 18,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 5,
  },
  badgeText: {
    color: "#B388FF",
    fontSize: 9,
  },
});
