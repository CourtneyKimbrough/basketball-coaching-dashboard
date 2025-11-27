import playByPlayData from '../data/play-by-play.json';
import { formatClock } from '../utils/formatClock';

export default function PlayByPlay() {
  return (
    <div className="p-4 bg-white rounded-xl shadow-sm border border-slate-200">
      <h2 className="text-lg font-semibold mb-4">Play-by-Play</h2>

      <div className="space-y-4">
        {playByPlayData.actions.map((play) => (
          <div
            key={play.actionNumber}
            className="flex items-start justify-between text-sm py-2 border-b border-slate-100"
          >
            {/* Left column */}
            <div className="w-10 h-10 flex items-center justify-center">
              {/* placeholder box */}
              <div className="w-8 h-8 bg-slate-200 rounded" />
            </div>

            {/* Middle column */}
            <div className="flex-1 px-4">
              <div className="text-slate-500">
                <span className="font-medium">
                  Q{play.period} {formatClock(play.clock)}
                </span>
                {play.teamTricode && (
                  <span className="ml-2 text-xs uppercase tracking-wide text-slate-400">
                    {play.teamTricode}
                  </span>
                )}
              </div>

              {play.playerName && (
                <div className="font-medium text-slate-900">
                  {play.playerName}
                </div>
              )}

              <div className="text-slate-700">{play.description}</div>
            </div>

            {/* Right column */}
            <div className="text-slate-600 font-semibold w-16 text-right">
              {play.scoreHome} - {play.scoreAway}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
