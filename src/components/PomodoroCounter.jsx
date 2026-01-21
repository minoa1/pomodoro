export function PomodoroCounter({ count, total }) {
  return (
    <div className="text-center mt-8">
      <div className="flex justify-center gap-2 mb-2">
        {Array.from({ length: total }).map((_, i) => (
          <div
            key={i}
            className={`w-4 h-4 rounded-full border-2 border-white/50 ${
              i < count ? 'bg-white' : 'bg-transparent'
            }`}
          />
        ))}
      </div>
      <p className="text-white/70 text-sm">
        #{count} Pomodoro{count !== 1 ? 's' : ''} completed
      </p>
    </div>
  );
}
