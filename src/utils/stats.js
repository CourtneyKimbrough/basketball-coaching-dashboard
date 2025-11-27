import { percent } from './percent';
export function getFinalScore(actions) {
  for (let i = actions.length - 1; i >= 0; i--) {
    const play = actions[i];
    if (play.scoreHome !== null && play.scoreAway !== null) {
      return {
        scoreHome: Number(play.scoreHome),
        scoreAway: Number(play.scoreAway),
      };
    }
  }

  return {
    scoreHome: 0,
    scoreAway: 0,
  };
}

export function buildTeamTotals(actions) {
  const result = {
    home: {
      fgm: 0,
      fga: 0,
      fgPct: 0,
      tpm: 0,
      tpa: 0,
      tpPct: 0,
      ftm: 0,
      fta: 0,
      ftPct: 0,
      oreb: 0,
      dreb: 0,
      reb: 0,
      ast: 0,
      to: 0,
      stl: 0,
      blk: 0,
    },
    away: {
      fgm: 0,
      fga: 0,
      fgPct: 0,
      tpm: 0,
      tpa: 0,
      tpPct: 0,
      ftm: 0,
      fta: 0,
      ftPct: 0,
      oreb: 0,
      dreb: 0,
      reb: 0,
      ast: 0,
      to: 0,
      stl: 0,
      blk: 0,
    },
  };

  for (const play of actions) {
    if (play.isFieldGoal !== 1) continue;

    const side = play.location === 'h' ? 'home' : 'away';

    // FG
    result[side].fga++;
    if (play.shotResult === 'Made') {
      result[side].fgm++;
    }

    // 3PT
    if (play.actionType === '3pt') {
      result[side].tpa++;
      if (play.shotResult === 'Made') result[side].tpm++;
    }

    // Free Throws
    if (play.actionType === 'freethrow') {
      result[side].fta++;
      if (play.shotResult === 'Made') result[side].ftm++;
    }

    // Rebounds
    if (play.actionType === 'rebound') {
      if (play.subType === 'offensive') result[side].oreb++;
      if (play.subType === 'defensive') result[side].dreb++;
    }

    // Assists
    if (play.assistPersonId && play.assistPersonId !== 0) {
      result[side].ast++;
    }

    // Turnovers
    if (play.actionType === 'turnover') {
      result[side].to++;
    }

    // Steals
    if (play.actionType === 'steal' || play.stealPersonId) {
      result[side].stl++;
    }

    // Blocks
    if (play.actionType === 'block') {
      result[side].blk++;
    }
  }

  // Percentages
  result.home.fgPct = percent(result.home.fgm, result.home.fga);
  result.away.fgPct = percent(result.away.fgm, result.away.fga);

  result.home.tpPct = percent(result.home.tpm, result.home.tpa);
  result.away.tpPct = percent(result.away.tpm, result.away.tpa);

  result.home.ftPct = percent(result.home.ftm, result.home.fta);
  result.away.ftPct = percent(result.away.ftm, result.away.fta);

  // Total rebounds
  result.home.reb = result.home.oreb + result.home.dreb;
  result.away.reb = result.away.oreb + result.away.dreb;

  return result;
}
