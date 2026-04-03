import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useHistory } from "../hooks/useHistory";
import HistoryList from "../components/HistoryList";
import { COLORS, FONT_SIZE, FONTS, RADIUS, SPACING } from "../constants/theme";

export default function HistoryScreen() {
  const router = useRouter();
  const { history, clearHistory } = useHistory();

  const handleEntryPress = () => {
    router.back();
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <Text style={[styles.backText, { fontFamily: FONTS.medium }]}>
              Back
            </Text>
          </Pressable>
        </View>
        <HistoryList
          history={history}
          onEntryPress={handleEntryPress}
          onClear={clearHistory}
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
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.md,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: SPACING.md,
  },
  backButton: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    backgroundColor: COLORS.glass.light,
    borderRadius: RADIUS.full,
    borderWidth: 1,
    borderColor: COLORS.glass.border,
  },
  backText: {
    color: COLORS.text.secondary,
    fontSize: FONT_SIZE.xs,
  },
});
