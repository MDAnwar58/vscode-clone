import React from "react";
import { EditorProvider } from "./contexts/EditorContext";
import { MenuBar } from "./components/MenuBar/MenuBar";
import { Sidebar } from "./components/Sidebar/Sidebar";
import { TabBar } from "./components/Tabs/TabBar";
import { CodeEditor } from "./components/Editor/CodeEditor";
import { Terminal } from "./components/Terminal/Terminal";
import { StatusBar } from "./components/StatusBar/StatusBar";
import { ResizablePanel } from "./components/Layout/ResizablePanel";
import { useEditor } from "./contexts/EditorContext";

const EditorLayout: React.FC = () => {
  const { state, dispatch } = useEditor();

  return (
    <div className="h-screen flex flex-col bg-[#1e1e1e] text-[#cccccc]">
      <MenuBar />

      <div className="flex-1 flex overflow-hidden">
        {state.showSidebar && (
          <ResizablePanel
            direction="horizontal"
            initialSize={state.sidebarWidth}
            minSize={200}
            maxSize={600}
            onResize={(width) => dispatch({ type: "SET_SIDEBAR_WIDTH", width })}
          >
            <Sidebar />
          </ResizablePanel>
        )}

        <div className="flex-1 flex flex-col">
          <TabBar />

          <div className="flex-1 flex flex-col">
            <CodeEditor />

            {state.showTerminal && (
              <ResizablePanel
                direction="vertical"
                initialSize={state.terminalHeight}
                minSize={100}
                maxSize={400}
                onResize={(height) =>
                  dispatch({ type: "SET_TERMINAL_HEIGHT", height })
                }
              >
                <Terminal />
              </ResizablePanel>
            )}
          </div>
        </div>
      </div>

      <StatusBar />
    </div>
  );
};

function App() {
  return (
    <EditorProvider>
      <EditorLayout />
    </EditorProvider>
  );
}

export default App;
