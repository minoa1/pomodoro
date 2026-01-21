import { useCallback, useEffect, useRef } from 'react';

export function useNotification(settings) {
  const audioRef = useRef(null);

  useEffect(() => {
    audioRef.current = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1rZWxzgHN7hIGFgoR5bn50bHODd4GIhIF/hHZxd39qcoCDg4WDgIN3c3mBcHWDgoOBgYOAdnyAfXZ7gYODhYR/g3Z4fIB1eoGDg4KCg3p6fYB6eYCCg4ODgX1+en5/e36Bg4SDgn5+fX1+fn+AgYODg4KAfn19fn9+gIGDg4OBgX9+fX5/f4CBg4ODgYF/fn1+f3+AgYODg4GBf359fn9/gIGDg4OBgX9+fX5/f4CBg4ODgYF/fn1+f3+AgYODg4GBf359fn9/gIGDg4OBgX9+fX5/f4CBg4ODgYF/fn1+f3+AgYODg4GBf359fn9/gIGDg4OBgX9+fX5/f4CBg4ODgYF/fn1+f3+AgYODg4GBf359');
  }, []);

  const playSound = useCallback(() => {
    if (settings.soundEnabled && audioRef.current) {
      audioRef.current.volume = settings.soundVolume;
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {});
    }
  }, [settings.soundEnabled, settings.soundVolume]);

  const requestPermission = useCallback(async () => {
    if ('Notification' in window && Notification.permission === 'default') {
      await Notification.requestPermission();
    }
  }, []);

  const showNotification = useCallback((title, body) => {
    playSound();

    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(title, { body, icon: '/vite.svg' });
    }
  }, [playSound]);

  return { playSound, showNotification, requestPermission };
}
