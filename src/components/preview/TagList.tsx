import React from 'react';

interface TagItem {
  id: string;
  name: string;
}

interface TagListProps {
  title: string;
  items: TagItem[];
  emptyMessage: string;
  colorTheme: 'emerald' | 'blue';
}

export const TagList: React.FC<TagListProps> = ({ title, items, emptyMessage, colorTheme }) => {
  const themeClasses = {
    emerald: 'bg-emerald-50 text-emerald-700 ring-emerald-100',
    blue: 'bg-primary-light text-primary ring-primary-border',
  };

  const selectedThemeClass = themeClasses[colorTheme] || themeClasses.emerald;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-[10px] font-bold text-text-muted uppercase tracking-wider">
        <span>{title}</span>
        <span>{items.length}</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {items.length > 0 ? (
          items.map(item => (
            <span key={item.id} className={`text-[10px] font-bold px-2 py-1 rounded-md ring-1 ${selectedThemeClass}`}>
              {item.name}
            </span>
          ))
        ) : (
          <span className="text-[10px] italic text-text-muted/40">{emptyMessage}</span>
        )}
      </div>
    </div>
  );
};
