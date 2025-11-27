import playByPlayData from '../data/play-by-play.json';
import { getFinalScore, buildTeamTotals } from '../utils/stats';
import { formatPercent } from '../utils/formatPercent';
import StatRow from './StatRow';

function TeamStats() {
  const homeTeamName = 'Home';
  const awayTeamName = 'Away';
  const { scoreHome, scoreAway } = getFinalScore(playByPlayData.actions);
  const result = buildTeamTotals(playByPlayData.actions);

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200 max-w-5xl mx-auto mb-6">
      <h2 className="text-lg font-semibold text-slate-900 mb-4">Team Stats</h2>
      <div className="team-row">
        <div>
          <div className="text-sm text-slate-500 uppercase tracking-wide">
            { homeTeamName }
          </div>
          <div className="text-4xl font-bold text-slate-900">{ scoreHome }</div>
        </div>

        <div className="text-xs text-slate-400 uppercase tracking-wide">
          Final
        </div>

        <div>
          <div className="text-sm text-slate-500 uppercase tracking-wide">
            { awayTeamName }
          </div>
          <div className="text-4xl font-bold text-slate-900">{ scoreAway }</div>
        </div>
      </div>

      <StatRow
        left={`${result.home.fgm} / ${result.home.fga} (${formatPercent(
          result.home.fgPct,
        )})`}
        label="FG"
        right={`${result.away.fgm} / ${result.away.fga} (${formatPercent(
          result.away.fgPct,
        )})`}
      />

      <StatRow
        left={`${result.home.tpm} / ${result.home.tpa} (${formatPercent(
          result.home.tpPct,
        )})`}
        label="3PT"
        right={`${result.away.tpm} / ${result.away.tpa} (${formatPercent(
          result.away.tpPct,
        )})`}
      />

      <StatRow
        left={`${result.home.ftm} / ${result.home.fta} (${formatPercent(
          result.home.ftPct,
        )})`}
        label="FT"
        right={`${result.away.ftm} / ${result.away.fta} (${formatPercent(
          result.away.ftPct,
        )})`}
      />

      <StatRow left={result.home.reb} label="REB" right={result.away.reb} />

      <StatRow left={result.home.ast} label="AST" right={result.away.ast} />

      <StatRow left={result.home.to} label="TO" right={result.away.to} />

      <StatRow left={result.home.stl} label="STL" right={result.away.stl} />

      <StatRow left={result.home.blk} label="BLK" right={result.away.blk} />
    </div>
  );
}

export default TeamStats;
