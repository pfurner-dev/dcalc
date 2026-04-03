import { Base, CalcButton } from "../types/calculator";

function digit(label: string): CalcButton {
  return { label, type: "digit", value: label };
}

function op(label: string, value: string): CalcButton {
  return { label, type: "operation", value };
}

function bitwise(label: string, value: string): CalcButton {
  return { label, type: "bitwise", value };
}

function utility(label: string, value: string, wide?: boolean): CalcButton {
  return { label, type: "utility", value, wide };
}

function equals(): CalcButton {
  return { label: "=", type: "equals", value: "=" };
}

export function getButtonLayout(base: Base): CalcButton[][] {
  const extraDigits: CalcButton[] =
    base === "HEX"
      ? [digit("A"), digit("B"), digit("C"), digit("D"), digit("E"), digit("F")]
      : [];

  const disabledHex: CalcButton[] =
    base !== "HEX"
      ? [
          { ...digit("A"), disabled: true },
          { ...digit("B"), disabled: true },
          { ...digit("C"), disabled: true },
          { ...digit("D"), disabled: true },
          { ...digit("E"), disabled: true },
          { ...digit("F"), disabled: true },
        ]
      : [];

  const hexRow1: CalcButton[] =
    base === "HEX"
      ? [digit("A"), digit("B"), digit("C")]
      : [
          { ...digit("A"), disabled: true },
          { ...digit("B"), disabled: true },
          { ...digit("C"), disabled: true },
        ];

  const hexRow2: CalcButton[] =
    base === "HEX"
      ? [digit("D"), digit("E"), digit("F")]
      : [
          { ...digit("D"), disabled: true },
          { ...digit("E"), disabled: true },
          { ...digit("F"), disabled: true },
        ];

  const isDigitAvailable = (d: string): boolean => {
    const num = parseInt(d, 10);
    switch (base) {
      case "BIN":
        return num <= 1;
      case "OCT":
        return num <= 7;
      default:
        return true;
    }
  };

  const d = (label: string): CalcButton => {
    const available = isDigitAvailable(label);
    return available ? digit(label) : { ...digit(label), disabled: true };
  };

  return [
    // Row 1: Bitwise operations
    [bitwise("AND", "AND"), bitwise("OR", "OR"), bitwise("XOR", "XOR"), bitwise("NOT", "NOT")],
    // Row 2: Shift + utility
    [bitwise("<<", "<<"), bitwise(">>", ">>"), utility("AC", "AC"), utility("DEL", "DEL")],
    // Row 3: Hex digits + divide
    [...hexRow1, op("\u00F7", "/")],
    // Row 4: Hex digits + multiply
    [...hexRow2, op("\u00D7", "*")],
    // Row 5: 7 8 9 -
    [d("7"), d("8"), d("9"), op("\u2212", "-")],
    // Row 6: 4 5 6 +
    [d("4"), d("5"), d("6"), op("+", "+")],
    // Row 7: 1 2 3 %
    [d("1"), d("2"), d("3"), op("%", "%")],
    // Row 8: +/- 0 = (wide)
    [utility("\u00B1", "+/-"), d("0"), equals()],
  ];
}
