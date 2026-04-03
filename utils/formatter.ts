import { Base } from "../types/calculator";

export function formatWithSeparators(value: string, base: Base): string {
  if (value === "0" || value === "") return "0";

  const negative = value.startsWith("-");
  const clean = negative ? value.slice(1) : value;

  let grouped: string;
  switch (base) {
    case "BIN":
    case "HEX":
    case "OCT":
      grouped = groupFromRight(clean, 4, " ");
      break;
    case "DEC":
      grouped = groupFromRight(clean, 3, ",");
      break;
  }

  return negative ? `-${grouped}` : grouped;
}

function groupFromRight(str: string, size: number, sep: string): string {
  const parts: string[] = [];
  let i = str.length;
  while (i > 0) {
    const start = Math.max(0, i - size);
    parts.unshift(str.slice(start, i));
    i = start;
  }
  return parts.join(sep);
}

export function getBasePrefix(base: Base): string {
  switch (base) {
    case "HEX":
      return "0x";
    case "OCT":
      return "0o";
    case "BIN":
      return "0b";
    case "DEC":
      return "";
  }
}
