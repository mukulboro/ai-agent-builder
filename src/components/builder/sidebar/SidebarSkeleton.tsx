import React from 'react';

export const SidebarSkeleton: React.FC = () => {
  return (
    <aside className="w-full lg:w-96 flex flex-col gap-6 animate-pulse p-6 bg-white/50 backdrop-blur-sm border-r border-gray-100">
      <div className="h-12 bg-gray-200 rounded-xl mb-4"></div>
      <div className="space-y-4">
        {[1, 2, 3, 4].map(i => (
          <div key={i} className="h-28 bg-gray-100 rounded-xl border-2 border-dashed border-gray-200"></div>
        ))}
      </div>
    </aside>
  );
};
