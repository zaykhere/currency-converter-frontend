export function round(
  value: number,
  decimals = 6
) {
  return Number(
    value.toFixed(decimals)
  );
}