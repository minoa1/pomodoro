export function Controls({ isRunning, onToggle, onReset }) {
  return (
    <div className="flex items-center justify-center gap-4 mt-8">
      <button
        onClick={onToggle}
        className="px-12 py-4 text-xl font-bold uppercase tracking-wider bg-white text-gray-800 rounded-lg shadow-lg hover:scale-105 transition-transform"
      >
        {isRunning ? 'PAUSE' : 'START'}
      </button>
      {isRunning && (
        <button
          onClick={onReset}
          className="p-4 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"
          title="Reset"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </button>
      )}
    </div>
  );
}
