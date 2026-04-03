import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet, Text, View } from "react-native";
import { BlurView } from "expo-blur";
import { Base } from "../types/calculator";
import { getAllBaseValues } from "../utils/baseConversion";
import { formatWithSeparators, getBasePrefix } from "../utils/formatter";
import {
  COLORS,
  FONT_SIZE,
  FONTS,
  RADIUS,
  SPACING,
  BASE_ACCENT,
  BASE_ACCENT_DIM,
  ANIMATION,
} from "../constants/theme";

interface Props {
  currentValue: string;
  expression: string;
  base: Base;
}

const ALL_BASES: Base[] = ["HEX", "DEC", "OCT", "BIN"];

export default function Display({ currentValue, expression, base }: Props) {
  const allValues = getAllBaseValues(currentValue, base);
  const accent = BASE_ACCENT[base];
  const accentDim = BASE_ACCENT_DIM[base];

  // Value pulse on change
  const valuePulse = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    valuePulse.setValue(1.025);
    Animated.spring(valuePulse, {
      toValue: 1,
      tension: 350,
      friction: 15,
      useNativeDriver: true,
    }).start();
  }, [currentValue, valuePulse]);

  // Entrance
  const entranceOpacity = useRef(new Animated.Value(0)).current;
  const entranceY = useRef(new Animated.Value(-12)).current;
  useEffect(() => {
    Animated.parallel([
      Animated.spring(entranceOpacity, {
        toValue: 1,
        ...ANIMATION.springConfig,
        tension: 180,
        friction: 25,
      }),
      Animated.spring(entranceY, {
        toValue: 0,
        ...ANIMATION.springConfig,
        tension: 180,
        friction: 25,
      }),
    ]).start();
  }, [entranceOpacity, entranceY]);

  return (
    <Animated.View
      style={{
        opacity: entranceOpacity,
        transform: [{ translateY: entranceY }],
      }}
    >
      <BlurView
        intensity={30}
        tint="dark"
        style={[
          styles.container,
          {
            borderColor: `${accent}30`,
          },
        ]}
      >
        {/* Subtle accent wash at top */}
        <View
          style={[
            styles.accentWash,
            { backgroundColor: accentDim },
          ]}
        />

        {expression ? (
          <Text
            style={[styles.expression, { fontFamily: FONTS.regular }]}
            numberOfLines={1}
          >
            {expression}
          </Text>
        ) : null}

        <Animated.View style={{ transform: [{ scale: valuePulse }] }}>
          <Text
            style={[
              styles.mainValue,
              {
                color: accent,
                fontFamily: FONTS.light,
                textShadowColor: `${accent}60`,
                textShadowRadius: 16,
                textShadowOffset: { width: 0, height: 0 },
              },
            ]}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.35}
          >
            {getBasePrefix(base)}
            {formatWithSeparators(currentValue, base)}
          </Text>
        </Animated.View>

        <View style={[styles.baseValues, { borderTopColor: `${accent}15` }]}>
          {ALL_BASES.filter((b) => b !== base).map((b) => (
            <View key={b} style={styles.baseRow}>
              <Text
                style={[
                  styles.baseLabel,
                  {
                    fontFamily: FONTS.bold,
                    color: `${BASE_ACCENT[b]}60`,
                  },
                ]}
              >
                {b}
              </Text>
              <Text
                style={[
                  styles.baseValue,
                  { fontFamily: FONTS.regular },
                ]}
                numberOfLines={1}
              >
                {getBasePrefix(b)}
                {formatWithSeparators(allValues[b], b)}
              </Text>
            </View>
          ))}
        </View>
      </BlurView>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: RADIUS.xl,
    borderWidth: 1,
    backgroundColor: COLORS.glass.light,
    padding: SPACING.md,
    overflow: "hidden",
  },
  accentWash: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 80,
    opacity: 0.5,
  },
  expression: {
    color: COLORS.text.muted,
    fontSize: FONT_SIZE.sm,
    textAlign: "right",
    marginBottom: 2,
  },
  mainValue: {
    fontSize: FONT_SIZE.xxl,
    textAlign: "right",
    fontVariant: ["tabular-nums"],
    marginBottom: SPACING.sm,
  },
  baseValues: {
    borderTopWidth: 1,
    paddingTop: SPACING.xs,
    gap: 2,
  },
  baseRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  baseLabel: {
    fontSize: FONT_SIZE.xs,
    width: 28,
  },
  baseValue: {
    color: COLORS.text.secondary,
    fontSize: FONT_SIZE.xs,
    fontVariant: ["tabular-nums"],
    flex: 1,
    textAlign: "right",
  },
});
