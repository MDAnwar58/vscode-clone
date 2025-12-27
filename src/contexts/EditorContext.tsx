import React, { createContext, useContext, useReducer } from "react";
import type { ReactNode } from "react";
import type { EditorState, Tab, FileNode } from "../types";

type EditorAction =
  | { type: "OPEN_FILE"; file: FileNode }
  | { type: "CLOSE_TAB"; tabId: string }
  | { type: "SET_ACTIVE_TAB"; tabId: string }
  | { type: "UPDATE_TAB_CONTENT"; tabId: string; content: string }
  | { type: "TOGGLE_SIDEBAR" }
  | { type: "TOGGLE_TERMINAL" }
  | { type: "SET_SIDEBAR_WIDTH"; width: number }
  | { type: "SET_TERMINAL_HEIGHT"; height: number }
  | { type: "ADD_FILE"; file: FileNode }
  | { type: "DELETE_FILE"; path: string };

const initialState: EditorState = {
  tabs: [],
  activeTabId: null,
  files: [
    {
      id: "1",
      name: "src",
      type: "folder",
      path: "/src",
      children: [
        {
          id: "2",
          name: "App.tsx",
          type: "file",
          path: "/src/App.tsx",
          content: `import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Welcome to VS Code Clone</h1>
        <p>Start editing to see some magic happen!</p>
      </header>
    </div>
  );
}

export default App;`,
          language: "typescript",
        },
        {
          id: "3",
          name: "index.tsx",
          type: "file",
          path: "/src/index.tsx",
          content: `import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);`,
          language: "typescript",
        },
        {
          id: "4",
          name: "components",
          type: "folder",
          path: "/src/components",
          children: [
            {
              id: "5",
              name: "Button.tsx",
              type: "file",
              path: "/src/components/Button.tsx",
              content: `import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  onClick, 
  variant = 'primary' 
}) => {
  return (
    <button 
      onClick={onClick}
      className={\`btn btn-\${variant}\`}
    >
      {children}
    </button>
  );
};`,
              language: "typescript",
            },
          ],
        },
      ],
    },
    {
      id: "6",
      name: "package.json",
      type: "file",
      path: "/package.json",
      content: `{
  "name": "vscode-clone",
  "version": "1.0.0",
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  },
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build"
  }
}`,
      language: "json",
    },
    {
      id: "7",
      name: "README.md",
      type: "file",
      path: "/README.md",
      content: `# VS Code Clone

A fully featured code editor built with React and TypeScript.

## Features

- File explorer
- Syntax highlighting  
- Multi-tab editor
- Integrated terminal
- Search and replace
- Command palette

## Getting Started

\`\`\`bash
npm install
npm start
\`\`\`

## Technologies Used

- React
- TypeScript
- Tailwind CSS
- Monaco Editor
`,
      language: "markdown",
    },
  ],
  sidebarWidth: 240,
  terminalHeight: 200,
  showTerminal: false,
  showSidebar: true,
  currentDirectory: "/",
};

function editorReducer(state: EditorState, action: EditorAction): EditorState {
  switch (action.type) {
    case "OPEN_FILE":
      const existingTab = state.tabs.find(
        (tab) => tab.path === action.file.path
      );
      if (existingTab) {
        return {
          ...state,
          activeTabId: existingTab.id,
        };
      }

      const newTab: Tab = {
        id: action.file.id,
        name: action.file.name,
        path: action.file.path,
        content: action.file.content || "",
        language: action.file.language || "text",
        modified: false,
        active: true,
      };

      return {
        ...state,
        tabs: [...state.tabs.map((tab) => ({ ...tab, active: false })), newTab],
        activeTabId: newTab.id,
      };

    case "CLOSE_TAB":
      const remainingTabs = state.tabs.filter((tab) => tab.id !== action.tabId);
      let newActiveTabId = state.activeTabId;

      if (state.activeTabId === action.tabId) {
        newActiveTabId =
          remainingTabs.length > 0
            ? remainingTabs[remainingTabs.length - 1].id
            : null;
      }

      return {
        ...state,
        tabs: remainingTabs.map((tab) => ({
          ...tab,
          active: tab.id === newActiveTabId,
        })),
        activeTabId: newActiveTabId,
      };

    case "SET_ACTIVE_TAB":
      return {
        ...state,
        tabs: state.tabs.map((tab) => ({
          ...tab,
          active: tab.id === action.tabId,
        })),
        activeTabId: action.tabId,
      };

    case "UPDATE_TAB_CONTENT":
      return {
        ...state,
        tabs: state.tabs.map((tab) =>
          tab.id === action.tabId
            ? { ...tab, content: action.content, modified: true }
            : tab
        ),
      };

    case "TOGGLE_SIDEBAR":
      return {
        ...state,
        showSidebar: !state.showSidebar,
      };

    case "TOGGLE_TERMINAL":
      return {
        ...state,
        showTerminal: !state.showTerminal,
      };

    case "SET_SIDEBAR_WIDTH":
      return {
        ...state,
        sidebarWidth: Math.max(200, Math.min(600, action.width)),
      };

    case "SET_TERMINAL_HEIGHT":
      return {
        ...state,
        terminalHeight: Math.max(100, Math.min(400, action.height)),
      };

    default:
      return state;
  }
}

const EditorContext = createContext<{
  state: EditorState;
  dispatch: React.Dispatch<EditorAction>;
} | null>(null);

export const EditorProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [state, dispatch] = useReducer(editorReducer, initialState);

  return (
    <EditorContext.Provider value={{ state, dispatch }}>
      {children}
    </EditorContext.Provider>
  );
};

export const useEditor = () => {
  const context = useContext(EditorContext);
  if (!context) {
    throw new Error("useEditor must be used within EditorProvider");
  }
  return context;
};
