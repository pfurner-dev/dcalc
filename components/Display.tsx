import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { BlurView } from "expo-blur";
import { Base } from "../types/calculator";
import { getAllBaseValues } from "../utils/baseConversion";
import { formatWithSeparators, getBasePrefix } from "../utils/formatter";
import { COLORS, FONT_SIZE, RADIUS, SPACING } from "../constants/theme";

interface Props {
  currentValue: string;
  expression: string;
  base: Base;
}

const ALL_BASES: Base[] = ["HEX", "DEC", "OCT", "BIN"];

export default function Display({ currentValue, expression, base }: Props) {
  const allValues = getAllBaseValues(currentValue, base);

  return (
    <BlurView intensity={25} tint="dark" style={styles.container}>
      {expression ? (
        <Text style={styles.expression} numberOfLines={1}>
          {expression}
        </Text>
      ) : null}

      <Text
        style={styles.mainValue}
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.4}
      >
        {getBasePrefix(base)}
        {formatWithSeparators(currentValue, base)}
      </Text>

      <View style={styles.baseValues}>
        {ALL_BASES.filter((b) => b !== base).map((b) => (
          <View key={b} style={styles.baseRow}>
            <Text style={styles.baseLabel}>{b}</Text>
            <Text style={styles.baseValue} numberOfLines={1}>
              {getBasePrefix(b)}
              {formatWithSeparators(allValues[b], b)}
            </Text>
          </View>
        ))}
      </View>
    </BlurView>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: RADIUS.xl,
    borderWidth: 1,
    borderColor: COLORS.glass.border,
    backgroundColor: COLORS.glass.light,
    padding: SPACING.lg,
    overflow: "hidden",
  },
  expression: {
    color: COLORS.text.secondary,
    fontSize: FONT_SIZE.md,
    textAlign: "right",
    marginBottom: SPACING.xs,
    fontWeight: "400",
  },
  mainValue: {
    color: COLORS.text.primary,
    fontSize: FONT_SIZE.display,
    textAlign: "right",
    fontWeight: "300",
    fontVariant: ["tabular-nums"],
    marginBottom: SPACING.md,
  },
  baseValues: {
    borderTopWidth: 1,
    borderTopColor: COLORS.glass.border,
    paddingTop: SPACING.sm,
    gap: SPACING.xs,
  },
  baseRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  baseLabel: {
    color: COLORS.text.muted,
    fontSize: FONT_SIZE.xs,
    fontWeight: "700",
    width: 30,
  },
  baseValue: {
    color: COLORS.text.secondary,
    fontSize: FONT_SIZE.sm,
    fontVariant: ["tabular-nums"],
    flex: 1,
    textAlign: "right",
  },
});
