import { useState, useEffect, useCallback } from 'react';
import { Timer } from './components/Timer';
import { Controls } from './components/Controls';
import { ModeSelector } from './components/ModeSelector';
import { PomodoroCounter } from './components/PomodoroCounter';
import { Settings } from './components/Settings';
import { useTimer, MODES } from './hooks/useTimer';
import { useSettings } from './hooks/useSettings';
import { useNotification } from './hooks/useNotification';

const MODE_COLORS = {
  [MODES.WORK]: 'bg-work',
  [MODES.SHORT_BREAK]: 'bg-shortBreak',
  [MODES.LONG_BREAK]: 'bg-longBreak',
};

const MODE_MESSAGES = {
  [MODES.WORK]: { title: 'Time to work!', body: 'Stay focused for 25 minutes.' },
  [MODES.SHORT_BREAK]: { title: 'Break time!', body: 'Take a 5 minute break.' },
  [MODES.LONG_BREAK]: { title: 'Long break!', body: 'Take a 15 minute break. You earned it!' },
};

function App() {
  const [showSettings, setShowSettings] = useState(false);
  const { settings, updateSettings } = useSettings();
  const { showNotification, requestPermission } = useNotification(settings);

  const handleTimerComplete = useCallback((fromMode, toMode) => {
    const message = MODE_MESSAGES[toMode];
    showNotification(message.title, message.body);
  }, [showNotification]);

  const timer = useTimer(settings, handleTimerComplete);

  // Request notification permission on first interaction
  useEffect(() => {
    const handleFirstInteraction = () => {
      requestPermission();
      document.removeEventListener('click', handleFirstInteraction);
    };
    document.addEventListener('click', handleFirstInteraction);
    return () => document.removeEventListener('click', handleFirstInteraction);
  }, [requestPermission]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (showSettings) return;

      switch (e.code) {
        case 'Space':
          e.preventDefault();
          timer.toggle();
          break;
        case 'KeyR':
          timer.reset();
          break;
        case 'KeyS':
          setShowSettings(true);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [timer, showSettings]);

  // Update document title with timer
  useEffect(() => {
    const mins = Math.floor(timer.timeLeft / 60);
    const secs = timer.timeLeft % 60;
    const timeStr = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    document.title = `${timeStr} - Pomodoro Timer`;
  }, [timer.timeLeft]);

  return (
    <div className={`min-h-screen ${MODE_COLORS[timer.mode]} transition-colors duration-500`}>
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        {/* Header */}
        <header className="flex justify-between items-center mb-12 text-white">
          <h1 className="text-2xl font-bold">Pomodoro</h1>
          <button
            onClick={() => setShowSettings(true)}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            title="Settings (S)"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </button>
        </header>

        {/* Main Timer Area */}
        <main className="bg-white/10 rounded-3xl p-8 md:p-12 text-white">
          <ModeSelector
            currentMode={timer.mode}
            onModeChange={timer.switchMode}
            isRunning={timer.isRunning}
          />

          <Timer timeLeft={timer.timeLeft} mode={timer.mode} />

          <Controls
            isRunning={timer.isRunning}
            onToggle={timer.toggle}
            onReset={timer.reset}
          />

          <PomodoroCounter
            count={timer.completedPomodoros}
            total={settings.pomodorosUntilLongBreak}
          />
        </main>

        {/* Keyboard shortcuts hint */}
        <footer className="mt-8 text-center text-white/50 text-sm">
          <p>Space: Start/Pause | R: Reset | S: Settings</p>
        </footer>
      </div>

      {/* Settings Modal */}
      {showSettings && (
        <Settings
          settings={settings}
          onUpdate={updateSettings}
          onClose={() => setShowSettings(false)}
        />
      )}
    </div>
  );
}

export default App;
