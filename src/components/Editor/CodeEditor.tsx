import React, { useRef, useEffect } from "react";
import { useEditor } from "../../contexts/EditorContext";

export const CodeEditor: React.FC = () => {
  const { state, dispatch } = useEditor();
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const activeTab = state.tabs.find((tab) => tab.id === state.activeTabId);

  useEffect(() => {
    if (textareaRef.current && activeTab) {
      textareaRef.current.focus();
    }
  }, [activeTab]);

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (activeTab) {
      dispatch({
        type: "UPDATE_TAB_CONTENT",
        tabId: activeTab.id,
        content: e.target.value,
      });
    }
  };

  if (!activeTab) {
    return (
      <div className="flex-1 bg-[#1e1e1e] flex items-center justify-center">
        <div className="text-center text-[#cccccc]">
          <div className="text-6xl mb-4">📝</div>
          <h2 className="text-xl mb-2">Welcome to VS Code Clone</h2>
          <p className="text-sm text-[#999999]">
            Open a file from the explorer to start coding
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-[#1e1e1e] flex flex-col">
      <div className="flex-1 relative">
        <div className="absolute inset-0 flex">
          {/* Line numbers */}
          <div className="w-12 bg-[#1e1e1e] border-r border-[#464647] text-[#858585] text-sm font-mono leading-6 p-2 select-none">
            {activeTab.content.split("\n").map((_, index) => (
              <div key={index} className="text-right pr-2">
                {index + 1}
              </div>
            ))}
          </div>

          {/* Editor content */}
          <div className="flex-1 relative">
            <textarea
              ref={textareaRef}
              value={activeTab.content}
              onChange={handleContentChange}
              className="w-full h-full bg-transparent text-[#cccccc] font-mono text-sm leading-6 p-2 resize-none outline-none border-none"
              style={{
                tabSize: 2,
                fontFamily: 'Menlo, Monaco, "Courier New", monospace',
              }}
              spellCheck={false}
            />

            {/* Syntax highlighting overlay */}
            <div className="absolute inset-0 pointer-events-none">
              <pre className="w-full h-full p-2 m-0 font-mono text-sm leading-6 whitespace-pre-wrap overflow-hidden">
                <SyntaxHighlighter
                  content={activeTab.content}
                  language={activeTab.language}
                />
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const SyntaxHighlighter: React.FC<{ content: string; language: string }> = ({
  content,
  language,
}) => {
  const highlightSyntax = (text: string, lang: string) => {
    if (
      lang === "typescript" ||
      lang === "tsx" ||
      lang === "javascript" ||
      lang === "jsx"
    ) {
      return text
        .replace(
          /(import|export|from|const|let|var|function|class|interface|type|return|if|else|for|while|try|catch|finally|async|await)/g,
          '<span style="color: #569cd6">$1</span>'
        )
        .replace(
          /(React|useState|useEffect|useContext|FC|ReactNode)/g,
          '<span style="color: #4ec9b0">$1</span>'
        )
        .replace(
          /(['"`])((?:\\.|(?!\1)[^\\])*?)\1/g,
          '<span style="color: #ce9178">$1$2$1</span>'
        )
        .replace(/(\/\/.*$)/gm, '<span style="color: #6a9955">$1</span>')
        .replace(
          /(\/\*[\s\S]*?\*\/)/g,
          '<span style="color: #6a9955">$1</span>'
        );
    }

    if (lang === "json") {
      return text
        .replace(/(".*?")\s*:/g, '<span style="color: #9cdcfe">$1</span>:')
        .replace(/:\s*(".*?")/g, ': <span style="color: #ce9178">$1</span>')
        .replace(
          /:\s*(true|false|null|\d+)/g,
          ': <span style="color: #569cd6">$1</span>'
        );
    }

    if (lang === "markdown") {
      return text
        .replace(
          /^(#{1,6})\s+(.*)$/gm,
          '<span style="color: #569cd6">$1</span> <span style="color: #dcdcaa">$2</span>'
        )
        .replace(
          /(\*\*)(.*?)\1/g,
          '<span style="color: #569cd6">$1</span><span style="font-weight: bold">$2</span><span style="color: #569cd6">$1</span>'
        )
        .replace(/(`)(.*?)\1/g, '<span style="color: #ce9178">$1$2$1</span>')
        .replace(/^(\s*[-*+])\s+/gm, '<span style="color: #569cd6">$1</span> ');
    }

    return text;
  };

  return (
    <span
      dangerouslySetInnerHTML={{
        __html: highlightSyntax(content, language),
      }}
    />
  );
};
