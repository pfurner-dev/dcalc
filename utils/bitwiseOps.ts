import { BitwiseOp } from "../types/calculator";

export function performBitwiseOp(
  a: number,
  b: number,
  op: BitwiseOp
): number {
  switch (op) {
    case "AND":
      return a & b;
    case "OR":
      return a | b;
    case "XOR":
      return a ^ b;
    case "NOT":
      return ~a;
    case "<<":
      return a << b;
    case ">>":
      return a >> b;
  }
}

export function isBitwiseOp(op: string): op is BitwiseOp {
  return ["AND", "OR", "XOR", "NOT", "<<", ">>"].includes(op);
}
