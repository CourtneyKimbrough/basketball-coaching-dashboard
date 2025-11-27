import playByPlayData from '../data/play-by-play.json';
import { formatClock } from '../utils/formatClock';

export default function ShotChart() {
  const actions = playByPlayData.actions || [];
  const rawShots = actions.filter((play) => {
    return play.isFieldGoal == 1 && play.x != null && play.y != null;
  });

  const shots = rawShots.map((play) => ({
    id: play.actionNumber,
    x: play.x,
    y: play.y,
    team: play.teamTricode,
    made: play.shotResult === 'Made',
    player: play.playerName,
    period: play.period,
  }));

  return (
    <div className="relative w-full aspect-[94/50] bg-orange-50 rounded-xl border border-orange-300 mx-auto overflow-hidden">
      {/* Half court line */}
      <div className="absolute top-0 bottom-0 left-1/2 w-[2px] bg-orange-300" />

      {/* Center circle */}
      <div
        className="absolute border-2 border-orange-300 rounded-full"
        style={{
          top: '50%',
          left: '50%',
          width: '14%',
          height: '28%',
          transform: 'translate(-50%, -50%)',
        }}
      />

      {/* Left 3-point arc */}
      <div
        className="absolute border-2 border-orange-400 rounded-l-full border-r-0"
        style={{
          top: '5%',
          left: '0%',
          width: '45%',
          height: '90%',
        }}
      />

      {/* Right 3-point arc */}
      <div
        className="absolute border-2 border-orange-400 rounded-r-full border-l-0"
        style={{
          top: '5%',
          right: '0%',
          width: '45%',
          height: '90%',
        }}
      />

      {/* Left paint / key */}
      <div
        className="absolute border-2 border-orange-400 bg-orange-200/30"
        style={{
          top: '30%',
          left: '0%',
          width: '15%',
          height: '40%',
        }}
      />

      {/* Right paint / key */}
      <div
        className="absolute border-2 border-orange-400 bg-orange-200/30"
        style={{
          top: '30%',
          right: '0%',
          width: '15%',
          height: '40%',
        }}
      />

      {/* Left hoop */}
      <div
        className="absolute bg-orange-500 rounded-full"
        style={{
          top: '50%',
          left: '1.5%',
          width: '3%',
          height: '3%',
          transform: 'translate(-50%, -50%)',
        }}
      />

      {/* Right hoop */}
      <div
        className="absolute bg-orange-500 rounded-full"
        style={{
          top: '50%',
          right: '1.5%',
          width: '3%',
          height: '3%',
          transform: 'translate(50%, -50%)',
        }}
      />

      {/* Shot dots */}
      {shots.map((shot) => {
        const left = `${shot.x}%`;
        {/* 0 is the bottom of the court in the data but top of the box in CSS */}
        const top = `${100 - shot.y}%`;

        const dotColor = shot.made ? 'bg-emerald-500' : 'bg-rose-500';

        return (
          <div
            key={shot.id}
            className={`absolute w-2 h-2 rounded-full border border-white ${dotColor}`}
            style={{
              left,
              top,
              transform: 'translate(-50%, -50%)',
            }}
            title={`${shot.player || 'Unknown'} • ${
              shot.made ? 'Made' : 'Missed'
            } • Q${shot.period}`}
          />
        );
      })}
    </div>
  );
}
