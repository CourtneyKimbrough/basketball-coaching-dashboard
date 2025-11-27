export function formatClock(clockString) {
  if (!clockString) return '';

  const match = clockString.match(/PT(\d+)M(\d+)\./);

  if (!match) return clockString;

//   Covert minutes to an int to get rid of leading zeros
  const minutes = parseInt(match[1], 10);
//   Make sure each seconds value is at least 2 digits
  const seconds = match[2].padStart(2, '0');

  return `${minutes}:${seconds}`;
}