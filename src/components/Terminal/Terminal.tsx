import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, X, Minus, Square } from 'lucide-react';

export const Terminal: React.FC = () => {
  const [commands, setCommands] = useState<Array<{ command: string; output: string; timestamp: Date }>>([
    { command: 'npm --version', output: '8.19.2', timestamp: new Date() },
    { command: 'node --version', output: 'v18.17.0', timestamp: new Date() }
  ]);
  const [currentCommand, setCurrentCommand] = useState('');
  const [commandHistory, setCommandHistory] = useState<string[]>(['npm --version', 'node --version']);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [commands]);

  const executeCommand = (cmd: string) => {
    const trimmedCmd = cmd.trim();
    if (!trimmedCmd) return '';

    // Simulate command execution
    switch (trimmedCmd.toLowerCase()) {
      case 'clear':
        setCommands([]);
        return '';
      case 'ls':
      case 'dir':
        return 'src/\npackage.json\nREADME.md\nnode_modules/';
      case 'pwd':
        return '/home/project';
      case 'whoami':
        return 'developer';
      case 'date':
        return new Date().toString();
      case 'npm start':
        return 'Starting development server...\nServer is running on http://localhost:3000';
      case 'npm run build':
        return 'Building application...\nBuild completed successfully!';
      case 'git status':
        return 'On branch main\nYour branch is up to date with \'origin/main\'.\n\nnothing to commit, working tree clean';
      case 'help':
        return 'Available commands:\n  ls, dir - list files\n  pwd - current directory\n  clear - clear terminal\n  npm start - start dev server\n  npm run build - build project';
      default:
        if (trimmedCmd.startsWith('echo ')) {
          return trimmedCmd.substring(5);
        }
        return `Command not found: ${trimmedCmd}\nType 'help' for available commands.`;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentCommand.trim()) return;

    const output = executeCommand(currentCommand);
    
    if (currentCommand.trim().toLowerCase() !== 'clear') {
      setCommands(prev => [...prev, {
        command: currentCommand,
        output,
        timestamp: new Date()
      }]);
    }

    setCommandHistory(prev => [...prev, currentCommand]);
    setCurrentCommand('');
    setHistoryIndex(-1);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (historyIndex < commandHistory.length - 1) {
        const newIndex = historyIndex + 1;
        setHistoryIndex(newIndex);
        setCurrentCommand(commandHistory[commandHistory.length - 1 - newIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setCurrentCommand(commandHistory[commandHistory.length - 1 - newIndex]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setCurrentCommand('');
      }
    }
  };

  return (
    <div className="bg-[#1e1e1e] border-t border-[#464647] flex flex-col">
      <div className="h-8 bg-[#2d2d30] border-b border-[#464647] flex items-center justify-between px-3">
        <div className="flex items-center space-x-2">
          <TerminalIcon size={14} className="text-[#cccccc]" />
          <span className="text-xs text-[#cccccc]">Terminal</span>
        </div>
        <div className="flex items-center space-x-1">
          <button className="p-1 hover:bg-[#404041] rounded">
            <Minus size={12} className="text-[#cccccc]" />
          </button>
          <button className="p-1 hover:bg-[#404041] rounded">
            <Square size={10} className="text-[#cccccc]" />
          </button>
          <button className="p-1 hover:bg-[#404041] rounded">
            <X size={12} className="text-[#cccccc]" />
          </button>
        </div>
      </div>
      
      <div 
        ref={terminalRef}
        className="flex-1 p-3 font-mono text-sm text-[#cccccc] overflow-y-auto"
      >
        {commands.map((entry, index) => (
          <div key={index} className="mb-2">
            <div className="flex items-center space-x-2">
              <span className="text-[#4CAF50]">$</span>
              <span>{entry.command}</span>
            </div>
            {entry.output && (
              <div className="ml-4 whitespace-pre-wrap text-[#e0e0e0] mt-1">
                {entry.output}
              </div>
            )}
          </div>
        ))}
        
        <form onSubmit={handleSubmit} className="flex items-center space-x-2">
          <span className="text-[#4CAF50]">$</span>
          <input
            ref={inputRef}
            type="text"
            value={currentCommand}
            onChange={(e) => setCurrentCommand(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent outline-none text-[#cccccc]"
            placeholder="Type a command..."
            autoFocus
          />
        </form>
      </div>
    </div>
  );
};