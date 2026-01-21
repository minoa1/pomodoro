import { MODES } from '../hooks/useTimer';

const MODE_LABELS = {
  [MODES.WORK]: 'Pomodoro',
  [MODES.SHORT_BREAK]: 'Short Break',
  [MODES.LONG_BREAK]: 'Long Break',
};

export function ModeSelector({ currentMode, onModeChange, isRunning }) {
  return (
    <div className="flex justify-center gap-2 mb-8">
      {Object.entries(MODE_LABELS).map(([mode, label]) => (
        <button
          key={mode}
          onClick={() => !isRunning && onModeChange(mode)}
          disabled={isRunning}
          className={`px-4 py-2 rounded-lg font-medium transition-all ${
            currentMode === mode
              ? 'bg-white/20 scale-105'
              : 'hover:bg-white/10 opacity-70'
          } ${isRunning && currentMode !== mode ? 'cursor-not-allowed' : 'cursor-pointer'}`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
