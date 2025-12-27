import React from "react";
import { X } from "lucide-react";
import type { Tab as TabType } from "../../types";
import { useEditor } from "../../contexts/EditorContext";

interface TabProps {
  tab: TabType;
}

const getLanguageColor = (language: string) => {
  switch (language) {
    case "typescript":
    case "tsx":
      return "#2b7ac4";
    case "javascript":
    case "jsx":
      return "#f7df1e";
    case "json":
      return "#85c46c";
    case "markdown":
      return "#519aba";
    case "css":
      return "#42a5f5";
    case "html":
      return "#e44d26";
    default:
      return "#cccccc";
  }
};

export const Tab: React.FC<TabProps> = ({ tab }) => {
  const { dispatch } = useEditor();

  const handleClick = () => {
    dispatch({ type: "SET_ACTIVE_TAB", tabId: tab.id });
  };

  const handleClose = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch({ type: "CLOSE_TAB", tabId: tab.id });
  };

  return (
    <div
      className={`flex items-center space-x-2 px-3 py-2 border-r border-[#464647] cursor-pointer min-w-0 max-w-48 group ${
        tab.active
          ? "bg-[#1e1e1e] text-white"
          : "bg-[#2d2d30] text-[#cccccc] hover:bg-[#323233]"
      }`}
      onClick={handleClick}
    >
      <div
        className="w-2 h-2 rounded-full flex-shrink-0"
        style={{ backgroundColor: getLanguageColor(tab.language) }}
      />
      <span className="text-sm truncate flex-1">
        {tab.name}
        {tab.modified && <span className="text-[#f0ad4e] ml-1">●</span>}
      </span>
      <div
        className="opacity-0 group-hover:opacity-100 hover:bg-[#464647] p-1 rounded transition-opacity"
        onClick={handleClose}
      >
        <X size={12} />
      </div>
    </div>
  );
};
