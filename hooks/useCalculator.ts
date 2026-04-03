import { useCallback, useState } from "react";
import {
  Base,
  CalculatorState,
  Operation,
  VALID_DIGITS,
} from "../types/calculator";
import { parseValue, formatValue, convertBase } from "../utils/baseConversion";
import { performBitwiseOp, isBitwiseOp } from "../utils/bitwiseOps";

const INITIAL_STATE: CalculatorState = {
  currentValue: "0",
  previousValue: "",
  operation: null,
  base: "DEC",
  waitingForOperand: false,
  expression: "",
};

export interface UseCalculatorReturn {
  state: CalculatorState;
  inputDigit: (digit: string) => void;
  inputOperation: (op: Operation) => void;
  calculate: () => { expression: string; result: string } | null;
  clear: () => void;
  deleteDigit: () => void;
  negate: () => void;
  setBase: (base: Base) => void;
}

export function useCalculator(): UseCalculatorReturn {
  const [state, setState] = useState<CalculatorState>(INITIAL_STATE);

  const inputDigit = useCallback((digit: string) => {
    setState((prev) => {
      if (!VALID_DIGITS[prev.base].includes(digit.toUpperCase())) return prev;

      if (prev.waitingForOperand) {
        return {
          ...prev,
          currentValue: digit.toUpperCase(),
          waitingForOperand: false,
        };
      }

      const newValue =
        prev.currentValue === "0"
          ? digit.toUpperCase()
          : prev.currentValue + digit.toUpperCase();

      return { ...prev, currentValue: newValue };
    });
  }, []);

  const performCalculation = useCallback(
    (a: number, b: number, op: Operation): number => {
      if (isBitwiseOp(op)) {
        return performBitwiseOp(a, b, op);
      }
      switch (op) {
        case "+":
          return a + b;
        case "-":
          return a - b;
        case "*":
          return a * b;
        case "/":
          return b === 0 ? 0 : Math.trunc(a / b);
        case "%":
          return b === 0 ? 0 : a % b;
      }
    },
    []
  );

  const inputOperation = useCallback(
    (op: Operation) => {
      setState((prev) => {
        if (op === "NOT") {
          const num = parseValue(prev.currentValue, prev.base);
          const result = performBitwiseOp(num, 0, "NOT");
          return {
            ...prev,
            currentValue: formatValue(result, prev.base),
            expression: `NOT(${prev.currentValue})`,
          };
        }

        if (prev.operation && !prev.waitingForOperand) {
          const prevNum = parseValue(prev.previousValue, prev.base);
          const currNum = parseValue(prev.currentValue, prev.base);
          const result = performCalculation(prevNum, currNum, prev.operation);
          const resultStr = formatValue(result, prev.base);

          return {
            ...prev,
            currentValue: resultStr,
            previousValue: resultStr,
            operation: op,
            waitingForOperand: true,
            expression: `${resultStr} ${op}`,
          };
        }

        return {
          ...prev,
          previousValue: prev.currentValue,
          operation: op,
          waitingForOperand: true,
          expression: `${prev.currentValue} ${op}`,
        };
      });
    },
    [performCalculation]
  );

  const calculate = useCallback((): {
    expression: string;
    result: string;
  } | null => {
    let entry: { expression: string; result: string } | null = null;

    setState((prev) => {
      if (!prev.operation || !prev.previousValue) return prev;

      const prevNum = parseValue(prev.previousValue, prev.base);
      const currNum = parseValue(prev.currentValue, prev.base);
      const result = performCalculation(prevNum, currNum, prev.operation);
      const resultStr = formatValue(result, prev.base);

      const expression = `${prev.previousValue} ${prev.operation} ${prev.currentValue}`;

      entry = { expression, result: resultStr };

      return {
        ...prev,
        currentValue: resultStr,
        previousValue: "",
        operation: null,
        waitingForOperand: true,
        expression: "",
      };
    });

    return entry;
  }, [performCalculation]);

  const clear = useCallback(() => {
    setState((prev) => ({ ...INITIAL_STATE, base: prev.base }));
  }, []);

  const deleteDigit = useCallback(() => {
    setState((prev) => {
      if (prev.waitingForOperand) return prev;
      const newValue =
        prev.currentValue.length <= 1
          ? "0"
          : prev.currentValue.slice(0, -1);
      return { ...prev, currentValue: newValue };
    });
  }, []);

  const negate = useCallback(() => {
    setState((prev) => {
      if (prev.currentValue === "0") return prev;
      const newValue = prev.currentValue.startsWith("-")
        ? prev.currentValue.slice(1)
        : `-${prev.currentValue}`;
      return { ...prev, currentValue: newValue };
    });
  }, []);

  const setBase = useCallback((newBase: Base) => {
    setState((prev) => {
      if (prev.base === newBase) return prev;
      const converted = convertBase(prev.currentValue, prev.base, newBase);
      const convertedPrev = prev.previousValue
        ? convertBase(prev.previousValue, prev.base, newBase)
        : "";
      return {
        ...prev,
        base: newBase,
        currentValue: converted,
        previousValue: convertedPrev,
      };
    });
  }, []);

  return {
    state,
    inputDigit,
    inputOperation,
    calculate,
    clear,
    deleteDigit,
    negate,
    setBase,
  };
}
