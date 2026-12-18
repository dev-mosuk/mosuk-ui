const DEFAULT_MAX = 80_000;

export function truncateText(
  text: string,
  maxChars = DEFAULT_MAX,
): { text: string; truncated: boolean } {
  if (text.length <= maxChars) {
    return { text, truncated: false };
  }

  return {
    text:
      text.slice(0, maxChars) +
      `\n\n/* … truncated ${text.length - maxChars} chars … */\n`,
    truncated: true,
  };
}
