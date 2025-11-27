export function getGameDate(actions) {
  const first = actions.find(a => a.timeActual);

  if (!first) return "";

  const date = new Date(first.timeActual);

  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}