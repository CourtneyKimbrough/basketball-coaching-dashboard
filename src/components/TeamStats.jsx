function TeamStats() {
  const homeTeamName = "Home";

  return (
    <div className="team-stats-card">
      x<h2>Team Stats</h2>
      <div className="team-row">
        <div>
          <div>Team Name 1</div>
          <div className="big-score">SCORE</div>
        </div>
        <div>
          <div>Team Name 2</div>
          <div className="big-score">SCORE</div>
        </div>
      </div>
    </div>
  );
}

export default TeamStats;
