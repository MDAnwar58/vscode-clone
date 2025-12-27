import React from "react";
import type { FileNode } from "../../types";
import {
  ChevronRight,
  ChevronDown,
  File,
  Folder,
  FolderOpen,
} from "lucide-react";
import { useEditor } from "../../contexts/EditorContext";

interface FileItemProps {
  file: FileNode;
  level: number;
  isExpanded?: boolean;
  onToggle?: () => void;
  renderChildren?: () => React.ReactNode;
}

const getFileIcon = (
  fileName: string,
  isFolder: boolean,
  isOpen: boolean = false
) => {
  if (isFolder) {
    return isOpen ? (
      <FolderOpen size={16} className="text-[#dcb67a]" />
    ) : (
      <Folder size={16} className="text-[#dcb67a]" />
    );
  }

  const extension = fileName.split(".").pop()?.toLowerCase();
  switch (extension) {
    case "tsx":
    case "ts":
      return <File size={16} className="text-[#2b7ac4]" />;
    case "js":
    case "jsx":
      return <File size={16} className="text-[#f7df1e]" />;
    case "json":
      return <File size={16} className="text-[#85c46c]" />;
    case "md":
      return <File size={16} className="text-[#519aba]" />;
    case "css":
      return <File size={16} className="text-[#42a5f5]" />;
    case "html":
      return <File size={16} className="text-[#e44d26]" />;
    default:
      return <File size={16} className="text-[#cccccc]" />;
  }
};

export const FileItem: React.FC<FileItemProps> = ({
  file,
  level,
  isExpanded = false,
  onToggle,
  renderChildren,
}) => {
  const { dispatch, state } = useEditor();
  const isActive = state.activeTabId === file.id;

  const handleClick = () => {
    if (file.type === "folder") {
      onToggle?.();
    } else {
      dispatch({ type: "OPEN_FILE", file });
    }
  };

  return (
    <div>
      <div
        className={`flex items-center space-x-1 px-1 py-0.5 cursor-pointer hover:bg-[#2a2d2e] rounded transition-colors ${
          isActive ? "bg-[#37373d]" : ""
        }`}
        style={{ paddingLeft: `${level * 12 + 4}px` }}
        onClick={handleClick}
      >
        {file.type === "folder" && (
          <div className="w-4 h-4 flex items-center justify-center">
            {isExpanded ? (
              <ChevronDown size={12} className="text-[#999999]" />
            ) : (
              <ChevronRight size={12} className="text-[#999999]" />
            )}
          </div>
        )}
        {file.type === "file" && <div className="w-4" />}

        <div className="flex items-center space-x-2 flex-1 min-w-0">
          {getFileIcon(file.name, file.type === "folder", isExpanded)}
          <span className="text-sm truncate">
            {file.name}
            {file.modified && <span className="text-[#f0ad4e] ml-1">●</span>}
          </span>
        </div>
      </div>
      {renderChildren && renderChildren()}
    </div>
  );
};
