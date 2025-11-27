export function formatPercent(value, digits = 1) {
  return (value * 100).toFixed(digits) + '%';
}
