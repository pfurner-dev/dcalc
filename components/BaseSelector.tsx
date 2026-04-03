import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import * as Haptics from "expo-haptics";
import { Base } from "../types/calculator";
import { COLORS, FONT_SIZE, RADIUS, SPACING } from "../constants/theme";

interface Props {
  activeBase: Base;
  onBaseChange: (base: Base) => void;
}

const BASES: Base[] = ["HEX", "DEC", "OCT", "BIN"];

export default function BaseSelector({ activeBase, onBaseChange }: Props) {
  const handlePress = (base: Base) => {
    if (base !== activeBase) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      onBaseChange(base);
    }
  };

  return (
    <View style={styles.container}>
      {BASES.map((base) => {
        const isActive = base === activeBase;
        return (
          <Pressable
            key={base}
            onPress={() => handlePress(base)}
            style={[
              styles.tab,
              isActive && styles.activeTab,
            ]}
          >
            <Text
              style={[
                styles.label,
                isActive && styles.activeLabel,
              ]}
            >
              {base}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: COLORS.glass.light,
    borderRadius: RADIUS.full,
    padding: SPACING.xs,
    gap: SPACING.xs,
  },
  tab: {
    flex: 1,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.full,
    alignItems: "center",
    backgroundColor: COLORS.base.inactive,
  },
  activeTab: {
    backgroundColor: COLORS.base.active,
    borderWidth: 1,
    borderColor: COLORS.base.activeBorder,
    shadowColor: COLORS.accent.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
    elevation: 4,
  },
  label: {
    color: COLORS.text.muted,
    fontSize: FONT_SIZE.sm,
    fontWeight: "700",
  },
  activeLabel: {
    color: COLORS.text.primary,
  },
});
