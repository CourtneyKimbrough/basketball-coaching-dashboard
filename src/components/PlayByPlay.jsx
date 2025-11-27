import playByPlayData from '../data/play-by-play.json';
import { formatClock } from '../utils/formatClock';
import { getTeamColors } from '../utils/getTeamColors';

export default function PlayByPlay() {
  return (
    <div className="p-4 rounded-xl shadow-sm border border-border bg-background">
      <h2 className="text-lg font-semibold mb-4">Play-by-Play</h2>

      <div className="space-y-4">
        {playByPlayData.actions.map((play) => {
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
              {/* Left column */}
              <div className="flex-1 px-2 space-y-1.5">
                <div className="text-muted">
                  <span className="font-medium text-foreground border shadow-sm border-border rounded-md " >
                    Q{play.period} {formatClock(play.clock)}
                  </span>
                  {play.teamTricode && (
                    <span
                      className="ml-2 px-2 py-1 text-xs rounded-md text-white font-medium"
                      style={{
                        backgroundColor: colors.tag,
                      }}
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

                <div className="text-foreground/80 font-light">{play.description}</div>
              </div>

              {/* Right column */}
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
