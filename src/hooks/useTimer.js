import { useState, useEffect, useCallback, useRef } from 'react';
import { minutesToSeconds } from '../utils/timeFormat';

export const MODES = {
  WORK: 'work',
  SHORT_BREAK: 'shortBreak',
  LONG_BREAK: 'longBreak',
};

export function useTimer(settings, onComplete) {
  const [mode, setMode] = useState(MODES.WORK);
  const [timeLeft, setTimeLeft] = useState(minutesToSeconds(settings.workDuration));
  const [isRunning, setIsRunning] = useState(false);
  const [completedPomodoros, setCompletedPomodoros] = useState(0);
  const intervalRef = useRef(null);
  const prevSettingsRef = useRef(settings);

  const getDuration = useCallback((currentMode) => {
    switch (currentMode) {
      case MODES.WORK:
        return minutesToSeconds(settings.workDuration);
      case MODES.SHORT_BREAK:
        return minutesToSeconds(settings.shortBreakDuration);
      case MODES.LONG_BREAK:
        return minutesToSeconds(settings.longBreakDuration);
      default:
        return minutesToSeconds(settings.workDuration);
    }
  }, [settings]);

  const switchMode = useCallback((newMode) => {
    setMode(newMode);
    setTimeLeft(getDuration(newMode));
    setIsRunning(false);
  }, [getDuration]);

  const handleTimerComplete = useCallback(() => {
    setIsRunning(false);

    if (mode === MODES.WORK) {
      const newCount = completedPomodoros + 1;
      setCompletedPomodoros(newCount);

      if (newCount % settings.pomodorosUntilLongBreak === 0) {
        onComplete?.(MODES.WORK, MODES.LONG_BREAK);
        setMode(MODES.LONG_BREAK);
        setTimeLeft(getDuration(MODES.LONG_BREAK));
        if (settings.autoStartBreaks) setIsRunning(true);
      } else {
        onComplete?.(MODES.WORK, MODES.SHORT_BREAK);
        setMode(MODES.SHORT_BREAK);
        setTimeLeft(getDuration(MODES.SHORT_BREAK));
        if (settings.autoStartBreaks) setIsRunning(true);
      }
    } else {
      onComplete?.(mode, MODES.WORK);
      setMode(MODES.WORK);
      setTimeLeft(getDuration(MODES.WORK));
      if (settings.autoStartPomodoros) setIsRunning(true);
    }
  }, [mode, completedPomodoros, settings, getDuration, onComplete]);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current);
            handleTimerComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [isRunning, handleTimerComplete]);

  useEffect(() => {
    // 설정이 실제로 변경되었을 때만 타이머 리셋
    if (prevSettingsRef.current !== settings && !isRunning) {
      setTimeLeft(getDuration(mode));
    }
    prevSettingsRef.current = settings;
  }, [settings, mode, getDuration, isRunning]);

  const start = useCallback(() => setIsRunning(true), []);
  const pause = useCallback(() => setIsRunning(false), []);
  const toggle = useCallback(() => setIsRunning((prev) => !prev), []);

  const reset = useCallback(() => {
    setIsRunning(false);
    setTimeLeft(getDuration(mode));
  }, [getDuration, mode]);

  const resetAll = useCallback(() => {
    setIsRunning(false);
    setMode(MODES.WORK);
    setTimeLeft(getDuration(MODES.WORK));
    setCompletedPomodoros(0);
  }, [getDuration]);

  return {
    mode,
    timeLeft,
    isRunning,
    completedPomodoros,
    start,
    pause,
    toggle,
    reset,
    resetAll,
    switchMode,
  };
}
