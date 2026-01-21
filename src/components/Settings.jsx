import { useState } from 'react';

export function Settings({ settings, onUpdate, onClose }) {
  const [localSettings, setLocalSettings] = useState(settings);

  const handleChange = (key, value) => {
    setLocalSettings((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    onUpdate(localSettings);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto text-gray-800">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Settings</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="space-y-6">
          <section>
            <h3 className="text-lg font-semibold mb-3 text-gray-600">Time (minutes)</h3>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm text-gray-500 mb-1">Pomodoro</label>
                <input
                  type="number"
                  min="1"
                  max="60"
                  value={localSettings.workDuration}
                  onChange={(e) => handleChange('workDuration', parseInt(e.target.value) || 1)}
                  className="w-full p-2 bg-gray-100 rounded-lg text-center font-medium"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-500 mb-1">Short Break</label>
                <input
                  type="number"
                  min="1"
                  max="30"
                  value={localSettings.shortBreakDuration}
                  onChange={(e) => handleChange('shortBreakDuration', parseInt(e.target.value) || 1)}
                  className="w-full p-2 bg-gray-100 rounded-lg text-center font-medium"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-500 mb-1">Long Break</label>
                <input
                  type="number"
                  min="1"
                  max="60"
                  value={localSettings.longBreakDuration}
                  onChange={(e) => handleChange('longBreakDuration', parseInt(e.target.value) || 1)}
                  className="w-full p-2 bg-gray-100 rounded-lg text-center font-medium"
                />
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-3 text-gray-600">Auto Start</h3>
            <div className="space-y-3">
              <label className="flex items-center justify-between cursor-pointer">
                <span>Auto start Breaks</span>
                <input
                  type="checkbox"
                  checked={localSettings.autoStartBreaks}
                  onChange={(e) => handleChange('autoStartBreaks', e.target.checked)}
                  className="w-5 h-5 accent-work"
                />
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <span>Auto start Pomodoros</span>
                <input
                  type="checkbox"
                  checked={localSettings.autoStartPomodoros}
                  onChange={(e) => handleChange('autoStartPomodoros', e.target.checked)}
                  className="w-5 h-5 accent-work"
                />
              </label>
            </div>
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-3 text-gray-600">Long Break Interval</h3>
            <input
              type="number"
              min="2"
              max="10"
              value={localSettings.pomodorosUntilLongBreak}
              onChange={(e) => handleChange('pomodorosUntilLongBreak', parseInt(e.target.value) || 4)}
              className="w-full p-2 bg-gray-100 rounded-lg text-center font-medium"
            />
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-3 text-gray-600">Sound</h3>
            <label className="flex items-center justify-between cursor-pointer mb-3">
              <span>Sound Enabled</span>
              <input
                type="checkbox"
                checked={localSettings.soundEnabled}
                onChange={(e) => handleChange('soundEnabled', e.target.checked)}
                className="w-5 h-5 accent-work"
              />
            </label>
            <div>
              <label className="block text-sm text-gray-500 mb-1">Volume</label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={localSettings.soundVolume}
                onChange={(e) => handleChange('soundVolume', parseFloat(e.target.value))}
                className="w-full accent-work"
                disabled={!localSettings.soundEnabled}
              />
            </div>
          </section>
        </div>

        <button
          onClick={handleSave}
          className="w-full mt-6 py-3 bg-work text-white font-bold rounded-lg hover:opacity-90 transition-opacity"
        >
          Save
        </button>
      </div>
    </div>
  );
}
