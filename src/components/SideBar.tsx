function SideBar() {
  return (
    <>
      <div className="glass-panel flex w-full flex-col border-b border-white/60 p-5 lg:w-72 lg:border-b-0 lg:border-r">
        <h1 className="text-xl font-semibold tracking-tight text-slate-900">
          AI Builder
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Craft reliable assistants with modular skills and behavior layers.
        </p>

        <nav className="mt-6 flex flex-col gap-2">
          <button className="nav-item-active text-left">Builder</button>
          <button className="nav-item text-left">Saved Agents</button>
        </nav>

        <div className="mt-6 grid grid-cols-3 gap-2 text-xs text-slate-600 lg:mt-auto">
          <div className="rounded-lg bg-white/60 p-2 text-center">
            <p className="font-semibold text-slate-900">10</p>
            <p>Profiles</p>
          </div>
          <div className="rounded-lg bg-white/60 p-2 text-center">
            <p className="font-semibold text-slate-900">12</p>
            <p>Skills</p>
          </div>
          <div className="rounded-lg bg-white/60 p-2 text-center">
            <p className="font-semibold text-slate-900">12</p>
            <p>Layers</p>
          </div>
        </div>

        <div className="mt-4 text-xs text-slate-500">
          v1.0 Product Experience
        </div>
      </div>
    </>
  );
}

export default SideBar;
