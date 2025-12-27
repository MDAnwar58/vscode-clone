import React, { useState } from "react";
import type { FileNode } from "../../types";
import { FileItem } from "./FileItem";
import { useEditor } from "../../contexts/EditorContext";
import {
  ChevronDown,
  ChevronRight,
  Folder,
  Plus,
  RefreshCw,
} from "lucide-react";

export const FileExplorer: React.FC = () => {
  const { state } = useEditor();
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(
    new Set(["/src"])
  );

  const toggleFolder = (path: string) => {
    const newExpanded = new Set(expandedFolders);
    if (newExpanded.has(path)) {
      newExpanded.delete(path);
    } else {
      newExpanded.add(path);
    }
    setExpandedFolders(newExpanded);
  };

  const renderFileTree = (files: FileNode[], level = 0) => {
    return files.map((file) => (
      <FileItem
        key={file.id}
        file={file}
        level={level}
        isExpanded={expandedFolders.has(file.path)}
        onToggle={() => toggleFolder(file.path)}
        renderChildren={() =>
          file.children && expandedFolders.has(file.path)
            ? renderFileTree(file.children, level + 1)
            : null
        }
      />
    ));
  };

  return (
    <div className="h-full bg-[#252526] text-[#cccccc] text-sm">
      <div className="p-2 border-b border-[#464647] flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Folder size={16} />
          <span className="font-medium text-xs uppercase tracking-wide">
            Explorer
          </span>
        </div>
        <div className="flex items-center space-x-1">
          <div
            className="p-1 hover:bg-[#404041] rounded cursor-pointer"
            title="New File"
          >
            <Plus size={14} />
          </div>
          <div
            className="p-1 hover:bg-[#404041] rounded cursor-pointer"
            title="Refresh"
          >
            <RefreshCw size={14} />
          </div>
        </div>
      </div>

      <div className="p-1">
        <div className="flex items-center space-x-1 mb-2 text-xs font-medium">
          <ChevronDown size={14} />
          <span>WORKSPACE</span>
        </div>
        <div className="ml-2">{renderFileTree(state.files)}</div>
      </div>
    </div>
  );
};
