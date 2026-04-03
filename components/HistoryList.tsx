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
import { COLORS, FONT_SIZE, RADIUS, SPACING } from "../constants/theme";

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
        <Text style={styles.emptyText}>No calculations yet</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>History</Text>
        <Pressable onPress={onClear} style={styles.clearButton}>
          <Text style={styles.clearText}>Clear</Text>
        </Pressable>
      </View>
      <FlatList
        data={history}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => onEntryPress(item)}
            style={styles.entry}
          >
            <View style={styles.entryTop}>
              <Text style={styles.expression}>{item.expression}</Text>
              <Text style={styles.baseBadge}>{item.base}</Text>
            </View>
            <Text style={styles.result}>
              = {getBasePrefix(item.base)}
              {item.result}
            </Text>
            <Text style={styles.time}>{formatTime(item.timestamp)}</Text>
          </Pressable>
        )}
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
    color: COLORS.text.primary,
    fontSize: FONT_SIZE.xl,
    fontWeight: "700",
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
    color: COLORS.accent.orange,
    fontSize: FONT_SIZE.sm,
    fontWeight: "600",
  },
  entry: {
    backgroundColor: COLORS.history.entryBg,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
  },
  entryTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  expression: {
    color: COLORS.text.secondary,
    fontSize: FONT_SIZE.md,
    flex: 1,
  },
  baseBadge: {
    color: COLORS.accent.primary,
    fontSize: FONT_SIZE.xs,
    fontWeight: "700",
    backgroundColor: COLORS.glass.light,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: RADIUS.sm,
    overflow: "hidden",
  },
  result: {
    color: COLORS.text.primary,
    fontSize: FONT_SIZE.lg,
    fontWeight: "600",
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
