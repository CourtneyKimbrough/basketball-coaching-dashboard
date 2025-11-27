import playByPlayData from '../data/play-by-play.json';
import TeamStats from '../components/TeamStats';
import PlayByPlay from '../components/PlayByPlay';
import PlayerFilter from '../components/PlayerFilter';
import ShotChart from '../components/ShotChart';
import { getTeams } from '../utils/getTeams'
import { getGameDate } from '../utils/getGameDate'
import GameAnalysisView from '../components/GameAnalysisView'
function Dashboard() {
  const {home, away} = getTeams(playByPlayData.actions)
  const gameDate = getGameDate(playByPlayData.actions)

  return (
    <div className="min-h-screen bg-[var(--app-bg)] p-6 w-full">
      <div className="max-w-6xl mx-auto w-full space-y-6">
        <h1 className="text-center text-foreground text-4xl">NBA Coach Dashboard</h1>
        <h2 className="text-center text-muted text-md">{home} vs {away} • {gameDate} </h2>
        <TeamStats />
        {/* <PlayByPlay /> */}
        <GameAnalysisView />
        
      </div>
    </div>
  );
}

export default Dashboard;
