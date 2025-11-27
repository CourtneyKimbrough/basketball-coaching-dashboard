export function getTeams(actions) {
  let home = null;
  let away = null;

  for (const play of actions) {
    if (!play.teamTricode) continue;

    if (play.location === "h" && !home) {
      home = play.teamTricode;
    }
    if (play.location === "v" && !away) {
      away = play.teamTricode;
    }

    if (home && away) break;
  }

  return { home: home || "HOME", away: away || "AWAY" };
}
