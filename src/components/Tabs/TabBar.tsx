import React from 'react';
import { Tab } from './Tab';
import { useEditor } from '../../contexts/EditorContext';
import { Plus } from 'lucide-react';

export const TabBar: React.FC = () => {
  const { state } = useEditor();

  if (state.tabs.length === 0) {
    return null;
  }

  return (
    <div className="h-9 bg-[#2d2d30] border-b border-[#464647] flex items-center overflow-x-auto">
      {state.tabs.map(tab => (
        <Tab key={tab.id} tab={tab} />
      ))}
      <div className="flex-1" />
      <div className="p-2 hover:bg-[#404041] cursor-pointer">
        <Plus size={14} className="text-[#cccccc]" />
      </div>
    </div>
  );
};