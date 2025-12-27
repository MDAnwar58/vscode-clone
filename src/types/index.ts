export interface FileNode {
  id: string;
  name: string;
  type: 'file' | 'folder';
  path: string;
  children?: FileNode[];
  content?: string;
  language?: string;
  modified?: boolean;
  isOpen?: boolean;
}

export interface Tab {
  id: string;
  name: string;
  path: string;
  content: string;
  language: string;
  modified: boolean;
  active: boolean;
}

export interface EditorState {
  tabs: Tab[];
  activeTabId: string | null;
  files: FileNode[];
  sidebarWidth: number;
  terminalHeight: number;
  showTerminal: boolean;
  showSidebar: boolean;
  currentDirectory: string;
}