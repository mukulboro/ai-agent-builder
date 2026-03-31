import { SessionTimer } from './SessionTimer';

interface HeaderProps {
  loading: boolean;
  onReload: () => void;
}

export function Header({ loading, onReload }: HeaderProps) {
  return (
    <header className="mb-8 border-b pb-4 flex flex-col md:flex-row justify-between md:items-center gap-4">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">AI Agent Builder</h1>
        <p className="text-gray-600 mt-1">Design your custom AI personality and capability set.</p>
      </div>
      <div className="flex items-center gap-4">
        <button
          onClick={onReload}
          disabled={loading}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? 'Fetching Configuration...' : 'Reload Data'}
        </button>
        <SessionTimer />
      </div>
    </header>
  );
}
