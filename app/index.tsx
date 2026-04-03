import React, { useCallback, useRef, useState } from "react";
import {
  Animated,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useHistory } from "../hooks/useHistory";
import Calculator from "../components/Calculator";
import HistoryList from "../components/HistoryList";
import {
  COLORS,
  FONT_SIZE,
  FONTS,
  RADIUS,
  SPACING,
} from "../constants/theme";

interface ButtonRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export default function CalculatorScreen() {
  const historyHook = useHistory();
  const { width: screenW, height: screenH } = useWindowDimensions();

  const [historyMounted, setHistoryMounted] = useState(false);
  // Native-driven: transforms + opacity
  const progressNative = useRef(new Animated.Value(0)).current;
  // JS-driven: borderRadius, borderWidth, borderColor, backgroundColor
  const progressJS = useRef(new Animated.Value(0)).current;

  const buttonRef = useRef<View>(null);
  const buttonRect = useRef<ButtonRect>({ x: 0, y: 0, w: 0, h: 0 });

  const springBase = { tension: 280, friction: 26 };

  const openHistory = useCallback(() => {
    buttonRef.current?.measureInWindow((x, y, w, h) => {
      buttonRect.current = { x, y, w, h };
      setHistoryMounted(true);
      Animated.parallel([
        Animated.spring(progressNative, {
          toValue: 1,
          ...springBase,
          useNativeDriver: true,
        }),
        Animated.spring(progressJS, {
          toValue: 1,
          ...springBase,
          useNativeDriver: false,
        }),
      ]).start();
    });
  }, [progressNative, progressJS]);

  const closeHistory = useCallback(() => {
    Animated.parallel([
      Animated.spring(progressNative, {
        toValue: 0,
        tension: 300,
        friction: 28,
        useNativeDriver: true,
      }),
      Animated.spring(progressJS, {
        toValue: 0,
        tension: 300,
        friction: 28,
        useNativeDriver: false,
      }),
    ]).start(({ finished }) => {
      if (finished) setHistoryMounted(false);
    });
  }, [progressNative, progressJS]);

  // --- Native-driven interpolations (transforms + opacity) ---
  const btn = buttonRect.current;
  const btnCX = btn.x + btn.w / 2;
  const btnCY = btn.y + btn.h / 2;
  const screenCX = screenW / 2;
  const screenCY = screenH / 2;

  const translateX = progressNative.interpolate({
    inputRange: [0, 1],
    outputRange: [btnCX - screenCX, 0],
  });
  const translateY = progressNative.interpolate({
    inputRange: [0, 1],
    outputRange: [btnCY - screenCY, 0],
  });
  const scaleX = progressNative.interpolate({
    inputRange: [0, 1],
    outputRange: [Math.max(btn.w / screenW, 0.01), 1],
  });
  const scaleY = progressNative.interpolate({
    inputRange: [0, 1],
    outputRange: [Math.max(btn.h / screenH, 0.01), 1],
  });
  const contentOpacity = progressNative.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0, 0, 1],
  });
  const calcOpacity = progressNative.interpolate({
    inputRange: [0, 0.3],
    outputRange: [1, 0.3],
  });

  // --- JS-driven interpolations (shape properties) ---
  // borderRadius: pill (999) → 0
  const borderRadius = progressJS.interpolate({
    inputRange: [0, 1],
    outputRange: [RADIUS.full, 0],
  });
  // border: visible button outline → invisible
  const borderWidth = progressJS.interpolate({
    inputRange: [0, 0.3, 1],
    outputRange: [1, 0.5, 0],
  });
  const borderOpacity = progressJS.interpolate({
    inputRange: [0, 0.4, 1],
    outputRange: [1, 0.3, 0],
  });

  return (
    <View style={styles.root}>
      <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
        {/* Calculator layer */}
        <Animated.View style={[styles.container, { opacity: calcOpacity }]}>
          <View style={styles.header}>
            <Text style={[styles.title, { fontFamily: FONTS.bold }]}>
              CALC
            </Text>
            <View ref={buttonRef} collapsable={false}>
              <Pressable onPress={openHistory} style={styles.historyButton}>
                <Text
                  style={[
                    styles.historyButtonText,
                    { fontFamily: FONTS.medium },
                  ]}
                >
                  History
                </Text>
                <View style={styles.badgeSlot}>
                  {historyHook.history.length > 0 && (
                    <View style={styles.badge}>
                      <Text
                        style={[styles.badgeText, { fontFamily: FONTS.bold }]}
                      >
                        {historyHook.history.length > 9
                          ? "9+"
                          : historyHook.history.length}
                      </Text>
                    </View>
                  )}
                </View>
              </Pressable>
            </View>
          </View>
          <Calculator
            onOpenHistory={openHistory}
            historyHook={historyHook}
          />
        </Animated.View>
      </SafeAreaView>

      {/* History overlay — morphs from button pill to fullscreen */}
      {historyMounted && (
        <Animated.View
          style={[
            styles.overlay,
            {
              transform: [
                { translateX },
                { translateY },
                { scaleX },
                { scaleY },
              ],
            },
          ]}
        >
          {/* JS-driven shape: borderRadius + border morph from pill to rect */}
          <Animated.View
            style={[
              styles.overlayShape,
              {
                borderRadius,
                borderWidth,
                borderColor: COLORS.glass.border,
              },
            ]}
          >
            <Animated.View
              style={[styles.overlayInner, { opacity: contentOpacity }]}
            >
            <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
              <View style={styles.historyContainer}>
                <View style={styles.historyHeader}>
                  <Pressable
                    onPress={closeHistory}
                    style={styles.closeButton}
                  >
                    <Text
                      style={[
                        styles.closeText,
                        { fontFamily: FONTS.medium },
                      ]}
                    >
                      Close
                    </Text>
                  </Pressable>
                </View>
                <HistoryList
                  history={historyHook.history}
                  onEntryPress={closeHistory}
                  onClear={historyHook.clearHistory}
                />
              </View>
            </SafeAreaView>
            </Animated.View>
          </Animated.View>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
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
  badgeSlot: {
    width: 18,
    height: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  badge: {
    backgroundColor: "rgba(179, 136, 255, 0.3)",
    borderRadius: RADIUS.full,
    width: 18,
    height: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  badgeText: {
    color: "#B388FF",
    fontSize: 9,
  },

  // History overlay
  overlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 100,
  },
  overlayShape: {
    flex: 1,
    backgroundColor: COLORS.background.gradientMid,
    overflow: "hidden",
  },
  overlayInner: {
    flex: 1,
  },
  historyContainer: {
    flex: 1,
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.md,
  },
  historyHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.sm,
  },
  closeButton: {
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
  closeText: {
    color: COLORS.text.secondary,
    fontSize: FONT_SIZE.xs,
  },
});
