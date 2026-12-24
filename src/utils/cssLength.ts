/** A size prop as CSS: a number is px, a string is used as is. */
export function toCssLength(value: number | string): string {
  return typeof value === "number" ? `${value}px` : value;
}
