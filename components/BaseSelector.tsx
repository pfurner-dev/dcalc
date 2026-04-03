import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  LayoutChangeEvent,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import * as Haptics from "expo-haptics";
import { Base } from "../types/calculator";
import {
  COLORS,
  FONT_SIZE,
  FONTS,
  RADIUS,
  SPACING,
  BASE_ACCENT,
  BASE_ACCENT_GLOW,
} from "../constants/theme";

interface Props {
  activeBase: Base;
  onBaseChange: (base: Base) => void;
}

const BASES: Base[] = ["HEX", "DEC", "OCT", "BIN"];

export default function BaseSelector({ activeBase, onBaseChange }: Props) {
  const [containerWidth, setContainerWidth] = useState(0);
  const pillX = useRef(new Animated.Value(0)).current;
  const entranceOpacity = useRef(new Animated.Value(0)).current;

  const padding = SPACING.xs;
  const gap = SPACING.xs;
  const tabCount = BASES.length;

  const availableWidth = containerWidth - 2 * padding;
  const tabWidth = (availableWidth - (tabCount - 1) * gap) / tabCount;

  // Animate pill position on base change
  useEffect(() => {
    if (containerWidth === 0) return;
    const index = BASES.indexOf(activeBase);
    const targetX = padding + index * (tabWidth + gap);

    Animated.spring(pillX, {
      toValue: targetX,
      tension: 350,
      friction: 28,
      useNativeDriver: true,
    }).start();
  }, [activeBase, containerWidth, pillX, tabWidth, padding, gap]);

  // Entrance
  useEffect(() => {
    Animated.spring(entranceOpacity, {
      toValue: 1,
      tension: 200,
      friction: 30,
      useNativeDriver: true,
    }).start();
  }, [entranceOpacity]);

  const handleLayout = (e: LayoutChangeEvent) => {
    setContainerWidth(e.nativeEvent.layout.width);
  };

  const handlePress = (base: Base) => {
    if (base !== activeBase) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      onBaseChange(base);
    }
  };

  const accent = BASE_ACCENT[activeBase];
  const glow = BASE_ACCENT_GLOW[activeBase];

  return (
    <Animated.View style={{ opacity: entranceOpacity }}>
      <View style={styles.container} onLayout={handleLayout}>
        {/* Sliding pill indicator */}
        {containerWidth > 0 && tabWidth > 0 && (
          <Animated.View
            style={[
              styles.pill,
              {
                width: tabWidth,
                backgroundColor: `${accent}25`,
                borderColor: accent,
                shadowColor: accent,
                transform: [{ translateX: pillX }],
              },
            ]}
          />
        )}

        {/* Tab labels */}
        {BASES.map((base) => {
          const isActive = base === activeBase;
          return (
            <Pressable
              key={base}
              onPress={() => handlePress(base)}
              style={styles.tab}
            >
              <Text
                style={[
                  styles.label,
                  {
                    fontFamily: FONTS.bold,
                    color: isActive ? accent : COLORS.text.muted,
                    textShadowColor: isActive ? glow : "transparent",
                    textShadowRadius: isActive ? 6 : 0,
                  },
                ]}
              >
                {base}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: COLORS.glass.light,
    borderRadius: RADIUS.full,
    padding: SPACING.xs,
    position: "relative",
  },
  pill: {
    position: "absolute",
    top: SPACING.xs,
    bottom: SPACING.xs,
    borderRadius: RADIUS.full,
    borderWidth: 1,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 10,
    elevation: 6,
  },
  tab: {
    flex: 1,
    paddingVertical: SPACING.sm,
    alignItems: "center",
    zIndex: 1,
  },
  label: {
    fontSize: FONT_SIZE.sm,
  },
});
