import React, { useEffect, useRef } from "react";
import {
  Animated,
  Pressable,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from "react-native";
import { BlurView } from "expo-blur";
import * as Haptics from "expo-haptics";
import { CalcButton as CalcButtonType } from "../types/calculator";
import {
  COLORS,
  RADIUS,
  FONT_SIZE,
  FONTS,
  ANIMATION,
} from "../constants/theme";

interface Props {
  button: CalcButtonType;
  onPress: () => void;
  size: number;
  accentColor: string;
  entranceDelay?: number;
  isActive?: boolean;
}

function getButtonTextColor(
  type: CalcButtonType["type"],
  accentColor: string,
  disabled?: boolean
): string {
  if (disabled) return COLORS.buttonText.disabled;
  switch (type) {
    case "operation":
    case "equals":
      return accentColor;
    case "bitwise":
      return accentColor;
    case "utility":
      return "#FF6B6B";
    case "digit":
    default:
      return COLORS.buttonText.digit;
  }
}

function getButtonBg(type: CalcButtonType["type"], disabled?: boolean): string {
  if (disabled) return COLORS.button.disabled;
  switch (type) {
    case "operation":
      return COLORS.button.operation;
    case "bitwise":
      return COLORS.button.bitwise;
    case "utility":
      return COLORS.button.utility;
    case "equals":
      return COLORS.button.equals;
    default:
      return COLORS.button.digit;
  }
}

export default function CalcButton({
  button,
  onPress,
  size,
  accentColor,
  entranceDelay = 0,
  isActive = false,
}: Props) {
  // Press animation
  const scale = useRef(new Animated.Value(1)).current;

  // Pulse ring
  const pulseScale = useRef(new Animated.Value(0.5)).current;
  const pulseOpacity = useRef(new Animated.Value(0)).current;

  // Staggered entrance
  const entranceOpacity = useRef(new Animated.Value(0)).current;
  const entranceY = useRef(new Animated.Value(16)).current;

  const textColor = getButtonTextColor(button.type, accentColor, button.disabled);
  const bgColor = getButtonBg(button.type, button.disabled);

  // Entrance animation
  useEffect(() => {
    const timeout = setTimeout(() => {
      Animated.parallel([
        Animated.spring(entranceOpacity, {
          toValue: 1,
          ...ANIMATION.springConfig,
          tension: 200,
          friction: 25,
        }),
        Animated.spring(entranceY, {
          toValue: 0,
          ...ANIMATION.springConfig,
          tension: 200,
          friction: 25,
        }),
      ]).start();
    }, entranceDelay);
    return () => clearTimeout(timeout);
  }, [entranceDelay, entranceOpacity, entranceY]);

  const triggerPulse = () => {
    pulseScale.setValue(0.3);
    pulseOpacity.setValue(0.5);
    Animated.parallel([
      Animated.timing(pulseScale, {
        toValue: 2.5,
        duration: ANIMATION.pulseDuration,
        useNativeDriver: true,
      }),
      Animated.timing(pulseOpacity, {
        toValue: 0,
        duration: ANIMATION.pulseDuration,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 0.88,
      ...ANIMATION.pressConfig,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      ...ANIMATION.springConfig,
    }).start();
  };

  const handlePress = () => {
    if (button.disabled) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    triggerPulse();
    onPress();
  };

  const fontSize =
    button.type === "bitwise" && button.label.length > 2
      ? FONT_SIZE.xs
      : button.type === "bitwise"
      ? FONT_SIZE.sm
      : FONT_SIZE.md;

  const dynamicSize: ViewStyle = {
    width: size,
    height: size,
    borderRadius: RADIUS.lg,
  };

  const pulseColor =
    button.type === "utility" ? "#FF6B6B" : accentColor;

  return (
    <Animated.View
      style={[
        dynamicSize,
        {
          opacity: entranceOpacity,
          transform: [{ translateY: entranceY }, { scale }],
        },
      ]}
    >
      <Pressable
        onPress={handlePress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={button.disabled}
        style={[styles.pressable, dynamicSize]}
      >
        {/* Pulse ring */}
        <Animated.View
          pointerEvents="none"
          style={[
            styles.pulseRing,
            {
              width: size,
              height: size,
              borderRadius: size / 2,
              borderColor: pulseColor,
              transform: [{ scale: pulseScale }],
              opacity: pulseOpacity,
            },
          ]}
        />

        <BlurView
          intensity={22}
          tint="dark"
          style={[
            styles.blur,
            dynamicSize,
            {
              backgroundColor: isActive ? `${accentColor}22` : bgColor,
              borderColor: isActive ? accentColor : COLORS.glass.border,
              borderWidth: isActive ? 1.5 : 1,
            },
          ]}
        >
          {/* Active glow overlay */}
          {isActive && (
            <View
              style={[
                StyleSheet.absoluteFill,
                {
                  backgroundColor: `${accentColor}08`,
                  borderRadius: RADIUS.lg,
                },
              ]}
            />
          )}

          <Text
            style={[
              styles.text,
              {
                color: textColor,
                fontSize,
                fontFamily: FONTS.semiBold,
                textShadowColor: isActive ? accentColor : "transparent",
                textShadowRadius: isActive ? 8 : 0,
              },
            ]}
            numberOfLines={1}
          >
            {button.label}
          </Text>
        </BlurView>

        {/* Active neon shadow */}
        {isActive && (
          <View
            pointerEvents="none"
            style={[
              styles.activeGlow,
              dynamicSize,
              {
                shadowColor: accentColor,
              },
            ]}
          />
        )}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  pressable: {
    overflow: "visible",
  },
  blur: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  text: {
    textAlign: "center",
  },
  pulseRing: {
    position: "absolute",
    borderWidth: 2,
    zIndex: 10,
  },
  activeGlow: {
    position: "absolute",
    top: 0,
    left: 0,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 14,
    elevation: 10,
    borderRadius: RADIUS.lg,
  },
});
