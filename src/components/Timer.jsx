import { formatTime } from '../utils/timeFormat';

export function Timer({ timeLeft, mode }) {
  return (
    <div className="text-center">
      <div className="text-8xl md:text-9xl font-bold tracking-wider font-mono">
        {formatTime(timeLeft)}
      </div>
    </div>
  );
}
