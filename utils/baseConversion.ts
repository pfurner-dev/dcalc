import { Base, BASE_RADIX } from "../types/calculator";

export function parseValue(value: string, base: Base): number {
  if (value === "" || value === "0") return 0;
  const negative = value.startsWith("-");
  const clean = negative ? value.slice(1) : value;
  const num = parseInt(clean, BASE_RADIX[base]);
  return negative ? -num : num;
}

export function formatValue(num: number, base: Base): string {
  if (num === 0) return "0";
  const negative = num < 0;
  const abs = Math.abs(num);
  const str = abs.toString(BASE_RADIX[base]).toUpperCase();
  return negative ? `-${str}` : str;
}

export function convertBase(value: string, fromBase: Base, toBase: Base): string {
  const num = parseValue(value, fromBase);
  return formatValue(num, toBase);
}

export function getAllBaseValues(
  value: string,
  currentBase: Base
): Record<Base, string> {
  const num = parseValue(value, currentBase);
  return {
    DEC: formatValue(num, "DEC"),
    HEX: formatValue(num, "HEX"),
    OCT: formatValue(num, "OCT"),
    BIN: formatValue(num, "BIN"),
  };
}
