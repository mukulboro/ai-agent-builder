import { toast } from "@heroui/react";
import { useEffect } from "react";
import {
  createBrowserRouter,
  NavLink,
  Outlet,
  RouterProvider,
  useMatches,
} from "react-router";
import { fetchAPI } from "./api/fetchData";
import ConfigureView from "./pages/ConfigureView";
import PreviewView from "./pages/PreviewView";
import SavedView from "./pages/SavedView";
import useAgentFetchDataStore from "./store/agentDataStore";

const NAV_ITEMS = [
  { id: "configure", label: "Configure", path: "/", icon: "⚙" },
  { id: "preview", label: "Preview", path: "/preview", icon: "◈" },
  { id: "saved", label: "Saved", path: "/saved", icon: "◉" },
];
function Sidebar() {
  return (
    <aside className="hidden lg:flex flex-col w-52 shrink-0 border-r border-slate-800/60 bg-[#0a0c10] sticky top-0 h-screen">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-slate-800/60">
        <span className="text-[11px] text-slate-500 tracking-[0.2em] uppercase">
          Agent Builder
        </span>
      </div>

      {/* Nav links */}
      <nav className="flex flex-col gap-0.5 px-2 py-4 flex-1">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.id}
            to={item.path}
            end={item.path === "/"}
            className={({ isActive }) =>
              [
                "flex items-center gap-3 px-3 py-2 rounded-md text-[11px] tracking-widest uppercase transition-colors",
                isActive
                  ? "bg-slate-800/70 text-slate-100"
                  : "text-slate-500 hover:text-slate-300 hover:bg-slate-800/40",
              ].join(" ")
            }
          >
            <span className="text-base leading-none">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* Resume download */}
      <div className="px-2 pb-3">
        <a
          href="/Resume_ SHAH MD RAFIUL KADIR Latest.pdf"
          download
          className="flex items-center gap-3 w-full px-3 py-2 rounded-md text-[11px] tracking-widest uppercase transition-colors text-slate-500 hover:text-slate-300 hover:bg-slate-800/40"
        >
          <span className="text-base leading-none">↓</span>
          Resume
        </a>
      </div>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-slate-800/60">
        <span className="text-[9px] text-slate-700 tracking-widest uppercase">
          Studio · {new Date().getFullYear()}
        </span>
      </div>
    </aside>
  );
}

function MobileTabBar() {
  return (
    <nav className="lg:hidden fixed bottom-0 inset-x-0 z-40 flex border-t border-slate-800/60 bg-[#0a0c10]/95 backdrop-blur-sm">
      {NAV_ITEMS.map((item) => (
        <NavLink
          key={item.id}
          to={item.path}
          end={item.path === "/"}
          className={({ isActive }) =>
            [
              "flex-1 flex flex-col items-center gap-1 py-3 text-[9px] tracking-widest uppercase transition-colors",
              isActive
                ? "text-slate-100"
                : "text-slate-600 hover:text-slate-400",
            ].join(" ")
          }
        >
          <span className="text-lg leading-none">{item.icon}</span>
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}

function RootLayout() {
  const matches = useMatches();
  const activeLabel =
    NAV_ITEMS.find((n) => n.path === matches[matches.length - 1]?.pathname)
      ?.label ?? "Configure";

  return (
    <div className="min-h-screen bg-[#0a0c10] text-slate-200 font-mono flex flex-col">
      <div className="flex flex-1 min-h-0">
        <Sidebar />

        <main className="flex-1 min-w-0 flex flex-col overflow-y-auto">
          {/* Desktop breadcrumb bar */}
          <div className="hidden lg:flex sticky top-0 z-30 bg-[#0a0c10]/90 backdrop-blur-sm border-b border-slate-800/60 px-8 py-3 items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex gap-1.5 mr-3">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
              </div>
              <span className="text-[10px] text-slate-600 tracking-widest uppercase">
                Studio
              </span>
              <span className="text-slate-700 mx-1">›</span>
              <span className="text-[10px] text-slate-400 tracking-widest uppercase">
                {activeLabel}
              </span>
            </div>
          </div>

          {/* Page content */}
          <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-3xl w-full mx-auto flex-1">
            <Outlet />
          </div>

          <div className="lg:hidden h-20 shrink-0" />
        </main>
      </div>

      {/* Desktop footer removed from here — lives inside Sidebar now */}
      <MobileTabBar />
    </div>
  );
}

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: ConfigureView },
      { path: "preview", Component: PreviewView },
      { path: "saved", Component: SavedView },
    ],
  },
]);

export default function App() {
  const { setLoading, setAgentFetchData } = useAgentFetchDataStore();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const agentData = await fetchAPI();
        setAgentFetchData(agentData);
      } catch {
        toast.danger("Failed to fetch agent data. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [setAgentFetchData, setLoading]);

  return <RouterProvider router={router} />;
}
