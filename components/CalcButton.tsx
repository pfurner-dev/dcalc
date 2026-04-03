import React, { useRef } from "react";
import {
  Animated,
  Pressable,
  StyleSheet,
  Text,
  ViewStyle,
} from "react-native";
import { BlurView } from "expo-blur";
import * as Haptics from "expo-haptics";
import { CalcButton as CalcButtonType } from "../types/calculator";
import { COLORS, RADIUS, FONT_SIZE, SPACING } from "../constants/theme";

interface Props {
  button: CalcButtonType;
  onPress: () => void;
  size: number;
}

function getButtonColors(type: CalcButtonType["type"], disabled?: boolean) {
  if (disabled) {
    return {
      bg: COLORS.button.disabled,
      text: COLORS.buttonText.disabled,
      pressed: COLORS.button.disabled,
    };
  }
  switch (type) {
    case "digit":
      return {
        bg: COLORS.button.digit,
        text: COLORS.buttonText.digit,
        pressed: COLORS.button.digitPressed,
      };
    case "operation":
      return {
        bg: COLORS.button.operation,
        text: COLORS.buttonText.operation,
        pressed: COLORS.button.operationPressed,
      };
    case "bitwise":
      return {
        bg: COLORS.button.bitwise,
        text: COLORS.buttonText.bitwise,
        pressed: COLORS.button.bitwisePressed,
      };
    case "utility":
      return {
        bg: COLORS.button.utility,
        text: COLORS.buttonText.utility,
        pressed: COLORS.button.utilityPressed,
      };
    case "equals":
      return {
        bg: COLORS.button.equals,
        text: COLORS.buttonText.equals,
        pressed: COLORS.button.equalsPressed,
      };
    default:
      return {
        bg: COLORS.button.digit,
        text: COLORS.buttonText.digit,
        pressed: COLORS.button.digitPressed,
      };
  }
}

export default function CalcButton({ button, onPress, size }: Props) {
  const scale = useRef(new Animated.Value(1)).current;
  const colors = getButtonColors(button.type, button.disabled);

  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 0.92,
      useNativeDriver: true,
      speed: 50,
      bounciness: 4,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 30,
      bounciness: 6,
    }).start();
  };

  const handlePress = () => {
    if (button.disabled) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress();
  };

  const fontSize =
    button.type === "bitwise" && button.label.length > 2
      ? FONT_SIZE.sm
      : button.type === "bitwise"
      ? FONT_SIZE.md
      : FONT_SIZE.lg;

  const dynamicStyle: ViewStyle = {
    width: size,
    height: size,
    borderRadius: RADIUS.lg,
  };

  return (
    <Animated.View style={[{ transform: [{ scale }] }, dynamicStyle]}>
      <Pressable
        onPress={handlePress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={button.disabled}
        style={[styles.pressable, dynamicStyle]}
      >
        <BlurView
          intensity={20}
          tint="dark"
          style={[
            styles.blur,
            dynamicStyle,
            {
              backgroundColor: colors.bg,
              borderColor: button.disabled
                ? "transparent"
                : COLORS.glass.border,
            },
          ]}
        >
          <Text
            style={[
              styles.text,
              { color: colors.text, fontSize },
            ]}
            numberOfLines={1}
          >
            {button.label}
          </Text>
        </BlurView>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  pressable: {
    overflow: "hidden",
  },
  blur: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    overflow: "hidden",
  },
  text: {
    fontWeight: "600",
    textAlign: "center",
  },
});
