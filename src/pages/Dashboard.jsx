import playByPlayData from "../data/play-by-play.json";
import TeamStats from "../components/TeamStats"
function Dashboard() {
    console.log(playByPlayData);
    console.log(playByPlayData.actions);

    return (
        <div>
            <TeamStats />
        </div>
    )
}

export default Dashboard;