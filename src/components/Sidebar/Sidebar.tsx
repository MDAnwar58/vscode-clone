import React from 'react';
import { FileExplorer } from '../FileExplorer/FileExplorer';
import { Search, Files, GitBranch, Bug, Package, MountainIcon as Account } from 'lucide-react';

const sidebarIcons = [
  { icon: Files, label: 'Explorer', active: true },
  { icon: Search, label: 'Search' },
  { icon: GitBranch, label: 'Source Control' },
  { icon: Bug, label: 'Debug' },
  { icon: Package, label: 'Extensions' },
  { icon: Account, label: 'Account' }
];

export const Sidebar: React.FC = () => {
  return (
    <div className="flex h-full bg-[#252526]">
      <div className="w-12 bg-[#2c2c2c] flex flex-col items-center py-2 space-y-1 border-r border-[#464647]">
        {sidebarIcons.map(({ icon: Icon, label, active }) => (
          <div
            key={label}
            className={`w-10 h-10 flex items-center justify-center rounded cursor-pointer transition-colors ${
              active 
                ? 'bg-[#094771] text-white' 
                : 'text-[#cccccc] hover:text-white hover:bg-[#404041]'
            }`}
            title={label}
          >
            <Icon size={20} />
          </div>
        ))}
      </div>
      
      <div className="flex-1">
        <FileExplorer />
      </div>
    </div>
  );
};