import React from "react";
import { Menu, Search, Settings, Terminal, FileText } from "lucide-react";
import { useEditor } from "../../contexts/EditorContext";

export const MenuBar: React.FC = () => {
  const { dispatch } = useEditor();

  return (
    <div className="h-8 bg-[#323233] border-b border-[#464647] flex items-center px-2 text-[#cccccc] text-sm">
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-1 hover:bg-[#404041] px-2 py-1 rounded cursor-pointer">
          <FileText size={14} />
          <span>New File</span>
        </div>
        <div className="flex items-center space-x-1 hover:bg-[#404041] px-2 py-1 rounded cursor-pointer">
          <span>Edit</span>
        </div>
        <div className="flex items-center space-x-1 hover:bg-[#404041] px-2 py-1 rounded cursor-pointer">
          <span>View</span>
        </div>
        <div className="flex items-center space-x-1 hover:bg-[#404041] px-2 py-1 rounded cursor-pointer">
          <span>Go</span>
        </div>
        <div className="flex items-center space-x-1 hover:bg-[#404041] px-2 py-1 rounded cursor-pointer">
          <span>Run</span>
        </div>
        <div
          className="flex items-center space-x-1 hover:bg-[#404041] px-2 py-1 rounded cursor-pointer"
          onClick={() => dispatch({ type: "TOGGLE_TERMINAL" })}
        >
          <Terminal size={14} />
          <span>Terminal</span>
        </div>
        <div className="flex items-center space-x-1 hover:bg-[#404041] px-2 py-1 rounded cursor-pointer">
          <span>Help</span>
        </div>
      </div>

      <div className="ml-auto flex items-center space-x-2">
        <div className="flex items-center bg-[#3c3c3c] rounded px-3 py-1 text-xs">
          <Search size={12} className="mr-2" />
          <span className="text-[#999999]">Search files...</span>
        </div>
        <Settings size={14} className="hover:text-white cursor-pointer" />
      </div>
    </div>
  );
};
