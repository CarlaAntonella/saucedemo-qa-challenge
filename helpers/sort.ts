export function isAscending(values: number[]): boolean {
  return values.every((value, index, array) => index === 0 || array[index - 1] <= value);
}
