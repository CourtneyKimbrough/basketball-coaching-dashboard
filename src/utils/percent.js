export function percent(made, attempts) {
  if (!attempts || attempts === 0) return 0;
  return made / attempts;
}
