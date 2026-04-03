import React from "react";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { HistoryEntry } from "../types/calculator";
import { getBasePrefix } from "../utils/formatter";
import {
  COLORS,
  FONT_SIZE,
  FONTS,
  RADIUS,
  SPACING,
  BASE_ACCENT,
} from "../constants/theme";

interface Props {
  history: HistoryEntry[];
  onEntryPress: (entry: HistoryEntry) => void;
  onClear: () => void;
}

function formatTime(timestamp: number): string {
  const date = new Date(timestamp);
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function HistoryList({ history, onEntryPress, onClear }: Props) {
  if (history.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={[styles.emptyText, { fontFamily: FONTS.regular }]}>
          No calculations yet
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={[styles.title, { fontFamily: FONTS.bold }]}>HISTORY</Text>
        <Pressable onPress={onClear} style={styles.clearButton}>
          <Text style={[styles.clearText, { fontFamily: FONTS.semiBold }]}>
            Clear
          </Text>
        </Pressable>
      </View>
      <FlatList
        data={history}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const accent = BASE_ACCENT[item.base];
          return (
            <Pressable
              onPress={() => onEntryPress(item)}
              style={[styles.entry, { borderLeftColor: accent }]}
            >
              <View style={styles.entryTop}>
                <Text
                  style={[styles.expression, { fontFamily: FONTS.regular }]}
                >
                  {item.expression}
                </Text>
                <Text
                  style={[
                    styles.baseBadge,
                    { color: accent, fontFamily: FONTS.bold },
                  ]}
                >
                  {item.base}
                </Text>
              </View>
              <Text
                style={[
                  styles.result,
                  {
                    fontFamily: FONTS.medium,
                    color: accent,
                    textShadowColor: `${accent}40`,
                    textShadowRadius: 6,
                  },
                ]}
              >
                = {getBasePrefix(item.base)}
                {item.result}
              </Text>
              <Text style={[styles.time, { fontFamily: FONTS.regular }]}>
                {formatTime(item.timestamp)}
              </Text>
            </Pressable>
          );
        }}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: SPACING.md,
  },
  title: {
    color: COLORS.text.muted,
    fontSize: FONT_SIZE.sm,
    letterSpacing: 4,
  },
  clearButton: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    backgroundColor: COLORS.glass.light,
    borderRadius: RADIUS.full,
    borderWidth: 1,
    borderColor: COLORS.glass.border,
  },
  clearText: {
    color: "#FF6B6B",
    fontSize: FONT_SIZE.xs,
  },
  entry: {
    backgroundColor: COLORS.history.entryBg,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    borderLeftWidth: 2,
  },
  entryTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  expression: {
    color: COLORS.text.secondary,
    fontSize: FONT_SIZE.sm,
    flex: 1,
  },
  baseBadge: {
    fontSize: FONT_SIZE.xs,
    backgroundColor: COLORS.glass.light,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: RADIUS.sm,
    overflow: "hidden",
  },
  result: {
    fontSize: FONT_SIZE.lg,
    marginTop: SPACING.xs,
  },
  time: {
    color: COLORS.text.muted,
    fontSize: FONT_SIZE.xs,
    marginTop: SPACING.xs,
  },
  separator: {
    height: SPACING.sm,
  },
  empty: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    color: COLORS.text.muted,
    fontSize: FONT_SIZE.md,
  },
});
