import React, { useState, useMemo } from 'react';
import { useAgentBuilderContext } from '../../contexts/AgentBuilderContext';
import { SearchBar } from './sidebar/SearchBar';
import { TabBar, type TabType } from './sidebar/TabBar';
import { SidebarList } from './sidebar/SidebarList';
import { SidebarSkeleton } from './sidebar/SidebarSkeleton';

export const Sidebar: React.FC = () => {
  const { data, loading } = useAgentBuilderContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<TabType>('skills');

  const filteredSkills = useMemo(() => 
    (data?.skills || []).filter(s => 
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.category.toLowerCase().includes(searchTerm.toLowerCase())
    ), [data?.skills, searchTerm]);

  const filteredLayers = useMemo(() => 
    (data?.layers || []).filter(l => 
      l.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.type.toLowerCase().includes(searchTerm.toLowerCase())
    ), [data?.layers, searchTerm]);

  const activeItems = useMemo(() => 
    activeTab === 'skills' ? filteredSkills : filteredLayers,
    [activeTab, filteredSkills, filteredLayers]
  );

  if (loading || !data) {
    return <SidebarSkeleton />;
  }

  return (
    <aside className="w-full lg:w-96 flex flex-col gap-6 bg-surface/50 backdrop-blur-sm border-b lg:border-b-0 lg:border-r border-border-light p-4 sm:p-6 overflow-hidden">
      <SearchBar value={searchTerm} onChange={setSearchTerm} />
      <TabBar activeTab={activeTab} onChange={setActiveTab} />
      <SidebarList activeTab={activeTab} items={activeItems} />
    </aside>
  );
};
