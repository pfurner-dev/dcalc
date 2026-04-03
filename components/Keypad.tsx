import React from "react";
import { StyleSheet, useWindowDimensions, View } from "react-native";
import { CalcButton as CalcButtonType, Operation } from "../types/calculator";
import CalcButton from "./CalcButton";
import { SPACING } from "../constants/theme";

interface Props {
  layout: CalcButtonType[][];
  onDigit: (digit: string) => void;
  onOperation: (op: Operation) => void;
  onEquals: () => void;
  onClear: () => void;
  onDelete: () => void;
  onNegate: () => void;
}

export default function Keypad({
  layout,
  onDigit,
  onOperation,
  onEquals,
  onClear,
  onDelete,
  onNegate,
}: Props) {
  const { width } = useWindowDimensions();
  const columns = 4;
  const totalGap = SPACING.sm * (columns + 1);
  const buttonSize = Math.floor((width - totalGap) / columns);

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
    <View style={styles.container}>
      {layout.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {row.map((button, colIndex) => (
            <CalcButton
              key={`${rowIndex}-${colIndex}`}
              button={button}
              onPress={() => handlePress(button)}
              size={buttonSize}
            />
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: SPACING.sm,
    alignItems: "center",
  },
  row: {
    flexDirection: "row",
    gap: SPACING.sm,
    justifyContent: "center",
  },
});
