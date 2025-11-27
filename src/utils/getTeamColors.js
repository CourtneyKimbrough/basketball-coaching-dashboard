import { TEAM_COLORS } from "./teamColors";

export function getTeamColors(teamTricode) {
  return TEAM_COLORS[teamTricode] || TEAM_COLORS.DEFAULT;
}
