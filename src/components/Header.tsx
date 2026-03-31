interface HeaderProps {
  loading: boolean
  sessionTime: number
  onReload: () => void
}

export function Header({ loading, sessionTime, onReload }: HeaderProps) {
  return (
    <header className="mb-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-bold text-gray-900 mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          AI Agent Builder
        </h1>
        <p className="text-gray-600 mb-6 text-lg">Design your custom AI personality and capability set in minutes.</p>
        <div className="flex gap-4 items-center flex-wrap">
          <button 
            onClick={onReload} 
            disabled={loading}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition-colors font-medium shadow-md hover:shadow-lg"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                Fetching Configuration...
              </span>
            ) : (
              'Reload Configuration Data'
            )}
          </button>
          <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg border border-gray-200">
            <span className="inline-block w-2 h-2 bg-green-500 rounded-full"></span>
            <span className="text-sm font-medium text-gray-700">Active • {sessionTime}s</span>
          </div>
        </div>
      </div>
    </header>
  )
}
