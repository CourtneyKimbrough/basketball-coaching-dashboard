import { useState } from "react";
import playByPlayData from "../data/play-by-play.json";
import courthalf from "../assets/courthalf.svg";
import { getTeamColors } from "../utils/getTeamColors";

export default function ShotChart() {
  const COURT_W = 500;
  const COURT_H = 470;

  const SCALE = 0.92;
  const OFFSET = (1 - SCALE) / 2;
  const usableW = COURT_W * SCALE;
  const usableH = COURT_H * SCALE;
  const offsetX = COURT_W * OFFSET;
  const offsetY = COURT_H * OFFSET;

  const [hover, setHover] = useState(null);
  const [teamFilter, setTeamFilter] = useState("ALL"); 

  const shots = (playByPlayData.actions || [])
    .filter((p) => p.isFieldGoal === 1 && p.x != null && p.y != null)
    .filter((p) => teamFilter === "ALL" || p.teamTricode === teamFilter)
    .map((s) => {
      const team = getTeamColors(s.teamTricode);

      let normX, rotX, rotY;

      if (s.x < 50) {
        // Left side
        normX = s.x * 2;
        rotX = s.y;
        rotY = 100 - normX;
      } else {
        // Right Side
        const rightNorm = (s.x - 50) * 2;

        rotX = 100 - s.y; 
        rotY = rightNorm;
      }

      // Map to court
      const cx = offsetX + (rotX / 100) * usableW;
      const cy = offsetY + (rotY / 100) * usableH;

      return {
        ...s,
        cx,
        cy,
        team,
      };
    });

  return (
    <div className="w-full flex flex-col items-center mt-6">

      <div className="flex gap-3 mb-4">
        <button
          className={`px-3 py-1 rounded ${teamFilter === "ALL" ? "bg-neutral-800 text-white" : "bg-neutral-200"}`}
          onClick={() => setTeamFilter("ALL")}
        >
          All
        </button>

        <button
          className={`px-3 py-1 rounded ${teamFilter === "PHX" ? "bg-orange-500 text-white" : "bg-neutral-200"}`}
          onClick={() => setTeamFilter("PHX")}
        >
          PHX
        </button>

        <button
          className={`px-3 py-1 rounded ${teamFilter === "POR" ? "bg-red-500 text-white" : "bg-neutral-200"}`}
          onClick={() => setTeamFilter("POR")}
        >
          POR
        </button>
      </div>

      <div className="relative" style={{ width: COURT_W, height: COURT_H }}>
        {/* Court */}
        <img
          src={courthalf}
          alt="court"
          className="absolute top-0 left-0 w-full h-full"
          style={{
            transform: "rotate(180deg)",
            transformOrigin: "center center",
            backgroundColor: "#e5e5e5",
          }}
        />

        {/* Shot markers */}
        {shots.map((shot, i) => (
          <div
            key={i}
            onMouseEnter={() => setHover(shot)}
            onMouseLeave={() => setHover(null)}
            style={{
              position: "absolute",
              width: 14,
              height: 14,
              fontSize: "12px",
              fontWeight: "bold",
              color:
                shot.shotResult === "Made"
                  ? shot.team.made
                  : shot.team.missed,
              left: shot.cx - 7,
              top: shot.cy - 7,
              pointerEvents: "auto",
            }}
          >
            {shot.shotResult === "Made" ? "O" : "X"}
          </div>
        ))}

        {/* Tooltip */}
        {hover && (
          <div
            style={{
              position: "absolute",
              left: hover.cx + 10,
              top: hover.cy + 10,
              background: "white",
              padding: "8px",
              borderRadius: "8px",
              fontSize: "12px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
              zIndex: 20,
            }}
          >
            <b>{hover.playerName}</b>
            <br />
            {hover.shotResult}
            <br />
            Q{hover.period}
          </div>
        )}
      </div>
    </div>
  );
}
