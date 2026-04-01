interface HeaderProps {
  onReload: () => void;
  loading: boolean;
  sessionTime: number;
}

export function Header({ onReload, loading, sessionTime }: HeaderProps) {
  return (
    <header className="mb-8">
      <h1 className="m-0 text-3xl font-bold">AI Agent Builder</h1>
      <p className="mb-0 mt-1">Design your custom AI personality and capability set.</p>
      <div className="mt-4 flex items-center gap-4">
        <button onClick={onReload} disabled={loading}>
          {loading ? 'Fetching Configuration...' : 'Reload Configuration Data'}
        </button>
        <span className="text-sm text-gray-500">
          Session Active: {sessionTime}s
        </span>
      </div>
    </header>
  );
}
