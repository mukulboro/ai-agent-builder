import { useState } from "react";

interface NavigationBarProps {
  sessionTime: number;
  savedAgentsCount: number;
  onNavigate: (sectionId: string) => void;
}

export default function NavigationBar({
  sessionTime,
  savedAgentsCount,
  onNavigate,
}: NavigationBarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (sectionId: string) => {
    onNavigate(sectionId);
    setMobileMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-40 border-b border-slate-200 bg-white shadow-sm">
      <div className="px-5 md:px-8">
        <div className="flex items-center justify-between gap-4 py-4">
          
          <div className="flex items-center gap-3 min-w-fit">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-linear-to-br from-emerald-500 to-cyan-500">
              <svg
                className="w-5 h-5 text-white"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.343a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM15.657 14.657a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM11 17a1 1 0 102 0v-1a1 1 0 10-2 0v1zM5.343 15.657a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414l-.707.707zM2 10a1 1 0 011 1v1a1 1 0 110-2H3a1 1 0 00-1-1zm2.343-4.657a1 1 0 10-1.414 1.414l.707.707a1 1 0 001.414-1.414L4.343 5.343zM10 5a5 5 0 100 10 5 5 0 000-10z" />
              </svg>
            </div>
            <div className="hidden sm:flex flex-col">
              <h1 className="text-sm font-bold text-slate-900">
                Agent Builder
              </h1>
              <p className="text-xs text-slate-500">Studio</p>
            </div>
          </div>

          
          <div className="hidden md:flex items-center gap-1">
            <button
              onClick={() => handleNavClick("agent-config")}
              className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-emerald-600 hover:bg-emerald-50/50 rounded-lg transition"
            >
              Configuration
            </button>
            <button
              onClick={() => handleNavClick("capabilities")}
              className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-emerald-600 hover:bg-emerald-50/50 rounded-lg transition"
            >
              Capabilities
            </button>
            <button
              onClick={() => handleNavClick("preview")}
              className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-emerald-600 hover:bg-emerald-50/50 rounded-lg transition"
            >
              Preview
            </button>
            <button
              onClick={() => handleNavClick("about-me")}
              className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-emerald-600 hover:bg-emerald-50/50 rounded-lg transition"
            >
              About Me
            </button>
          </div>

          
          <div className="flex items-center gap-3 ml-auto">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100/50 text-xs text-slate-600">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 2m6-11a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span className="font-medium">
                {Math.floor(sessionTime / 60)}m {sessionTime % 60}s
              </span>
            </div>

            
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 hover:bg-slate-100 rounded-lg transition"
              aria-label="Toggle navigation"
            >
              <svg
                className="w-5 h-5 text-slate-700"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>

            
            <button
              onClick={() => handleNavClick("saved-blueprints")}
              className="hidden md:inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-700 font-medium text-sm rounded-lg hover:bg-emerald-100 transition"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M4 4a2 2 0 012-2h4l4 4v10a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" />
              </svg>
              Blueprints ({savedAgentsCount})
            </button>
          </div>
        </div>

        
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-slate-50 rounded-b-lg overflow-hidden">
            <button
              onClick={() => handleNavClick("agent-config")}
              className="w-full px-4 py-3 text-left text-sm font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-600 transition border-b border-slate-200/50"
            >
              Configuration
            </button>
            <button
              onClick={() => handleNavClick("capabilities")}
              className="w-full px-4 py-3 text-left text-sm font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-600 transition border-b border-slate-200/50"
            >
              Capabilities
            </button>
            <button
              onClick={() => handleNavClick("preview")}
              className="w-full px-4 py-3 text-left text-sm font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-600 transition border-b border-slate-200/50"
            >
              Preview
            </button>
            <button
              onClick={() => handleNavClick("about-me")}
              className="w-full px-4 py-3 text-left text-sm font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-600 transition border-b border-slate-200/50"
            >
              About Me
            </button>
            <button
              onClick={() => handleNavClick("saved-blueprints")}
              className="w-full px-4 py-3 text-left text-sm font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-600 transition"
            >
              Blueprints ({savedAgentsCount})
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
