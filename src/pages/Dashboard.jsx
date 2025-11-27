import playByPlayData from '../data/play-by-play.json';
import TeamStats from '../components/TeamStats';
import PlayByPlay from '../components/PlayByPlay';
function Dashboard() {
  console.log(playByPlayData);
  console.log(playByPlayData.actions);

  return (
    <div>
      <TeamStats className="min-h-screen bg-slate-50 p-6" />
      <PlayByPlay />
    </div>
  );
}

export default Dashboard;
