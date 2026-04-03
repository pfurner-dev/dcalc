import React, { useState } from "react";
import {
  LayoutChangeEvent,
  StyleSheet,
  useWindowDimensions,
  View,
} from "react-native";
import { CalcButton as CalcButtonType, Operation } from "../types/calculator";
import CalcButton from "./CalcButton";
import { SPACING, ANIMATION } from "../constants/theme";

interface Props {
  layout: CalcButtonType[][];
  onDigit: (digit: string) => void;
  onOperation: (op: Operation) => void;
  onEquals: () => void;
  onClear: () => void;
  onDelete: () => void;
  onNegate: () => void;
  accentColor: string;
  activeOperation: Operation | null;
}

export default function Keypad({
  layout,
  onDigit,
  onOperation,
  onEquals,
  onClear,
  onDelete,
  onNegate,
  accentColor,
  activeOperation,
}: Props) {
  const { width } = useWindowDimensions();
  const [containerHeight, setContainerHeight] = useState(0);

  const columns = 4;
  const rows = layout.length;
  const hGap = SPACING.sm * (columns + 1);
  const vGap = SPACING.sm * (rows - 1);

  const maxByWidth = Math.floor((width - hGap) / columns);
  const maxByHeight =
    containerHeight > 0
      ? Math.floor((containerHeight - vGap) / rows)
      : maxByWidth;
  const buttonSize = Math.min(maxByWidth, maxByHeight);

  const handleLayout = (e: LayoutChangeEvent) => {
    setContainerHeight(e.nativeEvent.layout.height);
  };

  const handlePress = (button: CalcButtonType) => {
    if (button.disabled) return;

    switch (button.value) {
      case "AC":
        onClear();
        break;
      case "DEL":
        onDelete();
        break;
      case "+/-":
        onNegate();
        break;
      case "=":
        onEquals();
        break;
      case "+":
      case "-":
      case "*":
      case "/":
      case "%":
      case "AND":
      case "OR":
      case "XOR":
      case "NOT":
      case "<<":
      case ">>":
        onOperation(button.value as Operation);
        break;
      default:
        onDigit(button.value);
        break;
    }
  };

  return (
    <View style={styles.container} onLayout={handleLayout}>
      {buttonSize > 0 &&
        layout.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.row}>
            {row.map((button, colIndex) => {
              // Diagonal wave: delay based on row + col
              const delay =
                (rowIndex + colIndex) * ANIMATION.entranceStagger;

              // Check if this button matches the active operation
              const isActive =
                activeOperation !== null &&
                button.value === activeOperation &&
                !button.disabled;

              return (
                <CalcButton
                  key={`${rowIndex}-${colIndex}`}
                  button={button}
                  onPress={() => handlePress(button)}
                  size={buttonSize}
                  accentColor={accentColor}
                  entranceDelay={delay}
                  isActive={isActive}
                />
              );
            })}
          </View>
        ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: SPACING.sm,
    alignItems: "center",
    justifyContent: "flex-end",
  },
  row: {
    flexDirection: "row",
    gap: SPACING.sm,
    justifyContent: "center",
  },
});
