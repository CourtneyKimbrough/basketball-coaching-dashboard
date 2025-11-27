import { useState } from 'react';
import playByPlayData from '../data/play-by-play.json';
import { formatClock } from '../utils/formatClock';
import { getTeamColors } from '../utils/getTeamColors';

export default function PlayByPlay() {
  const [quarter, setQuarter] = useState('ALL');

  // Filter data based on selected quarter
  const filteredPlays =
    quarter === 'ALL'
      ? playByPlayData.actions
      : playByPlayData.actions.filter((p) => p.period === quarter);

  return (
    <div className="p-4 rounded-xl shadow-sm border border-[var(--border)] bg-background">
      <h2 className="text-lg font-semibold mb-4">Play-by-Play</h2>

      <div className="flex gap-2 mb-4">
        {['ALL', 1, 2, 3, 4].map((q) => {
          const isActive = quarter === q;

          return (
            <button
              key={q}
              onClick={() => setQuarter(q)}
              className={`
          px-3 py-1.5 rounded-md text-sm font-medium border border-[var(--border)] transition
          ${
            isActive
              ? 'bg-[var(--foreground)] text-[var(--background)]'
              : 'bg-[var(--background)] text-[var(--foreground)]'
          }
        `}
            >
              {q === 'ALL' ? 'All' : `Q${q}`}
            </button>
          );
        })}
      </div>

      <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
        {filteredPlays.map((play) => {
          const colors = getTeamColors(play.teamTricode);

          return (
            <div
              key={play.actionNumber}
              className="flex items-start justify-between text-sm p-4 rounded-xl shadow-sm"
              style={{
                backgroundColor: colors.light,
                borderLeft: `6px solid ${colors.primary}`,
              }}
            >
              <div className="flex-1 px-2 space-y-1.5">
                <div className="text-muted">
                  <span className="font-medium text-foreground border shadow-sm border-[var(--border)] rounded-md">
                    Q{play.period} {formatClock(play.clock)}
                  </span>

                  {play.teamTricode && (
                    <span
                      className="ml-2 px-2 py-1 text-xs rounded-md text-white font-medium"
                      style={{ backgroundColor: colors.tag }}
                    >
                      {play.teamTricode}
                    </span>
                  )}
                </div>

                {play.playerName && (
                  <div className="font-regular text-foreground">
                    {play.playerName}
                  </div>
                )}

                <div className="text-foreground/80 font-light">
                  {play.description}
                </div>
              </div>

              <div className="text-foreground text-md text-right w-16">
                {play.scoreHome} - {play.scoreAway}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
