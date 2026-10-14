/**
 * Small, independently authored Java .properties reader for OSCAR eForm
 * packages. It handles the escaping and continuation rules used by OSCAR's
 * EFormExportZip without depending on OSCAR/CARLOS GPL source.
 */
export function parseJavaProperties(source: string): Record<string, string> {
  const logicalLines: string[] = [];
  let current = "";

  for (const physicalLine of source.replace(/\r\n?/g, "\n").split("\n")) {
    current += current ? physicalLine.replace(/^\s+/, "") : physicalLine;
    let slashCount = 0;
    for (let index = current.length - 1; index >= 0 && current[index] === "\\"; index -= 1) {
      slashCount += 1;
    }
    if (slashCount % 2 === 1) {
      current = current.slice(0, -1);
      continue;
    }
    logicalLines.push(current);
    current = "";
  }
  if (current) logicalLines.push(current);

  const result: Record<string, string> = {};
  for (const line of logicalLines) {
    const trimmedStart = line.replace(/^\s+/, "");
    if (!trimmedStart || trimmedStart.startsWith("#") || trimmedStart.startsWith("!")) continue;

    let separator = -1;
    let escaped = false;
    for (let index = 0; index < trimmedStart.length; index += 1) {
      const character = trimmedStart[index];
      if (!escaped && (character === "=" || character === ":" || /\s/.test(character))) {
        separator = index;
        break;
      }
      escaped = !escaped && character === "\\";
      if (character !== "\\") escaped = false;
    }

    const rawKey = separator < 0 ? trimmedStart : trimmedStart.slice(0, separator);
    let rawValue = separator < 0 ? "" : trimmedStart.slice(separator);
    rawValue = rawValue.replace(/^\s*[=:]?\s*/, "");
    result[unescapeProperty(rawKey)] = unescapeProperty(rawValue);
  }
  return result;
}

function unescapeProperty(value: string): string {
  return value.replace(/\\(u[0-9a-fA-F]{4}|.)/g, (_match, escaped: string) => {
    if (escaped.startsWith("u")) return String.fromCharCode(Number.parseInt(escaped.slice(1), 16));
    switch (escaped) {
      case "t": return "\t";
      case "n": return "\n";
      case "r": return "\r";
      case "f": return "\f";
      default: return escaped;
    }
  });
}
