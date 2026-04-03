export type Base = "DEC" | "HEX" | "OCT" | "BIN";

export type ArithmeticOp = "+" | "-" | "*" | "/" | "%";
export type BitwiseOp = "AND" | "OR" | "XOR" | "NOT" | "<<" | ">>";
export type Operation = ArithmeticOp | BitwiseOp;

export type ButtonType = "digit" | "operation" | "bitwise" | "utility" | "equals" | "base";

export interface CalcButton {
  label: string;
  type: ButtonType;
  value: string;
  wide?: boolean;
  disabled?: boolean;
}

export interface CalculatorState {
  currentValue: string;
  previousValue: string;
  operation: Operation | null;
  base: Base;
  waitingForOperand: boolean;
  expression: string;
}

export interface HistoryEntry {
  id: string;
  expression: string;
  result: string;
  resultNumeric: number;
  base: Base;
  timestamp: number;
}

export const BASE_RADIX: Record<Base, number> = {
  DEC: 10,
  HEX: 16,
  OCT: 8,
  BIN: 2,
};

export const VALID_DIGITS: Record<Base, string[]> = {
  DEC: ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"],
  HEX: [
    "0", "1", "2", "3", "4", "5", "6", "7",
    "8", "9", "A", "B", "C", "D", "E", "F",
  ],
  OCT: ["0", "1", "2", "3", "4", "5", "6", "7"],
  BIN: ["0", "1"],
};
