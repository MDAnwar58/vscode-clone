import React from 'react';
import { useEditor } from '../../contexts/EditorContext';
import { GitBranch, AlertCircle, Check, Zap } from 'lucide-react';

export const StatusBar: React.FC = () => {
  const { state } = useEditor();
  const activeTab = state.tabs.find(tab => tab.id === state.activeTabId);
  
  const getLineCount = (content: string) => {
    return content.split('\n').length;
  };

  const getLanguageDisplay = (language: string) => {
    switch (language) {
      case 'typescript':
        return 'TypeScript';
      case 'tsx':
        return 'TypeScript React';
      case 'javascript':
        return 'JavaScript';
      case 'jsx':
        return 'JavaScript React';
      case 'json':
        return 'JSON';
      case 'markdown':
        return 'Markdown';
      case 'css':
        return 'CSS';
      case 'html':
        return 'HTML';
      default:
        return 'Plain Text';
    }
  };

  return (
    <div className="h-6 bg-[#007acc] text-white text-xs flex items-center justify-between px-3">
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-1">
          <GitBranch size={12} />
          <span>main</span>
        </div>
        
        <div className="flex items-center space-x-1">
          <Check size={12} className="text-green-300" />
          <span>0</span>
        </div>
        
        <div className="flex items-center space-x-1">
          <AlertCircle size={12} className="text-yellow-300" />
          <span>0</span>
        </div>
      </div>
      
      <div className="flex items-center space-x-4">
        {activeTab && (
          <>
            <span>Ln {getLineCount(activeTab.content)}, Col 1</span>
            <span>{getLanguageDisplay(activeTab.language)}</span>
            <span>UTF-8</span>
            <span>LF</span>
          </>
        )}
        
        <div className="flex items-center space-x-1">
          <Zap size={12} />
          <span>Live Server</span>
        </div>
      </div>
    </div>
  );
};