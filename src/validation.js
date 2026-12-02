// Search is plain Unicode text, not code. Preserve legitimate punctuation.
export function isValidSearch(value) {
  return typeof value === "string" &&
    value.trim().length > 0 && Array.from(value).length <= 80;
}
