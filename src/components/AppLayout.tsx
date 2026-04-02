export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative">
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute -left-24 top-0 h-80 w-80 rounded-full bg-emerald-200/60 blur-3xl" />
        <div className="absolute right-0 top-32 h-104 w-104 rounded-full bg-cyan-200/40 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-amber-50/70 blur-3xl" />
      </div>

      <div className="fixed z-10 flex min-h-screen flex-col inset-0">
        {/* Main Content */}
        <main className="flex-1 flex flex-col overflow-auto space-y-5">

          {/* Page Content */}
          <div className="flex-1 overflow-auto">{children}</div>
        </main>
      </div>
    </div>
  );
}
