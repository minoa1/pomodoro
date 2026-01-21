export function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

export function minutesToSeconds(minutes) {
  return minutes * 60;
}

export function secondsToMinutes(seconds) {
  return Math.floor(seconds / 60);
}
