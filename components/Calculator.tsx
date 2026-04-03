import React from "react";
import { StyleSheet, View } from "react-native";
import { useCalculator } from "../hooks/useCalculator";
import { useHistory } from "../hooks/useHistory";
import { getButtonLayout } from "../constants/buttons";
import { SPACING, BASE_ACCENT } from "../constants/theme";
import Display from "./Display";
import BaseSelector from "./BaseSelector";
import Keypad from "./Keypad";

interface Props {
  onOpenHistory: () => void;
  historyHook: ReturnType<typeof useHistory>;
}

export default function Calculator({ onOpenHistory, historyHook }: Props) {
  const {
    state,
    inputDigit,
    inputOperation,
    calculate,
    clear,
    deleteDigit,
    negate,
    setBase,
  } = useCalculator();
  const { addEntry } = historyHook;

  const layout = getButtonLayout(state.base);
  const accentColor = BASE_ACCENT[state.base];

  const handleEquals = () => {
    const result = calculate();
    if (result) {
      addEntry(result.expression, result.result, state.base);
    }
  };

  return (
    <View style={styles.container}>
      <Display
        currentValue={state.currentValue}
        expression={state.expression}
        base={state.base}
      />
      <BaseSelector activeBase={state.base} onBaseChange={setBase} />
      <Keypad
        layout={layout}
        onDigit={inputDigit}
        onOperation={inputOperation}
        onEquals={handleEquals}
        onClear={clear}
        onDelete={deleteDigit}
        onNegate={negate}
        accentColor={accentColor}
        activeOperation={state.operation}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: SPACING.sm,
  },
});
