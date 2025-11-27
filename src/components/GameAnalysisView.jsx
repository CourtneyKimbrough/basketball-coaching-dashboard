import { useState } from 'react';
import PlayByPlay from '../components/PlayByPlay';
import ShotChart from '../components/ShotChart';

export default function GameAnalysisView() {
  const [view, setView] = useState('shots');

  return (
    <div className="bg-[var(--card)] rounded-xl shadow-sm p-6 max-w-5xl mx-auto border-[var(--border)]">
      <div className="flex justify-center mb-6">
        <div className="inline-flex bg-[var(--muted)] p-1 rounded-lg">
          <button
            onClick={() => setView('shots')}
            className={`
        px-4 py-2 rounded-md text-sm font-medium transition-all
        ${
          view === 'shots'
            ? 'bg-[var(--background)] text-[var(--foreground)] shadow-sm'
            : 'text-[var(--muted-foreground)]'
        }
      `}
          >
            Shot Chart
          </button>

          <button
            onClick={() => setView('pbp')}
            className={`
        px-4 py-2 rounded-md text-sm font-medium transition-all
        ${
          view === 'pbp'
            ? 'bg-[var(--background)] text-[var(--foreground)] shadow-sm'
            : 'text-[var(--muted-foreground)]'
        }
      `}
          >
            Play-By-Play
          </button>
        </div>
      </div>

      {view === 'shots' ? <ShotChart /> : <PlayByPlay />}
    </div>
  );
}
